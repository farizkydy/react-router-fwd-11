import { useLocation } from "react-router-dom";
import DevRoleSwitcher from "../components/DevRoleSwitcher";

// TODO branch 03: ganti halaman ini menjadi form login sungguhan:
//   - input email + password
//   - submit -> panggil login({ email, password }) dari useAuth()
//   - setelah berhasil, redirect kembali ke halaman asal:
//       const from = location.state?.from?.pathname || "/dashboard";
//       navigate(from, { replace: true });
//   Setelah form jadi, DevRoleSwitcher boleh dihapus.
//
// Sementara ini masih memakai DevRoleSwitcher (mock) supaya app tetap jalan.
function Login() {
  const location = useLocation();
  const from = location.state?.from?.pathname;

  return (
    <div className="page">
      <h1>Masuk</h1>
      <p>
        Sementara pakai <strong>DevRoleSwitcher</strong> (mock). Form login
        sungguhan adalah tugas branch 03 — lihat <code>HINTS.md</code>.
      </p>
      <DevRoleSwitcher />
      {from && (
        <p className="status">
          Kamu akan kembali ke <code>{from}</code> setelah login. (Alur
          pengembalian otomatis diselesaikan di tugas branch 03.)
        </p>
      )}
    </div>
  );
}

export default Login;
