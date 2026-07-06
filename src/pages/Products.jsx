import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { fetchProducts } from "../api/mockApi";
import ProductCard from "../components/ProductCard";

function Products() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "all";

  useEffect(() => {
    let active = true;
    fetchProducts()
      .then((data) => active && setProducts(data))
      .catch((err) => active && setError(err.message))
      .finally(() => active && setIsLoading(false));
    return () => {
      active = false;
    };
  }, []);

  if (isLoading) return <p className="status">Memuat produk…</p>;
  if (error) return <p className="status error">Gagal memuat produk: {error}</p>;

  const categories = ["all", ...new Set(products.map((p) => p.category))];
  const visible =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);

  return (
    <div className="page">
      <h1>Produk</h1>

      <div className="filters">
        {categories.map((c) => (
          <button
            key={c}
            className={"button" + (category === c ? " button--primary" : "")}
            onClick={() => setSearchParams(c === "all" ? {} : { category: c })}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid">
        {visible.map((p) => (
          <Link key={p.id} to={`/products/${p.id}`} className="card-link">
            <ProductCard product={p} />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Products;
