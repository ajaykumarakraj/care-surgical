import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { apiRequest } from "../lib/api";
type ApiEnquiry = { id:number; name:string; phone:string; email:string|null; message:string|null; quantity:string|null; status:string; created_at:string; product_name:string|null };
const statuses = ["new","contacted","quoted","converted","closed"];
const label = (s:string) => ({new:"New",contacted:"In Progress",quoted:"Quoted",converted:"Converted",closed:"Closed"} as Record<string,string>)[s] || s;
export default function Enquiries() {
  const [items,setItems] = useState<ApiEnquiry[]>([]);
  const [search,setSearch] = useState("");
  const [filter,setFilter] = useState("All");
  const [error,setError] = useState("");
  async function load() { try { const r=await apiRequest<{data:ApiEnquiry[]}>("/enquiries");setItems(r.data); } catch(err) { setError(err instanceof Error?err.message:"Unable to load enquiries"); } }
  useEffect(()=>{void load();},[]);
  const visible=useMemo(()=>items.filter(i=>(filter==="All"||i.status===filter)&&`${i.id} ${i.name} ${i.phone} ${i.product_name||""} ${i.message||""}`.toLowerCase().includes(search.toLowerCase())),[items,filter,search]);
  async function updateStatus(id:number,status:string) {
    try { await apiRequest(`/enquiries/${id}/status`,{method:"PATCH",body:JSON.stringify({status})}); await load(); }
    catch(err) { setError(err instanceof Error?err.message:"Unable to update status"); }
  }
  const count=(s:string)=>items.filter(i=>i.status===s).length;
  return <>
    <PageHeader title="Customer enquiries" description="Website quotation requests saved in your database."/>
    {error&&<p className="login-error">{error}</p>}
    <div className="enquiry-summary">{statuses.map(status=><button key={status} className={filter===status?"summary-filter active":"summary-filter"} onClick={()=>setFilter(filter===status?"All":status)}><span>{label(status)}</span><strong>{String(count(status)).padStart(2,"0")}</strong></button>)}</div>
    <section className="panel list-panel"><div className="list-toolbar"><label className="admin-search"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search enquiry, customer or product..."/></label><select className="plain-select" value={filter} onChange={e=>setFilter(e.target.value)}><option value="All">All</option>{statuses.map(s=><option key={s} value={s}>{label(s)}</option>)}</select></div>
      <div className="table-wrap"><table className="admin-table"><thead><tr><th>Enquiry</th><th>Customer</th><th>Requirement</th><th>Date</th><th>Phone</th><th>Update status</th></tr></thead><tbody>
      {visible.map(item=><tr key={item.id}><td className="table-id">CSQ-{String(item.id).padStart(4,"0")}</td><td><strong>{item.name}</strong><small>{item.email||"—"}</small></td><td>{[item.product_name,item.quantity,item.message].filter(Boolean).join(" · ")||"—"}</td><td>{new Date(item.created_at).toLocaleDateString("en-IN")}</td><td><a href={`tel:${item.phone}`}>{item.phone}</a></td><td><select className="status-select" value={item.status} onChange={e=>void updateStatus(item.id,e.target.value)}>{statuses.map(s=><option key={s} value={s}>{label(s)}</option>)}</select></td></tr>)}
      </tbody></table>{visible.length===0&&<div className="empty-table">No enquiries found.</div>}</div>
    </section>
    <p className="demo-note">Status changes are saved to MySQL.</p>
  </>;
}
