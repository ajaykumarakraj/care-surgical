import type { AdminProduct, Enquiry } from "./types";

export const initialProducts: AdminProduct[] = [
  { id: 1, name: "Surgical Gloves", category: "Gloves & Protection", sku: "CS-GLO-001", stock: 240, price: 0, status: "Active" },
  { id: 2, name: "Examination Gloves", category: "Gloves & Protection", sku: "CS-GLO-002", stock: 180, price: 0, status: "Active" },
  { id: 3, name: "2 ml Syringe", category: "Syringes & Needles", sku: "CS-SYR-002", stock: 24, price: 0, status: "Low Stock" },
  { id: 4, name: "5 ml Syringe", category: "Syringes & Needles", sku: "CS-SYR-005", stock: 0, price: 0, status: "Out of Stock" },
  { id: 5, name: "10 ml Syringe", category: "Syringes & Needles", sku: "CS-SYR-010", stock: 95, price: 0, status: "Active" },
  { id: 6, name: "Cotton Roll", category: "Dressings & Bandages", sku: "CS-COT-001", stock: 75, price: 0, status: "Active" },
  { id: 7, name: "Gauze Roll", category: "Dressings & Bandages", sku: "CS-GAU-001", stock: 18, price: 0, status: "Low Stock" },
  { id: 8, name: "Cotton Bandage", category: "Dressings & Bandages", sku: "CS-BAN-001", stock: 60, price: 0, status: "Active" },
  { id: 9, name: "Disposable Needles", category: "Syringes & Needles", sku: "CS-NEE-001", stock: 0, price: 0, status: "Out of Stock" }
];

export const initialEnquiries: Enquiry[] = [
  { id: "CSQ-1024", customer: "Aarogya Clinic", organization: "Aarogya Clinic", product: "Surgical Gloves, 5 boxes", date: "08 Dec 2026", status: "New", phone: "+91 98XXXXXX21" },
  { id: "CSQ-1023", customer: "Dr. Rahul Sharma", organization: "Sharma Nursing Home", product: "5 ml Syringe, 500 pcs", date: "07 Dec 2026", status: "In Progress", phone: "+91 97XXXXXX14" },
  { id: "CSQ-1022", customer: "City Care Hospital", organization: "City Care Hospital", product: "Cotton Roll, 20 packs", date: "06 Dec 2026", status: "Quoted", phone: "+91 99XXXXXX45" },
  { id: "CSQ-1021", customer: "LifeLine Clinic", organization: "LifeLine Clinic", product: "IV Set, 100 pcs", date: "05 Dec 2026", status: "Closed", phone: "+91 96XXXXXX33" },
  { id: "CSQ-1020", customer: "Ayesha Medical Centre", organization: "Ayesha Medical Centre", product: "Examination Gloves, 10 boxes", date: "04 Dec 2026", status: "New", phone: "+91 95XXXXXX62" }
];
