import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import DashboardLayout from "./pages/DashboardLayout";
import DashboardHome from "./pages/DashboardHome";
import Orders from "./pages/Orders";
import OrderDetail from "./pages/OrderDetail";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import Unauthorized from "./pages/Unauthorized";
import NotFound from "./pages/NotFound";
import "./App.css";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicOnlyRoute from "./components/PublicOnlyRoute";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        {/* --- Route publik --- */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:productId" element={<ProductDetail />} />

        {/*
          TODO (branch 02): bungkus seluruh blok /dashboard dengan ProtectedRoute
          supaya hanya bisa diakses setelah login:

            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<DashboardLayout />}>
                ...
              </Route>
            </Route>
        */}
        {/*
          /dashboard butuh login DAN dilarang untuk role 'editor'.
          allowedRoles mendaftar role yang BOLEH masuk; karena kita ingin
          memblok 'editor' saja, kita cantumkan semua role lainnya.
        */}
        <Route element={
          <ProtectedRoute allowedRoles={["admin", "user"]} />
        }>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardHome />} />
            <Route path="orders" element={<Orders />} />
            <Route path="orders/:orderId" element={<OrderDetail />} />
          </Route>
        </Route>

        {/*
          TODO (branch 02) — Latihan "Role Editor": /admin hanya boleh diakses admin.
          Bungkus route /admin di bawah dengan ProtectedRoute + allowedRoles:

            <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
              <Route path="/admin" element={<Admin />} />
            </Route>

          Pastikan editor BISA membuka /dashboard/orders tetapi TIDAK /admin
          (→ diarahkan ke /unauthorized). Saat ini /admin belum terlindungi.
        */}
        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
              <Route path="/admin" element={<Admin />} />
            </Route>

        {/*
          TODO (branch 02): bungkus /login dengan <PublicOnlyRoute /> agar user
          yang sudah login tidak bisa membuka halaman login.
        */}
        <Route element={<PublicOnlyRoute />}>
          <Route path="/login" element={<Login />} />
        </Route>
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* --- 404 --- */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
