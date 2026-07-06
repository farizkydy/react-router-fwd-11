# HINTS — 01 Basic Routing

> Kerjakan semua `// TODO` bertanda **(branch 01)**. Petunjuk di bawah tersusun
> **3 level**: makin bawah makin jelas. Coba sebisanya pakai level 1–2 dulu.
> **Solusi lengkap ada di branch `02-protecting-routes`.**

## Tujuan

Memasang routing dasar memakai React Router: navigasi antar halaman tanpa reload
(URL berubah, halaman berganti), baca data dinamis dari URL, dan susun layout
bersama dengan nested route.

API utama: `BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink`, `useNavigate`,
`useParams`, `useSearchParams`, `Outlet`.

---

## 1. Pasang `BrowserRouter` (main.jsx)

**Level 1 — Konsep.** React Router butuh satu pembungkus di paling atas supaya
semua komponen di dalamnya tahu halaman aktifnya mana.

**Level 2 — API.** Impor `BrowserRouter` dari `"react-router-dom"`, lalu bungkus
`<App />`. Tanpa ini, hook seperti `useNavigate`/`useParams` akan error.

**Level 3 — Sketsa.**
```jsx
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
```

---

## 2. Definisi `Routes` + halaman 404 (App.jsx)

**Level 1 — Konsep.** App.jsx jadi "peta URL → komponen". Tiap URL dipetakan ke
satu halaman. Ada satu route khusus untuk URL yang tidak cocok mana pun (404).

**Level 2 — API.** Gunakan `<Routes>` berisi banyak `<Route path=... element=.../>`.
Path `"*"` adalah catch-all → render `<NotFound />`. Ingat `import` halamannya.

**Level 3 — Sketsa.**
```jsx
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
// ... impor halaman lainnya ...

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:productId" element={<ProductDetail />} />
      {/* route /dashboard: lihat bagian 7 (nested) */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
```

---

## 3. Navbar dengan `Link` / `NavLink` (buat `src/components/Navbar.jsx`)

**Level 1 — Konsep.** Pakai `<a>` biasa bikin halaman reload. React Router punya
komponen khusus yang berganti halaman tanpa reload.

**Level 2 — API.** `<Link to="...">` untuk navigasi biasa. `<NavLink>` sama
seperti Link tapi tahu kalau URL-nya sedang aktif — bagus untuk menu yang
disorot. `className` NavLink bisa terima fungsi `({ isActive }) => ...`.

**Level 3 — Sketsa.** Tampilkan Navbar di App.jsx (di luar `<Routes>` agar selalu muncul).
```jsx
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="navbar__brand">🧭 Shop/Admin</Link>
      <nav>
        <NavLink to="/products" className={({ isActive }) => isActive ? "active" : ""}>
          Produk
        </NavLink>
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? "active" : ""}>
          Dashboard
        </NavLink>
      </nav>
    </header>
  );
}
```
(Tambahkan styling `.navbar` di `App.css` sesuai selera.)

---

## 4. Navigasi imperatif dengan `useNavigate`

**Level 1 — Konsep.** Kadang navigasi tidak dipicu klik link, tapi dari kode —
mis. setelah klik tombol "Lihat detail".

**Level 2 — API.** `const navigate = useNavigate();` lalu panggil `navigate("/path")`.

**Level 3 — Sketsa.** (mis. di `Products.jsx` atau `Orders.jsx`)
```jsx
import { useNavigate } from "react-router-dom";
const navigate = useNavigate();
// pada kartu / baris:
<button onClick={() => navigate(`/products/${product.id}`)}>Lihat</button>
```
Alternatif: bungkus kartu dengan `<Link to={...}>` (lihat bagian 3).

---

## 5. Dynamic param dengan `useParams` — `ProductDetail.jsx` & `OrderDetail.jsx`

**Level 1 — Konsep.** URL seperti `/products/p-01` punya segmen dinamis `p-01`.
Cara baca segmen itu di dalam komponen?

**Level 2 — API.** Nama param mengikuti `:nama` di definisi route. Route
`/products/:productId` → `const { productId } = useParams();`. Lalu pakai `productId`
itu untuk fetch data.

**Level 3 — Sketsa.** (`ProductDetail.jsx`)
```jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchProduct, formatRupiah } from "../api/mockApi";

function ProductDetail() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchProduct(productId)
      .then((data) => active && setProduct(data))
      .finally(() => active && setIsLoading(false));
    return () => { active = false; };
  }, [productId]);

  if (isLoading) return <p className="status">Memuat…</p>;
  return (
    <div className="page">
      <h1>{product.emoji} {product.name}</h1>
      <p>Kategori: {product.category}</p>
      <p>Harga: {formatRupiah(product.price)}</p>
      <p>{product.description}</p>
    </div>
  );
}
```
Lakukan hal serupa di `OrderDetail.jsx` (pakai `orderId`, panggil `fetchOrder`).

---

## 6. Query string dengan `useSearchParams` — filter produk (`Products.jsx`)

**Level 1 — Konsep.** Filter/sort/pagination idealnya disimpan di URL (contoh:
`/products?category=keyboard`) supaya bisa di-share & di-bookmark.

**Level 2 — API.** `const [searchParams, setSearchParams] = useSearchParams();`
Baca: `searchParams.get("category")`. Filter daftar produk berdasarkan nilai itu.

**Level 3 — Sketsa.**
```jsx
const [searchParams, setSearchParams] = useSearchParams();
const activeCategory = searchParams.get("category") || "all";

const visible = activeCategory === "all"
  ? products
  : products.filter((p) => p.category === activeCategory);

// tombol filter:
<button onClick={() => setSearchParams({ category: "keyboard" })}>Keyboard</button>
<button onClick={() => setSearchParams({})}>Semua</button>
```

---

## 7. Nested routes + `Outlet` — DashboardLayout

**Level 1 — Konsep.** Semua halaman `/dashboard/*` berbagi sidebar yang sama.
Kita buat satu layout, lalu child route dirender di dalam "slot" layout itu.

**Level 2 — API.** Di App.jsx, route `/dashboard` berisi `<Route>` anak. Di
`DashboardLayout.jsx`, render `<Outlet />` di tempat child harus tampil. Route
`index` = yang dirender saat URL persis `/dashboard`.

**Level 3 — Sketsa.** App.jsx:
```jsx
<Route path="/dashboard" element={<DashboardLayout />}>
  <Route index element={<DashboardHome />} />
  <Route path="orders" element={<Orders />} />
  <Route path="orders/:orderId" element={<OrderDetail />} />
</Route>
```
DashboardLayout.jsx:
```jsx
import { Outlet, NavLink } from "react-router-dom";

function DashboardLayout() {
  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <h2>Dashboard</h2>
        <NavLink to="/dashboard" end className={({isActive}) => isActive ? "active" : ""}>Ringkasan</NavLink>
        <NavLink to="/dashboard/orders" className={({isActive}) => isActive ? "active" : ""}>Orders</NavLink>
      </aside>
      <main className="dashboard-main">
        <Outlet />
      </main>
    </div>
  );
}
```
(Catatan: `end` di NavLink `/dashboard` agar tidak ikut aktif saat di `/dashboard/orders`.)

---

## ✅ Ceklis selesai

- [ ] `<BrowserRouter>` membalut `<App />` di main.jsx
- [ ] Semua URL di App.jsx memetakan ke halaman yang benar
- [ ] Navbar tampil di semua halaman; menu aktif tersorot
- [ ] Klik produk → buka detail (URL berubah jadi `/products/:productId`)
- [ ] Filter category mengubah URL (`?category=...`)
- [ ] `/dashboard` punya sidebar + child route via `<Outlet />`
- [ ] URL ngawur → tampil halaman 404

## Solusi

Bandingkan jawabanmu dengan branch berikutnya:
```bash
git switch 02-protecting-routes   # routing dasar sudah selesai di sini
```
