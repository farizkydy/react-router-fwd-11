import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchOrder, formatRupiah } from "../api/mockApi";

function OrderDetail() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchOrder(orderId)
      .then((data) => {
        if (!active) return;
        setOrder(data);
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message);
        setOrder(null);
      })
      .finally(() => active && setIsLoading(false));
    return () => {
      active = false;
    };
  }, [orderId]);

  if (isLoading) return <p className="status">Memuat order…</p>;
  if (error) return <p className="status error">{error}</p>;

  return (
    <div className="page">
      <Link to="/dashboard/orders" className="button">
        ← Kembali ke orders
      </Link>
      <h1>{order.id}</h1>
      <p>
        Tanggal: {order.date} · Status:{" "}
        <span className={`badge badge--${order.status}`}>{order.status}</span>
      </p>

      <h2>Item</h2>
      <ul className="list">
        {order.items.map((it) => (
          <li key={it.productId} className="list__row">
            <span>{it.name}</span>
            <span>×{it.qty}</span>
            <span>{formatRupiah(it.price)}</span>
            <span>{formatRupiah(it.price * it.qty)}</span>
          </li>
        ))}
      </ul>
      <p className="card__price">Total: {formatRupiah(order.total)}</p>
    </div>
  );
}

export default OrderDetail;
