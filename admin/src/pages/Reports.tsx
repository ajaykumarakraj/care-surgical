import { Download, FileBarChart } from "lucide-react";
import PageHeader from "../components/PageHeader";

export default function Reports() {
  return (
    <>
      <PageHeader title="Reports" description="A starting point for tracking your business performance." action={<button className="admin-button" onClick={() => window.print()}><Download size={16} /> Print page</button>} />
      <div className="report-grid"><article className="panel report-card"><span className="report-icon"><FileBarChart /></span><h3>Enquiry report</h3><p>Track new requests, quotations sent and closed enquiries.</p><span className="report-placeholder">Waiting for live data</span></article><article className="panel report-card"><span className="report-icon"><FileBarChart /></span><h3>Product report</h3><p>Review product catalogue, stock levels and availability.</p><span className="report-placeholder">Waiting for live data</span></article><article className="panel report-card"><span className="report-icon"><FileBarChart /></span><h3>Customer report</h3><p>Understand customer enquiries and repeat requirements.</p><span className="report-placeholder">Waiting for live data</span></article></div>
    </>
  );
}
