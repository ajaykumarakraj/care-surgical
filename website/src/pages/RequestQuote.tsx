import { FormEvent, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import SectionHeading from "../components/common/SectionHeading";
import { apiRequest } from "../lib/api";

export default function RequestQuote() {
  const [params] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "", organization: "", phone: "", email: "", city: "",
    product: params.get("product") ?? "", quantity: "", message: ""
  });

  function update(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setSubmitted(false);
    try {
      await apiRequest("/enquiries", {
        method: "POST",
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email || null,
          quantity: form.quantity || null,
          message: [
            form.organization ? `Organization: ${form.organization}` : "",
            form.city ? `City: ${form.city}` : "",
            form.product ? `Product: ${form.product}` : "",
            form.message ? `Details: ${form.message}` : "",
          ].filter(Boolean).join("\n"),
        }),
      });
      setSubmitted(true);
      setForm({ name: "", organization: "", phone: "", email: "", city: "", product: "", quantity: "", message: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to submit enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="page-section">
      <div className="container quote-layout">
        <div className="quote-intro">
          <SectionHeading eyebrow="BULK & PRODUCT ENQUIRY" title="Request a quotation" description="Tell us what you need. Share product names, quantities and delivery location so we can understand your requirement." />
          <div className="quote-points"><p><CheckCircle2 /> Product and bulk supply enquiries</p><p><CheckCircle2 /> Hospitals, clinics and healthcare providers</p><p><CheckCircle2 /> Clear communication about availability</p></div>
          <div className="quote-help"><strong>Helpful tip</strong><p>For faster assistance, include product size, brand preference (if any), quantity and delivery city.</p></div>
        </div>
        <form className="quote-form" onSubmit={handleSubmit}>
          <h3>Your details</h3>
          <div className="form-grid">
            <label>Full Name *<input required value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Enter your name" /></label>
            <label>Hospital / Organization<input value={form.organization} onChange={(e) => update("organization", e.target.value)} placeholder="Organization name" /></label>
            <label>Phone Number *<input required type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="Your contact number" /></label>
            <label>Email Address<input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" /></label>
            <label>City *<input required value={form.city} onChange={(e) => update("city", e.target.value)} placeholder="Delivery city" /></label>
            <label>Product Name *<input required value={form.product} onChange={(e) => update("product", e.target.value)} placeholder="e.g. Surgical Gloves" /></label>
            <label>Required Quantity<input value={form.quantity} onChange={(e) => update("quantity", e.target.value)} placeholder="e.g. 10 boxes" /></label>
            <label className="full-field">Additional Details<textarea rows={4} value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="Share sizes, brand preference or other requirements..." /></label>
          </div>
          <button className="btn btn-primary submit-btn" type="submit" disabled={submitting}>{submitting ? "Sending..." : "Send Enquiry"}</button>
          {submitted && <p className="form-success">Thank you! Your enquiry has been submitted successfully. Our team will contact you.</p>}
          {error && <p className="form-note" role="alert">{error}</p>}
          <small className="form-note">Your enquiry is sent to CareSurgical for follow-up.</small>
        </form>
      </div>
    </section>
  );
}
