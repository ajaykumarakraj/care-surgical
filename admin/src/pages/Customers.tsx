import { Search, Users } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import PageHeader from "../components/PageHeader";
import { apiRequest } from "../lib/api";
type Enquiry={name:string;phone:string;email:string|null;message:string|null;created_at:string};
export default function Customers() {
  const [items,setItems]=useState<Enquiry[]>([]);
  const [search,setSearch]=useState("");
  const [error,setError]=useState("");
  useEffect(()=>{apiRequest<{data:Enquiry[]}>("/enquiries").then(r=>setItems(r.data)).catch(e=>setError(e instanceof Error?e.message:"Unable to load customers"));},[]);
  const customers=useMemo(()=>{
    const grouped=new Map<string,{name:string;phone:string;email:string|null;enquiries:number;last:string;city:string}>();
    items.forEach(i=>{const key=i.phone;const city=i.message?.match(/City:\s*([^\n]+)/i)?.[1]||"—";const old=grouped.get(key);if(old){old.enquiries++;if(new Date(i.created_at)>new Date(old.last))old.last=i.created_at;}else grouped.set(key,{name:i.name,phone:i.phone,email:i.email,enquiries:1,last:i.created_at,city});});
    return [...grouped.values()];
  },[items]);
  const filtered=customers.filter(c=>`${c.name} ${c.phone} ${c.city} ${c.email||""}`.toLowerCase().includes(search.toLowerCase()));
  return <>
    <PageHeader title="Customers" description="Contacts collected from actual website enquiries."/>
    {error&&<p className="login-error">{error}</p>}
    <div className="customer-stat panel"><span className="stat-icon blue"><Users size={19}/></span><div><small>Total customers</small><strong>{customers.length}</strong></div></div>
    <section className="panel list-panel"><div className="list-toolbar"><label className="admin-search"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search customers..."/></label></div><div className="table-wrap"><table className="admin-table"><thead><tr><th>Customer</th><th>City</th><th>Email</th><th>Phone</th><th>Enquiries</th><th>Last enquiry</th></tr></thead><tbody>{filtered.map(c=><tr key={c.phone}><td><strong>{c.name}</strong></td><td>{c.city}</td><td>{c.email||"—"}</td><td><a href={`tel:${c.phone}`}>{c.phone}</a></td><td>{c.enquiries}</td><td>{new Date(c.last).toLocaleDateString("en-IN")}</td></tr>)}</tbody></table>{filtered.length===0&&<div className="empty-table">No customers found.</div>}</div></section>
  </>;
}
