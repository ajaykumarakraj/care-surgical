import { useEffect, useState } from "react";
import type { Product } from "../types";
import { apiRequest } from "../lib/api";
type ApiProduct = { id: number; name: string; category_name?: string | null; description?: string | null; image_url?: string | null; price?: number | string | null };
const fallbackImage = "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=85";
const API_ORIGIN = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/api\/?$/, "");
const veryHigh = new Set(["Surgical Gloves", "Examination Gloves", "2 ml Syringe", "5 ml Syringe", "10 ml Syringe", "Cotton Roll", "Gauze Roll", "Cotton Bandage"]);
export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    apiRequest<{success:boolean;data:{items:ApiProduct[]}}>("/products?limit=100")
      .then((result) => { if (active) setProducts(result.data.items.map((item) => ({
        id:item.id, name:item.name, category:item.category_name || "Surgical Essentials",
        demand:veryHigh.has(item.name) ? "Very High" : "High",
        description:item.description || "Medical and surgical essential for healthcare providers.",
        image:item.image_url ? (item.image_url.startsWith("http") ? item.image_url : `${API_ORIGIN}${item.image_url}`) : fallbackImage,
        price:Number(item.price || 0)
      }))); })
      .catch((err:Error) => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  return { products, loading, error };
}
