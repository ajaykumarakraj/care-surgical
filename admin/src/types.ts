export type AdminProduct = {
  id: number;
  name: string;
  category: string;
  sku: string;
  stock: number;
  price: number;
  status: "Active" | "Low Stock" | "Out of Stock";
};

export type Enquiry = {
  id: string;
  customer: string;
  organization: string;
  product: string;
  date: string;
  status: "New" | "In Progress" | "Quoted" | "Closed";
  phone: string;
};
