// Layout bersama untuk semua route di bawah /dashboard.
//
// TODO (branch 01):
//   1. Impor <Outlet /> dari react-router-dom.
//   2. Render <Outlet /> di dalam <main> — di situlah child route tampil.
//   3. Ganti placeholder sidebar memakai <NavLink to="/dashboard"> dan
//      <NavLink to="/dashboard/orders"> (manfaatkan isActive untuk styling).
function DashboardLayout() {
  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <h2>Dashboard</h2>
        <p className="status">Navigasi sidebar akan dibuat di branch 01.</p>
      </aside>
      <main className="dashboard-main">
        {/* TODO (branch 01): <Outlet /> */}
        <p className="status">Konten child route akan tampil di sini.</p>
      </main>
    </div>
  );
}

export default DashboardLayout;
