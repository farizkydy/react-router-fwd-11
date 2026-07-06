/* eslint-disable react-refresh/only-export-components --
   Context + hook sengaja satu file (sesuai pola AuthContext di materi). */
import { createContext, useContext, useState } from "react";

// ⚠️ Mock autentikasi untuk branch 02.
// TODO branch 03: ganti seluruh file ini dengan AuthProvider sungguhan
// (login/logout memakai API + token + persist session ke localStorage).
//
// Untuk berlatih ProtectedRoute tanpa backend, gunakan tombol di
// <DevRoleSwitcher /> untuk berganti role (tamu / user / editor / admin).

const ROLES = {
  admin: { id: "u-1", name: "Andi Admin", email: "admin@shop.test", role: "admin" },
  editor: { id: "u-2", name: "Eka Editor", email: "editor@shop.test", role: "editor" },
  user: { id: "u-3", name: "Umar User", email: "user@shop.test", role: "user" },
};

const AuthContext = createContext(null);

export function MockAuthProvider({ children }) {
  // null = belum login (tamu)
  const [user, setUser] = useState(null);

  const loginAs = (role) => setUser(ROLES[role] ?? null);
  const logout = () => setUser(null);

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading: false, // mock: pengecekan seketika. Branch 03 akan jadi async.
    loginAs, // dev-only; branch 03 menggantinya dengan login(credentials)
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth harus dipakai di dalam <MockAuthProvider>.");
  }
  return ctx;
}
