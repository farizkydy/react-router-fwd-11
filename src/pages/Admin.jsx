function Admin() {
  return (
    <div className="page">
      <h1>Admin Panel 🔐</h1>
      <p>
        Halaman ini seharusnya hanya bisa dibuka oleh role <code>admin</code>.
      </p>
      <p>
        Kalau seorang <code>editor</code> bisa membuka halaman ini, berarti
        proteksi rolenya belum benar — periksa kembali <code>ProtectedRoute</code>.
      </p>
    </div>
  );
}

export default Admin;
