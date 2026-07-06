import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchProduct, formatRupiah } from "../api/mockApi";

// TODO (branch 04): ganti pengambilan data di useEffect berikut dengan useQuery
// agar datanya ter-cache (tidak fetch ulang selama masih segar). Lihat HINTS.md.
//   const { data: product, isLoading, isError } = useQuery({
//     queryKey: ["product", productId],
//     queryFn: () => fetchProduct(productId),
//   });
function ProductDetail() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchProduct(productId)
      .then((data) => {
        if (!active) return;
        setProduct(data);
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message);
        setProduct(null);
      })
      .finally(() => active && setIsLoading(false));
    return () => {
      active = false;
    };
  }, [productId]);

  if (isLoading) return <p className="status">Memuat produk…</p>;
  if (error) return <p className="status error">{error}</p>;

  return (
    <div className="page">
      <Link to="/products" className="button">
        ← Kembali ke produk
      </Link>
      <h1>
        {product.emoji} {product.name}
      </h1>
      <p className="card__category">Kategori: {product.category}</p>
      <p className="card__price">Harga: {formatRupiah(product.price)}</p>
      <p>{product.description}</p>
    </div>
  );
}

export default ProductDetail;
