export type Product = {
  id: number;
  name: string;
  category: string;
  demand: "Very High" | "High";
  description: string;
  image: string;
  price?: number;
};

export type EnquiryForm = {
  name: string;
  organization: string;
  phone: string;
  email: string;
  city: string;
  message: string;
};
