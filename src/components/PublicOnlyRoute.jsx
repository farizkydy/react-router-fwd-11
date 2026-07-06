import { Outlet } from "react-router-dom";
import { useAuth } from "../context/MockAuthContext";
import { Navigate } from "react-router-dom";

// TODO (branch 02): implementasikan PublicOnlyRoute.
//
// Kebalikan ProtectedRoute: untuk halaman yang hanya boleh diakses user
// yang BELUM login (mis. /login). Pola:
//
//   const { isAuthenticated, isLoading } = useAuth();
//   if (isLoading)          return <FullPageSpinner />;
//   if (isAuthenticated)    return <Navigate to="/dashboard" replace />;
//   return <Outlet />;
//
// Lihat HINTS.md → bagian 3.
function PublicOnlyRoute() {
    const { isAuthenticated, isLoading } = useAuth();
  if (isLoading)          return <p>Memuat…</p>;
  if (isAuthenticated)    return <Navigate to="/dashboard" replace />;
  return <Outlet />;
}

export default PublicOnlyRoute;
