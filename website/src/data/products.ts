import type { Product } from "../types";

export const products: Product[] = [
  { id: 1, name: "Surgical Gloves", category: "Gloves & Protection", demand: "Very High", description: "Disposable gloves for routine clinical and surgical use.", image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=85" },
  { id: 2, name: "Examination Gloves", category: "Gloves & Protection", demand: "Very High", description: "Everyday examination gloves for healthcare settings.", image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=85" },
  { id: 3, name: "2 ml Syringe", category: "Syringes & Needles", demand: "Very High", description: "Sterile, single-use syringe for clinical requirements.", image: "https://images.unsplash.com/photo-1583912267550-d6c2b1a6e4a5?auto=format&fit=crop&w=900&q=85" },
  { id: 4, name: "5 ml Syringe", category: "Syringes & Needles", demand: "Very High", description: "Single-use syringe supplied in bulk quantities.", image: "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=900&q=85" },
  { id: 5, name: "10 ml Syringe", category: "Syringes & Needles", demand: "Very High", description: "Medical syringe for clinics, hospitals and care centres.", image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=900&q=85" },
  { id: 6, name: "Cotton Roll", category: "Dressings & Bandages", demand: "Very High", description: "Absorbent cotton for medical dressing requirements.", image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=900&q=85" },
  { id: 7, name: "Gauze Roll", category: "Dressings & Bandages", demand: "Very High", description: "Gauze dressing material for medical use.", image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=900&q=85" },
  { id: 8, name: "Cotton Bandage", category: "Dressings & Bandages", demand: "Very High", description: "Bandage essentials for clinics and hospitals.", image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=85" },
  { id: 9, name: "Disposable Needles", category: "Syringes & Needles", demand: "High", description: "Single-use needles in commonly requested sizes.", image: "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=900&q=85" },
  { id: 10, name: "Crepe Bandage", category: "Dressings & Bandages", demand: "High", description: "Elastic support bandage for first-aid and clinical use.", image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=900&q=85" },
  { id: 11, name: "Micropore Tape", category: "Dressings & Bandages", demand: "High", description: "Medical adhesive tape for dressing applications.", image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=900&q=85" },
  { id: 12, name: "Surgical Blade", category: "Surgical Essentials", demand: "High", description: "Sterile surgical blades for professional healthcare use.", image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=85" },
  { id: 13, name: "IV Set", category: "Surgical Essentials", demand: "High", description: "Infusion set for hospital and clinical supply.", image: "https://images.unsplash.com/photo-1583912267550-d6c2b1a6e4a5?auto=format&fit=crop&w=900&q=85" },
  { id: 14, name: "Urine Bag", category: "Surgical Essentials", demand: "High", description: "Disposable urine collection bags for patient care.", image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=85" },
  { id: 15, name: "Disposable Apron", category: "Gloves & Protection", demand: "High", description: "Protective disposable apron for healthcare staff.", image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=85" },
  { id: 16, name: "Face Mask", category: "Gloves & Protection", demand: "High", description: "Disposable face masks for daily clinical use.", image: "https://images.unsplash.com/photo-1584634731339-252c581abfc5?auto=format&fit=crop&w=900&q=85" },
  { id: 17, name: "Disposable Shoe Cover", category: "Gloves & Protection", demand: "High", description: "Disposable shoe covers for clean clinical environments.", image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=85" }
];

export const categories = [
  { name: "Gloves & Protection", count: "5 products", icon: "✚" },
  { name: "Syringes & Needles", count: "4 products", icon: "＋" },
  { name: "Dressings & Bandages", count: "5 products", icon: "▤" },
  { name: "Surgical Essentials", count: "3 products", icon: "⚕" }
];
