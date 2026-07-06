import { formatRupiah } from "../api/mockApi";

// Komponen presentasional murni. Navigasi ke halaman detail ditangani
// di branch 01 (bungkus dengan <Link> / tombol useNavigate).
function ProductCard({ product }) {
  return (
    <article className="card">
      <div className="card__emoji" aria-hidden="true">{product.emoji}</div>
      <h3>{product.name}</h3>
      <p className="card__category">{product.category}</p>
      <p className="card__price">{formatRupiah(product.price)}</p>
    </article>
  );
}

export default ProductCard;
