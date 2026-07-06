/* eslint-disable react-refresh/only-export-components --
   Context + hook sengaja satu file (sesuai pola AuthContext di materi). */
import { createContext, useContext, useState } from "react";

// ⚠️ Autentikasi masih MOCK di branch ini (loginAs + DevRoleSwitcher).
//
// TODO branch 03: ubah menjadi AuthProvider sungguhan. Lihat HINTS.md.
//   1. isLoading jadi state async: const [isLoading, setIsLoading] = useState(true)
//   2. Tambah restoreSession di useEffect (jalan sekali saat mount):
//        - baca token: localStorage.getItem("accessToken")
//        - kalau ada token -> fetchProfileApi(token) berhasil: setUser(...)
//          gagal: localStorage.removeItem("accessToken")
//        - akhirnya setIsLoading(false)
//        (Versi axios: pakai src/api/axiosInstance.js -> api.get("/auth/me"))
//   3. Ganti loginAs mock -> async login({ email, password }):
//        const { token, user } = await loginApi({ email, password });
//        localStorage.setItem("accessToken", token);
//        setUser(user);
//   4. logout juga hapus token: localStorage.removeItem("accessToken")
//
// PENTING: bidang { user, isAuthenticated, isLoading, logout } dipakai
// ProtectedRoute. Jaga supaya tetap ada agar proteksi tetap jalan.

const ROLES = {
  admin: { id: "u-1", name: "Andi Admin", email: "admin@shop.test", role: "admin" },
  editor: { id: "u-2", name: "Eka Editor", email: "editor@shop.test", role: "editor" },
  user: { id: "u-3", name: "Umar User", email: "user@shop.test", role: "user" },
};

const AuthContext = createContext(null);

export function MockAuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // TODO branch 03: ganti jadi async + restoreSession (lihat atas).
  const [isLoading] = useState(false);

  // MOCK — hapus setelah login sungguhan jadi:
  const loginAs = (role) => setUser(ROLES[role] ?? null);

  // TODO branch 03: ganti jadi async function login({ email, password }) { ... }
  function logout() {
    // TODO branch 03: localStorage.removeItem("accessToken");
    setUser(null);
  }

  const value = { user, isAuthenticated: !!user, isLoading, loginAs, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth harus dipakai di dalam <MockAuthProvider>.");
  }
  return ctx;
}
