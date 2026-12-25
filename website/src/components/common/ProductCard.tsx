import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "../../types";

export default function ProductCard({ product }: { product: Product }) {
  console.log("PRODUCT IMAGE:", product.image);
console.log("PRODUCT DATA:", product);
  return (
    <article className="product-card">
      <div className="product-image">
       <img
  src={
    product.image?.startsWith("http")
      ? product.image
      : `http://localhost:5000/uploads/${product.image}`
  }
  alt={product.name}
 
/>
        <span className={`demand-tag ${product.demand === "Very High" ? "demand-high" : ""}`}>
          {product.demand === "Very High" ? "High Demand" : "Popular"}
        </span>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        {product.price !== undefined && product.price > 0 && <strong className="product-price">₹{Number(product.price).toFixed(2)}</strong>}
        <Link to={`/request-quote?product=${encodeURIComponent(product.name)}`} className="text-link">
          Enquire Now <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}
