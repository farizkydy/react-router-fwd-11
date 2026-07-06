import { Outlet } from "react-router-dom";
import { useAuth } from "../context/MockAuthContext";
import { useLocation } from "react-router-dom";
import { Navigate } from "react-router-dom";

// TODO (branch 02): implementasikan ProtectedRoute.
//
// ProtectedRoute adalah "gerbang" yang mengecek status auth sebelum
// merender child route-nya. Pola yang harus dibangun:
//
//   const { user, isAuthenticated, isLoading } = useAuth();
//   const location = useLocation();
//
//   if (isLoading)                       return <FullPageSpinner />;   // atau <p>Memuat…</p>
//   if (!isAuthenticated)                return <Navigate to="/login" state={{ from: location }} replace />;
//   if (allowedRoles && !allowedRoles.includes(user.role))
//                                        return <Navigate to="/unauthorized" replace />;
//   return <Outlet />;
//
// Catatan:
//  - state={{ from: location }} menyimpan halaman asal supaya setelah login
//    user bisa dikembalikan ke sana (alur itu diselesaikan di branch 03).
//  - allowedRoles opsional: kalau disertakan, cek role user.
//
// Lihat HINTS.md → bagian 1 & 2.
//
// Catatan: versi lengkap menerima props { allowedRoles }. Stub ini sengaja
// masih kosong (lewat semua) sampai kamu implementasi cek di atas.
function ProtectedRoute({ allowedRoles}) {
    const { user, isAuthenticated, isLoading } = useAuth();
    const location = useLocation();

    if (isLoading)                       return <p>Memuat…</p>   // atau <p>Memuat…</p>
    if (!isAuthenticated)                return <Navigate to="/login" state={{ from: location }} replace />;
    if (allowedRoles && !allowedRoles.includes(user.role))
                                        return <Navigate to="/unauthorized" replace />;
    return <Outlet />;
}

export default ProtectedRoute;
