import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/common/ProductCard";
import SectionHeading from "../components/common/SectionHeading";
import { categories } from "../data/products";
import { useProducts } from "../hooks/useProducts";

export default function Products() {
  const { products, loading, error } = useProducts();
  const [params] = useSearchParams();
  const initialCategory = params.get("category") ?? "All Products";
  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => products.filter((product) =>
    (category === "All Products" || product.category === category) &&
    `${product.name} ${product.category}`.toLowerCase().includes(search.toLowerCase())
  ), [category, search]);

  return (
    <section className="page-section">
      <div className="container">
        <SectionHeading eyebrow="OUR PRODUCT RANGE" title="Medical & Surgical Products" description="Explore our range of commonly requested medical and surgical essentials. For pricing and bulk availability, send us an enquiry." centered />
        <div className="product-toolbar">
          <div className="filter-tabs">
            {["All Products", ...categories.map((item) => item.name)].map((item) => (
              <button key={item} className={category === item ? "filter-active" : ""} onClick={() => setCategory(item)}>{item}</button>
            ))}
          </div>
          <label className="search-box"><Search size={18} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." /></label>
        </div>
        {loading && <div className="empty-state">Loading products...</div>}
        {!loading && error && <div className="empty-state">Unable to load products: {error}</div>}
        {!loading && !error && filtered.length ? <div className="product-grid">{filtered.map((product) => <ProductCard key={product.id} product={product} />)}</div> : !loading && !error ? <div className="empty-state">No products found. Try another search.</div> : null}
      </div>
    </section>
  );
}
