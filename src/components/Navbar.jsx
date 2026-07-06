import { Link, NavLink } from "react-router-dom";
import DevRoleSwitcher from "./DevRoleSwitcher";

function Navbar() {
  const linkClass = ({ isActive }) =>
    isActive ? "navbar__link active" : "navbar__link";

  return (
    <header className="navbar">
      <Link to="/" className="navbar__brand">
        🧭 Shop/Admin
      </Link>
      <nav className="navbar__links">
        <NavLink to="/" end className={linkClass}>
          Home
        </NavLink>
        <NavLink to="/products" className={linkClass}>
          Produk
        </NavLink>
        <NavLink to="/dashboard" className={linkClass}>
          Dashboard
        </NavLink>
        <NavLink to="/about" className={linkClass}>
          Tentang
        </NavLink>
      </nav>
      <DevRoleSwitcher />
    </header>
  );
}

export default Navbar;
