import { Link } from "react-router-dom";

export default function NotFound() {
  return <section className="not-found"><span>404</span><h1>Page not found</h1><p>The page you're looking for may have moved or doesn't exist.</p><Link to="/" className="btn btn-primary">Back to Home</Link></section>;
}
