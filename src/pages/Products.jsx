import { useEffect, useState } from "react";
import { fetchProducts } from "../api/mockApi";
import ProductCard from "../components/ProductCard";

function Products() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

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

  return (
    <div className="page">
      <h1>Produk</h1>

      {/* TODO (branch 01): filter category memakai useSearchParams.
            Contoh URL: /products?category=keyboard
            Baca: const [searchParams] = useSearchParams(); */}

      <div className="grid">
        {products.map((p) => (
          // TODO (branch 01): bungkus kartu ini agar bisa dibuka ke /products/:id.
          //   Pilihan: <Link to={`/products/${p.id}`}>  atau  tombol + useNavigate().
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default Products;
