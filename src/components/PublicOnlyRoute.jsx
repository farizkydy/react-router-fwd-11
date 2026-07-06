import { Outlet } from "react-router-dom";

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
  return <Outlet />; // TODO
}

export default PublicOnlyRoute;
