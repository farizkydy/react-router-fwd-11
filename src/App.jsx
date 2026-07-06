import "./App.css";

// Branch `main`: fondasi saja (mock API, halaman, styling) — TANPA routing.
// Routing baru dipasang di branch `01-basic-routing`.
function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <strong>🧭 Shop/Admin — React Routing Practice</strong>
      </header>
      <main className="app-placeholder">
        <h1>Routing belum dipasang</h1>
        <p>
          Ini branch <code>main</code> — fondasi aplikasi tanpa routing.
          Mulai berlatih dari branch <code>01-basic-routing</code>; setiap
          branch berisi <code>HINTS.md</code> dengan petunjuk bertingkat.
        </p>
        <pre className="app-cmd">
          <code>{`git switch 01-basic-routing
# lalu buka HINTS.md`}</code>
        </pre>
      </main>
    </div>
  );
}

export default App;
