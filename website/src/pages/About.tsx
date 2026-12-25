import { HeartHandshake, ShieldCheck, Target, Users } from "lucide-react";
import SectionHeading from "../components/common/SectionHeading";

export default function About() {
  return (
    <section className="page-section">
      <div className="container">
        <SectionHeading eyebrow="ABOUT CARESURGICAL" title="A dependable partner for healthcare essentials" description="CareSurgical is being built with a simple purpose: make sourcing medical and surgical essentials easier for healthcare providers." centered />
        <div className="about-page-grid">
          <div className="about-photo"><img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=85" alt="Healthcare professional in a medical setting" /></div>
          <div className="about-copy"><span className="eyebrow">OUR APPROACH</span><h2>Focused on care, service and reliability.</h2><p>We understand that hospitals, clinics and healthcare professionals need access to everyday consumables and surgical essentials. Our goal is to support these requirements with clear product information, transparent communication and a responsive enquiry process.</p><p>Based in Aligarh, Uttar Pradesh, CareSurgical is focused on building long-term relationships with healthcare providers and supply partners.</p></div>
        </div>
        <div className="values-grid">
          <div><ShieldCheck /><h3>Quality Focus</h3><p>We aim to work with reliable sources and provide clear product details.</p></div>
          <div><HeartHandshake /><h3>Service Mindset</h3><p>We value responsive communication and long-term relationships.</p></div>
          <div><Target /><h3>Practical Solutions</h3><p>We focus on commonly needed products and bulk supply enquiries.</p></div>
          <div><Users /><h3>Provider First</h3><p>We want to make the sourcing process easier for healthcare teams.</p></div>
        </div>
      </div>
    </section>
  );
}
