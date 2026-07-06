import { useLocation } from "react-router-dom";
import DevRoleSwitcher from "../components/DevRoleSwitcher";

// Branch 02: "login" memakai DevRoleSwitcher (mock).
// TODO branch 03: ganti jadi form login sungguhan (email/password) +
//   redirect kembali ke halaman asal memakai location.state.from.
function Login() {
  const location = useLocation();
  const from = location.state?.from?.pathname;

  return (
    <div className="page">
      <h1>Masuk</h1>
      <p>Pilih role untuk masuk (mock — branch 02):</p>
      <DevRoleSwitcher />
      {from && (
        <p className="status">
          Setelah masuk, kamu akan kembali ke <code>{from}</code>. (Alur
          pengembalian otomatis diselesaikan di branch 03.)
        </p>
      )}
    </div>
  );
}

export default Login;
