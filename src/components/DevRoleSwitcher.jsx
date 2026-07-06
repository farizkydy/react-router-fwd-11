import { useAuth } from "../context/MockAuthContext";

// Panel dev untuk berganti role tanpa login sungguhan (mock branch 02).
// Branch 03 akan menggantinya dengan form login + token.
function DevRoleSwitcher() {
  const { user, isAuthenticated, loginAs, logout } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="dev-switcher">
        <span className="dev-switcher__label">DEV · masuk sebagai:</span>
        <button className="button button--small" onClick={() => loginAs("user")}>
          User
        </button>
        <button className="button button--small" onClick={() => loginAs("editor")}>
          Editor
        </button>
        <button className="button button--small" onClick={() => loginAs("admin")}>
          Admin
        </button>
      </div>
    );
  }

  return (
    <div className="dev-switcher">
      <span className="dev-switcher__label">
        {user.name} · <strong>{user.role}</strong>
      </span>
      <button className="button button--small" onClick={logout}>
        Keluar
      </button>
    </div>
  );
}

export default DevRoleSwitcher;
