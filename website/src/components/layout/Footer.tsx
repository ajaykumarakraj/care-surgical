import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="brand footer-brand">
            <span className="brand-mark">C<span>+</span></span>
            <span className="brand-copy"><strong>CareSurgical</strong><small>MEDICAL SUPPLIES</small></span>
          </Link>
          <p className="footer-about">Reliable medical and surgical essentials for hospitals, clinics and healthcare professionals.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link to="/products">Our Products</Link>
          <Link to="/about">About CareSurgical</Link>
          <Link to="/request-quote">Request a Quote</Link>
          <Link to="/contact">Contact Us</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <p><MapPin size={16} /> Aligarh, Uttar Pradesh, India</p>
          <p><Phone size={16} /> Add your business phone</p>
          <p><Mail size={16} /> Add your business email</p>
        </div>
      </div>
      <div className="container footer-bottom">© {new Date().getFullYear()} CareSurgical. All rights reserved.</div>
    </footer>
  );
}
