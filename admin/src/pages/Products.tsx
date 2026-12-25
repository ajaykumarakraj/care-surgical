import { useEffect, useMemo, useState, type FormEvent, type ChangeEvent } from "react";
import { Plus, Search, SlidersHorizontal, Trash2, ImagePlus, X } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { apiRequest } from "../lib/api";
type Product = { id:number; name:string; sku:string|null; description:string|null; image_url:string|null; category_id:number|null; category_name:string|null; stock:number; price:number; is_active:number };
type Category = { id:number; name:string };
const API_ORIGIN = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/api\/?$/, "");
const imageSrc = (url:string|null) => url ? (url.startsWith("http") ? url : `${API_ORIGIN}${url}`) : "";
const statusOf = (stock:number) => stock <= 0 ? "Out of Stock" : stock <= 10 ? "Low Stock" : "Active";
export default function Products() {
  const [items,setItems] = useState<Product[]>([]); const [categories,setCategories] = useState<Category[]>([]);
  const [search,setSearch] = useState(""); const [filter,setFilter] = useState("All"); const [showForm,setShowForm] = useState(false); const [editing,setEditing] = useState<Product|null>(null);
  const [name,setName] = useState(""); const [sku,setSku] = useState(""); const [categoryId,setCategoryId] = useState(""); const [description,setDescription] = useState("");
  const [stock,setStock] = useState("0"); const [price,setPrice] = useState("0"); const [image,setImage] = useState<File|null>(null); const [preview,setPreview] = useState("");
  const [busy,setBusy] = useState(false); const [error,setError] = useState("");
  async function load() { try { const [p,c] = await Promise.all([apiRequest<{data:{items:Product[]}}>("/products?limit=100"),apiRequest<{data:Category[]}>("/categories")]); setItems(p.data.items); setCategories(c.data); if (!categoryId && c.data[0]) setCategoryId(String(c.data[0].id)); } catch(err) { setError(err instanceof Error ? err.message : "Unable to load products"); } }
  useEffect(()=>{ void load(); },[]);
  useEffect(()=>{ if (!image) { setPreview(""); return; } const url=URL.createObjectURL(image); setPreview(url); return ()=>URL.revokeObjectURL(url); },[image]);
  const visible = useMemo(()=>items.filter(item=>(filter==="All" || statusOf(item.stock)===filter) && `${item.name} ${item.sku||""} ${item.category_name||""}`.toLowerCase().includes(search.toLowerCase())),[items,filter,search]);
  function resetForm(){setName("");setSku("");setDescription("");setStock("0");setPrice("0");setImage(null);setEditing(null);}
  function chooseImage(e:ChangeEvent<HTMLInputElement>){const file=e.target.files?.[0]; if(file) setImage(file);}
  async function addProduct(e:FormEvent) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      const payload={name,sku:sku||null,description,category_id:categoryId?Number(categoryId):null,stock:Number(stock),price:Number(price)};
      let productId=editing?.id;
      if(editing) await apiRequest(`/products/${editing.id}`,{method:"PUT",body:JSON.stringify(payload)});
      else { const created=await apiRequest<{data:{id:number}}>("/products",{method:"POST",body:JSON.stringify(payload)}); productId=created.data.id; setEditing({id:productId,name,sku:sku||null,description,category_id:categoryId?Number(categoryId):null,category_name:null,image_url:null,stock:Number(stock),price:Number(price),is_active:1}); }
      if(image && productId){const dataUrl=await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=()=>reject(new Error("Unable to read selected image"));reader.readAsDataURL(image);});await apiRequest(`/products/${productId}/image`,{method:"POST",body:JSON.stringify({image:dataUrl})});}
      resetForm();setShowForm(false);await load();
    } catch(err) { setError(err instanceof Error ? err.message : "Unable to save product"); } finally { setBusy(false); }
  }
  async function addStock(item:Product) { try { await apiRequest(`/products/${item.id}`,{method:"PUT",body:JSON.stringify({stock:Number(item.stock)+10})}); await load(); } catch(err) { setError(err instanceof Error ? err.message : "Unable to update stock"); } }
  async function remove(item:Product) { if(!window.confirm(`Deactivate ${item.name}?`)) return; try { await apiRequest(`/products/${item.id}`,{method:"DELETE"}); await load(); } catch(err) { setError(err instanceof Error ? err.message : "Unable to deactivate product"); } }
  return <>
    <PageHeader title="Product catalogue" description="Upload product photos and manage product details, prices and stock." action={<button className="admin-button" onClick={()=>{resetForm();setShowForm(!showForm);}}><Plus size={16}/> Add Product</button>}/>
    {error && <p className="login-error">{error}</p>}
    {showForm && <form className="inline-add-form product-form" onSubmit={addProduct}>
      <label>Product name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. 2ml Syringe"/></label>
      <label>SKU<input value={sku} onChange={e=>setSku(e.target.value)} placeholder="e.g. CS-SYR-002"/></label>
      <label>Category<select required value={categoryId} onChange={e=>setCategoryId(e.target.value)}><option value="">Select category</option>{categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
      <label className="product-description-field">Product details / Description<textarea required value={description} onChange={e=>setDescription(e.target.value)} rows={3} placeholder="Write product details customers will see on the website"/></label>
      <label>Opening stock<input type="number" min="0" value={stock} onChange={e=>setStock(e.target.value)}/></label>
      <label>Selling price (₹)<input type="number" min="0" step="0.01" value={price} onChange={e=>setPrice(e.target.value)}/></label>
      <label className="product-image-upload">Product image (JPG, PNG, WEBP; max 5MB)<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={chooseImage}/></label>
      {preview && <div className="product-image-preview"><img src={preview} alt="Selected product preview"/><button type="button" onClick={()=>setImage(null)} aria-label="Remove image"><X size={16}/></button></div>}
      <div className="product-form-actions"><button className="admin-button" disabled={busy || !categories.length}>{busy?"Saving...":editing?"Update Product":"Save Product"}</button><span className="form-hint"><ImagePlus size={14}/> Photo and details will appear on the customer website.</span></div>
    </form>}
    <section className="panel list-panel"><div className="list-toolbar"><label className="admin-search"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search product or SKU..."/></label><label className="filter-select"><SlidersHorizontal size={16}/><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>Active</option><option>Low Stock</option><option>Out of Stock</option></select></label></div>
      <div className="table-wrap"><table className="admin-table"><thead><tr><th>Product</th><th>SKU</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead><tbody>
      {visible.map(item=><tr key={item.id}><td><div className="admin-product-cell">{item.image_url ? <img src={imageSrc(item.image_url)} alt=""/> : <span className="admin-product-placeholder"><ImagePlus size={16}/></span>}<strong>{item.name}</strong></div></td><td className="table-id">{item.sku||"—"}</td><td>{item.category_name||"—"}</td><td>₹{Number(item.price||0).toFixed(2)}</td><td>{item.stock} units</td><td><span className={`status-pill ${statusOf(item.stock)==="Active"?"status-closed":statusOf(item.stock)==="Low Stock"?"status-warning":"status-danger"}`}>{statusOf(item.stock)}</span></td><td><button className="table-action" onClick={()=>{setEditing(item);setName(item.name);setSku(item.sku||"");setDescription(item.description||"");setCategoryId(String(item.category_id||categories[0]?.id||""));setStock(String(item.stock));setPrice(String(item.price||0));setImage(null);setShowForm(true);}}>Edit</button> <button className="table-action" onClick={()=>void addStock(item)}>+10 stock</button> <button className="table-action" title="Deactivate" onClick={()=>void remove(item)}><Trash2 size={14}/></button></td></tr>)}
      </tbody></table>{visible.length===0 && <div className="empty-table">No products found.</div>}</div></section>
    <p className="demo-note">Product photos, descriptions, prices and stock are saved in your CareSurgical database.</p>
  </>;
}
