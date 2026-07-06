# HINTS — 03 Handle Authentication Routing

> Proteksi route (ProtectedRoute/PublicOnlyRoute) sudah jalan di branch ini
> memakai **mock** auth. Sekarang ganti mock itu dengan **autentikasi sungguhan**:
> token, persist session, login form, dan interceptor 401.
> Kerjakan `// TODO` **(branch 03)**. **Solusi ada di branch `04-caching`.**

## Tujuan

Mengelola alur autentikasi: login → simpan token → restore session saat refresh →
logout bersih → arahkan ulang saat token kedaluwarsa (401).

Konsep kunci: **AuthContext sebagai single source of truth** — semua komponen
mengambil status login dari satu tempat (`useAuth`), tanpa prop-drilling.

File utama: `src/context/MockAuthContext.jsx` (akan kamu ubah jadi AuthProvider
sungguhan), `src/pages/Login.jsx`, `src/api/axiosInstance.js`.

> Setelah AuthProvider sungguhan jalan, **hapus `loginAs` & `DevRoleSwitcher`**.

Akun demo (mock): `admin@shop.test/admin123`, `editor@shop.test/editor123`, `user@shop.test/user123`.

---

## 1. `restoreSession` + `isLoading` (MockAuthContext.jsx)

**Level 1 — Konsep.** Saat halaman di-refresh, state React hilang. Agar user
tidak "ke-logout" begitu refresh, cek apakah ada token tersimpan lalu muat ulang
profil user. Lakukan ini sekali saat aplikasi pertama jalan.

**Level 2 — API.** Tambah `useEffect` di provider. Baca token dari
`localStorage.getItem("accessToken")`. Kalau ada, panggil `fetchProfileApi(token)`;
kalau gagal, hapus token. Gunakan `isLoading` agar ProtectedRoute tidak salah
redirect saat pengecekan belum selesai.

**Level 3 — Sketsa.**
```jsx
const [user, setUser] = useState(null);
const [isLoading, setIsLoading] = useState(true);

useEffect(() => {
  let active = true;
  async function restoreSession() {
    const token = localStorage.getItem("accessToken");
    if (!token) return setIsLoading(false);
    try {
      setUser(await fetchProfileApi(token));
    } catch {
      localStorage.removeItem("accessToken");
    } finally {
      if (active) setIsLoading(false);
    }
  }
  restoreSession();
  return () => { active = false; };
}, []);
```
Ingat `import { useEffect } from "react"` dan `fetchProfileApi` dari mockApi.

---

## 2. `login` + simpan token (ganti `loginAs`)

**Level 1 — Konsep.** Login mengirim kredensial, menerima token + user, lalu
menyimpan token agar session bertala di refresh.

**Level 2 — API.** Ganti `loginAs` mock dengan `async login({ email, password })`.
Pakai `loginApi` dari mockApi, simpan token via `localStorage.setItem`.

**Level 3 — Sketsa.**
```jsx
async function login({ email, password }) {
  const { token, user } = await loginApi({ email, password });
  localStorage.setItem("accessToken", token);
  setUser(user);
}
```
(Pakai axios? Ganti `loginApi(...)` dengan `api.post("/auth/login", { email, password })`
lalu ambil `res.data`. Lihat `src/api/axiosInstance.js`.)

---

## 3. Login form + redirect ke halaman asal (Login.jsx)

**Level 1 — Konsep.** Setelah login berhasil, user harus kembali ke halaman yang
tadinya ingin ia buka (disimpan di `location.state.from` oleh ProtectedRoute).

**Level 2 — API.** Form `email` + `password` → `await login(...)` →
`navigate(from, { replace: true })` di mana `from = location.state?.from?.pathname || "/dashboard"`.

**Level 3 — Sketsa.**
```jsx
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/MockAuthContext";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await login(form);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="page" onSubmit={handleSubmit}>
      <h1>Masuk</h1>
      <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
        placeholder="email" type="email" />
      <input value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
        placeholder="password" type="password" />
      <button className="button button--primary" type="submit">Masuk</button>
      {error && <p className="status error">{error}</p>}
    </form>
  );
}
```

---

## 4. `logout` bersih + (nanti) bersihkan cache

**Level 1 — Konsep.** Logout harus menghapus token agar user berikutnya di
perangkat yang sama tidak "kebawa" sesi lama.

**Level 2 — API.** `localStorage.removeItem("accessToken")` lalu `setUser(null)`.
(Cabang 04 menambah `queryClient.clear()` untuk cache data.)

---

## 5. Axios interceptor 401 — `src/api/axiosInstance.js`

**Level 1 — Konsep.** Token bisa kedaluwarsa saat user masih aktif. Daripada
menunggu user klik sesuatu yang error, tangani 401 secara global: bersihkan token
+ arahkan ke /login.

**Level 2 — API.** `api.interceptors.response.use(onFulfilled, onRejected)`. Di
`onRejected`, kalau `error.response?.status === 401`, hapus token dan
`window.location.href = "/login"`.

**Level 3 — Sketsa.** (lihat juga komentar TODO di axiosInstance.js)
```js
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("accessToken");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);
```
Supaya interceptor ini berfungsi, AuthContext harus memakai instance `api` ini
(mis. `api.get("/auth/me")` saat restoreSession).

---

## 🧪 Latihan slide 38 — Auto-redirect saat token expired

**Tugas:**
1. Token expired (401) → redirect otomatis ke `/login`.
2. Setelah login berhasil → kembali ke **halaman terakhir** yang dimaksud.

**Cara menguji (mock):** setelah login, pakai DevTools → Application → Local
Storage → hapus/ubah `accessToken`, lalu pindah-pindah route atau muat ulang.
Panggilan `/auth/me` berikutnya harus 401 → kamu otomatis diarahkan ke `/login`,
dan `from` menyimpan halaman terakhir.

---

## ✅ Ceklis selesai

- [ ] Refresh halaman tidak me-logout user (restoreSession via token).
- [ ] `isLoading` mencegah flicker redirect ke /login.
- [ ] Login form memakai email/password demo; berhasil → kembali ke `from`.
- [ ] Logout menghapus token.
- [ ] Interceptor 401 → bersihkan token → redirect `/login`.
- [ ] `DevRoleSwitcher` & `loginAs` sudah dihapus.

## Solusi

```bash
git switch 04-caching   # auth sungguhan sudah jalan di sini
```
