import { Link } from "react-router-dom";
import { MapPin, Mail, Phone, ArrowRight } from "lucide-react";
import SectionHeading from "../components/common/SectionHeading";

export default function Contact() {
  return (
    <section className="page-section">
      <div className="container">
        <SectionHeading eyebrow="GET IN TOUCH" title="Let's discuss your supply needs" description="Contact CareSurgical for product information, availability and bulk requirements." centered />
        <div className="contact-grid">
          <div className="contact-card"><span><MapPin /></span><h3>Location</h3><p>Aligarh, Uttar Pradesh, India</p></div>
          <div className="contact-card"><span><Phone /></span><h3>Phone</h3><p>Add your official business phone number</p></div>
          <div className="contact-card"><span><Mail /></span><h3>Email</h3><p>Add your official business email address</p></div>
        </div>
        <div className="contact-cta"><div><h2>Need a bulk quotation?</h2><p>Send your product list, required quantity and delivery location.</p></div><Link to="/request-quote" className="btn btn-primary">Request a Quote <ArrowRight size={17} /></Link></div>
      </div>
    </section>
  );
}
