# HINTS — 02 Protecting Routes

> Routing dasar sudah jalan di branch ini. Sekarang kamu membatasi siapa boleh
> membuka halaman apa. Kerjakan `// TODO` **(branch 02)**.
> **Solusi lengkap ada di branch `03-auth-routing`.**

## Tujuan

Membuat pola proteksi route di sisi **client**: `ProtectedRoute` (harus login +
boleh berbasis role) dan `PublicOnlyRoute` (jangan biarkan user yang sudah login
membuka halaman login).

API utama: `Navigate`, `Outlet`, `useLocation` (dari react-router-dom) + `useAuth`
(dari `MockAuthContext`).

> ⚠️ Proteksi client hanya soal **UX**. Keamanan sungguhnya tetap harus divalidasi
> di backend. Jangan percaya role di client untuk melindungi data.

Cara menguji tanpa backend: pakai tombol **DEV · masuk sebagai** di kanan atas
navbar untuk berganti role (User / Editor / Admin / Keluar).

---

## 1. `ProtectedRoute` — `src/components/ProtectedRoute.jsx`

**Level 1 — Konsep.** Sebelum child route dirender, cek dulu: sedang loading?
sudah login? role-nya boleh? Kalau tidak lolos, arahkan (redirect) ke halaman lain.

**Level 2 — API.** Baca auth dari `useAuth()` dan lokasi dari `useLocation()`.
- `isLoading` → tampilkan spinner (mencegah "flicker" redirect).
- belum login → `<Navigate to="/login" state={{ from: location }} replace />`.
- `allowedRoles` ada & `user.role` tidak termasuk → `<Navigate to="/unauthorized" replace />`.
- lolos → `<Outlet />`.

**Level 3 — Sketsa.**
```jsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/MockAuthContext";

function ProtectedRoute({ allowedRoles }) {
  const { user, isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <p className="status">Memuat…</p>;
  if (!isAuthenticated)
    return <Navigate to="/login" state={{ from: location }} replace />;
  if (allowedRoles && !allowedRoles.includes(user.role))
    return <Navigate to="/unauthorized" replace />;

  return <Outlet />;
}
export default ProtectedRoute;
```

**Kenapa `state={{ from: location }}`?** Supaya setelah login berhasil user bisa
dikembalikan ke halaman yang asal mau dibuka. (Alur kembali itu sendiri diselesaikan di branch 03.)

**Kenapa `isLoading` penting?** Saat halaman baru di-refresh, pengecekan auth
belum tentu selesai. Tanpa `isLoading`, user yang sebenarnya sudah login bisa
sempat di-redirect ke `/login` (flicker).

---

## 2. Bungkus `/dashboard` dengan `ProtectedRoute` (App.jsx)

**Level 1 — Konsep.** Satu `ProtectedRoute` cukup melindungi banyak route
sekaligus — taruh ia sebagai parent route.

**Level 2 — API.** Jadikan `<Route element={<ProtectedRoute />}>` sebagai
pembungkus, dan pindahkan route `/dashboard` beserta anak-anaknya ke dalamnya.

**Level 3 — Sketsa.**
```jsx
<Route element={<ProtectedRoute />}>
  <Route path="/dashboard" element={<DashboardLayout />}>
    <Route index element={<DashboardHome />} />
    <Route path="orders" element={<Orders />} />
    <Route path="orders/:orderId" element={<OrderDetail />} />
  </Route>
</Route>
```
Coba: belum login → buka `/dashboard` → harus diredirect ke `/login`.

---

## 3. `PublicOnlyRoute` — `src/components/PublicOnlyRoute.jsx` (+ bungkus `/login`)

**Level 1 — Konsep.** Kebalikan ProtectedRoute: kalau user sudah login dan
membuka `/login`, arahkan dia ke `/dashboard`.

**Level 2 — API.** Sama baca `useAuth()`. Jika `isAuthenticated` →
`<Navigate to="/dashboard" replace />`, selain itu `<Outlet />`.

**Level 3 — Sketsa.**
```jsx
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/MockAuthContext";

function PublicOnlyRoute() {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return <p className="status">Memuat…</p>;
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  return <Outlet />;
}
export default PublicOnlyRoute;
```
Lalu di App.jsx: `<Route element={<PublicOnlyRoute />}><Route path="/login" element={<Login />} /></Route>`.

---

## 4. 🧪 Latihan "Role Editor" — `/admin` khusus admin

**Tugas (sesuai slide):**
- Tambahkan route `/admin` yang HANYA boleh dibuka `admin`.
- Seorang **editor** boleh membuka `/dashboard/orders`.
- Editor **tidak boleh** membuka `/admin` → harus diredirect ke `/unauthorized`.

**Level 1 — Konsep.** `ProtectedRoute` sudah mendukung `allowedRoles`. Pakai itu
untuk membatasi `/admin` hanya untuk admin.

**Level 2 — API.** Bungkus `/admin` dengan
`<ProtectedRoute allowedRoles={["admin"]} />`.

**Level 3 — Sketsa.**
```jsx
<Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
  <Route path="/admin" element={<Admin />} />
</Route>
```

**Uji:**
1. Masuk sebagai **editor** → buka `/dashboard/orders` → ✅ boleh.
2. Masih sebagai editor → buka `/admin` → harusnya ✅ redirect ke `/unauthorized`.
3. Masuk sebagai **admin** → buka `/admin` → ✅ muncul.

---

## ✅ Ceklis selesai

- [ ] `ProtectedRoute` mengecek `isLoading`, `isAuthenticated`, dan `allowedRoles`.
- [ ] Belum login akses `/dashboard` → redirect `/login` (membawa `state.from`).
- [ ] `/admin` hanya untuk `admin`; editor → `/unauthorized`.
- [ ] `/login` tidak bisa dibuka user yang sudah login (PublicOnlyRoute).
- [ ] Tidak ada data rahasia yang benar-benar aman — ingat ini cuma proteksi UX.

## Solusi

```bash
git switch 03-auth-routing   # proteksi route sudah jalan + auth sungguhan di sini
```
