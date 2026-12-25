import { ArrowRight, ShieldCheck, Truck, Headphones, BadgeCheck } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/common/SectionHeading";
import ProductCard from "../components/common/ProductCard";
import { categories } from "../data/products";
import { useProducts } from "../hooks/useProducts";

export default function Home() {
  const { products } = useProducts();
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow light-eyebrow">YOUR TRUSTED SUPPLY PARTNER</span>
            <h1>Reliable Supplies.<br /><em>Better Care.</em></h1>
            <p>Medical and surgical essentials for hospitals, clinics and healthcare professionals — with dependable service and responsive support.</p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-white">Explore Products <ArrowRight size={18} /></Link>
              <Link to="/request-quote" className="btn btn-outline-white">Request a Quote</Link>
            </div>
            <div className="hero-note"><ShieldCheck size={18} /> Quality-focused sourcing · Bulk enquiry support</div>
          </div>
          <div className="hero-visual">
            <img src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1200&q=90" alt="Medical professional preparing medical supplies" />
            <div className="floating-card"><span className="floating-icon"><BadgeCheck size={22} /></span><div><strong>Healthcare essentials</strong><small>One dependable supply partner</small></div></div>
          </div>
        </div>
        <div className="hero-shape" />
      </section>

      <section className="trust-strip">
        <div className="container trust-grid">
          <div><ShieldCheck /><span><strong>Quality Focus</strong><small>Carefully sourced essentials</small></span></div>
          <div><Truck /><span><strong>Bulk Enquiries</strong><small>For clinics and hospitals</small></span></div>
          <div><Headphones /><span><strong>Responsive Support</strong><small>Clear communication</small></span></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="EXPLORE OUR RANGE" title="Medical supplies, made simple" description="Browse essential product categories for day-to-day healthcare requirements." centered />
          <div className="category-grid">
            {categories.map((category) => (
              <Link to={`/products?category=${encodeURIComponent(category.name)}`} className="category-card" key={category.name}>
                <span className="category-icon">{category.icon}</span>
                <h3>{category.name}</h3>
                <p>{category.count}</p>
                <span className="category-arrow"><ArrowRight size={18} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-topline">
            <SectionHeading eyebrow="POPULAR PRODUCTS" title="Frequently requested essentials" description="A selection of commonly requested medical and surgical products." />
            <Link to="/products" className="btn btn-secondary desktop-button">View All Products <ArrowRight size={17} /></Link>
          </div>
          <div className="product-grid">
            {products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
          <Link to="/products" className="btn btn-secondary mobile-button">View All Products <ArrowRight size={17} /></Link>
        </div>
      </section>

      <section className="section">
        <div className="container about-banner">
          <div><span className="eyebrow">WHY CARESURGICAL</span><h2>Supporting the people<br />who care for others.</h2><p>We aim to make sourcing everyday medical and surgical essentials simpler for healthcare providers through clear communication, product availability updates and bulk enquiry support.</p><Link to="/about" className="btn btn-primary">Know More About Us <ArrowRight size={17} /></Link></div>
          <div className="about-stat"><strong>Care</strong><span>At the centre of every supply</span><div className="stat-line" /></div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <div><span className="eyebrow light-eyebrow">LET'S WORK TOGETHER</span><h2>Looking for a dependable<br />medical supply partner?</h2><p>Share your product list and quantity requirements. Our team will get back to you.</p></div>
          <Link to="/request-quote" className="btn btn-white">Send Your Enquiry <ArrowRight size={18} /></Link>
        </div>
      </section>
    </>
  );
}
