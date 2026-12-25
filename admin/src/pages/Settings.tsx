import { useState } from "react";
import PageHeader from "../components/PageHeader";

export default function Settings() {
  const [business, setBusiness] = useState("CareSurgical");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [saved, setSaved] = useState(false);
  return (
    <>
      <PageHeader title="Settings" description="Set your business contact details for the admin workspace." />
      <form className="panel settings-form" onSubmit={(e) => { e.preventDefault(); setSaved(true); }}>
        <h2>Business profile</h2><p>These are local demo settings and are not saved to a server.</p>
        <label>Business name<input value={business} onChange={(e) => { setBusiness(e.target.value); setSaved(false); }} /></label>
        <label>Business email<input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setSaved(false); }} placeholder="business@example.com" /></label>
        <label>Business phone<input value={phone} onChange={(e) => { setPhone(e.target.value); setSaved(false); }} placeholder="+91..." /></label>
        <button className="admin-button" type="submit">Save settings</button>{saved && <span className="settings-saved">Settings saved for this preview session.</span>}
      </form>
    </>
  );
}
