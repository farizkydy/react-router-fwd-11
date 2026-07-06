import "./App.css";

// TODO (branch 01): ganti seluruh isi App() menjadi konfigurasi <Routes>.
//   Kerangka target (lihat HINTS.md untuk petunjuk bertingkat):
//
//   <Routes>
//     <Route path="/" element={<Home />} />
//     <Route path="/about" element={<About />} />
//     <Route path="/products" element={<Products />} />
//     <Route path="/products/:productId" element={<ProductDetail />} />
//     <Route path="/dashboard" element={<DashboardLayout />}>
//       <Route index element={<DashboardHome />} />
//       <Route path="orders" element={<Orders />} />
//       <Route path="orders/:orderId" element={<OrderDetail />} />
//     </Route>
//     <Route path="*" element={<NotFound />} />
//   </Routes>
//
//   Jangan lupa: pasang <BrowserRouter> di main.jsx dan buat <Navbar /> (Link/NavLink).
function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <strong>🧭 Shop/Admin — Branch 01: Basic Routing</strong>
      </header>
      <main className="app-placeholder">
        <h1>Waktunya memasang routing! 🧭</h1>
        <p>
          Buka <code>HINTS.md</code> lalu kerjakan semua <code>// TODO</code>{" "}
          (branch 01). Tujuannya: halaman bisa dipindah lewat URL tanpa reload
          penuh (SPA).
        </p>
        <p className="status">
          Mulai dari: bungkus aplikasi dengan <code>&lt;BrowserRouter&gt;</code>{" "}
          di <code>main.jsx</code>, lalu definisikan <code>&lt;Routes&gt;</code>{" "}
          di <code>App.jsx</code>.
        </p>
      </main>
    </div>
  );
}

export default App;
