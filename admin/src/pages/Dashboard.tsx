import { useEffect, useState } from "react";
import { ArrowRight, Boxes, ClipboardList, Users, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { apiRequest } from "../lib/api";
type Summary={products:{total:number;low_stock:number};enquiries:{total:number;new:number};customers:{total:number};recent_enquiries:{id:number;name:string;phone:string;status:string;created_at:string}[]};
export default function Dashboard() {
  const [data,setData]=useState<Summary|null>(null);
  const [error,setError]=useState("");
  useEffect(()=>{apiRequest<{data:Summary}>("/admin/dashboard/summary").then(r=>setData(r.data)).catch(e=>setError(e instanceof Error?e.message:"Unable to load dashboard"));},[]);
  const stats=[
    {label:"Total Products",value:data?.products.total??"—",change:"Active catalogue",icon:Boxes,tone:"green"},
    {label:"New Enquiries",value:data?.enquiries.new??"—",change:"Needs your attention",icon:ClipboardList,tone:"orange"},
    {label:"Customers",value:data?.customers.total??"—",change:"Unique phone numbers",icon:Users,tone:"blue"},
    {label:"Low Stock",value:data?.products.low_stock??"—",change:"10 units or fewer",icon:AlertTriangle,tone:"purple"}
  ];
  return <>
    <PageHeader eyebrow="CARESURGICAL WORKSPACE" title="Welcome back, Admin 👋" description="Live overview from your CareSurgical database." action={<Link className="admin-button" to="/admin/products"><Boxes size={16}/> Manage Products</Link>}/>
    {error&&<p className="login-error">{error}</p>}
    <div className="stats-grid">{stats.map(({label,value,change,icon:Icon,tone})=><article className="stat-card" key={label}><div className="stat-top"><span>{label}</span><i className={`stat-icon ${tone}`}><Icon size={19}/></i></div><strong className="stat-value">{value}</strong><div className="stat-bottom"><span>{change}</span></div></article>)}</div>
    <section className="panel recent-panel"><div className="panel-heading"><div><h2>Recent enquiries</h2><p>Latest customer quotation requests</p></div><Link to="/admin/enquiries">View all enquiries <ArrowRight size={15}/></Link></div>
      <div className="table-wrap"><table className="admin-table"><thead><tr><th>Enquiry ID</th><th>Customer</th><th>Phone</th><th>Date</th><th>Status</th></tr></thead><tbody>{(data?.recent_enquiries||[]).map(item=><tr key={item.id}><td className="table-id">CSQ-{String(item.id).padStart(4,"0")}</td><td><strong>{item.name}</strong></td><td>{item.phone}</td><td>{new Date(item.created_at).toLocaleDateString("en-IN")}</td><td><span className={`status-pill status-${item.status==="new"?"warning":item.status==="closed"?"closed":"quoted"}`}>{item.status}</span></td></tr>)}</tbody></table>{data&&data.recent_enquiries.length===0&&<div className="empty-table">No enquiries received yet.</div>}</div>
    </section>
    <p className="demo-note">Monthly sales are not shown because the current API does not yet include an orders or sales module.</p>
  </>;
}
