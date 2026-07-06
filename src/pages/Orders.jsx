import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchOrders, formatRupiah } from "../api/mockApi";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    fetchOrders()
      .then((data) => active && setOrders(data))
      .catch((err) => active && setError(err.message))
      .finally(() => active && setIsLoading(false));
    return () => {
      active = false;
    };
  }, []);

  if (isLoading) return <p className="status">Memuat order…</p>;
  if (error) return <p className="status error">Gagal memuat order: {error}</p>;

  return (
    <div className="page">
      <h1>Orders</h1>
      <ul className="list">
        {orders.map((o) => (
          <li key={o.id} className="list__row">
            <Link to={`/dashboard/orders/${o.id}`}>
              <strong>{o.id}</strong>
            </Link>
            <span>{o.date}</span>
            <span className={`badge badge--${o.status}`}>{o.status}</span>
            <span>{formatRupiah(o.total)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Orders;
