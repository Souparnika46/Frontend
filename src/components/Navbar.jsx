import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
  };

  // ആക്ടീവ് ലിങ്കിന് 'active-link' എന്ന ക്ലാസ് നൽകുന്നു
  const navLinkClass = ({ isActive }) => (isActive ? "nav-link active-link" : "nav-link");

  return (
    <nav className="navbar">
      <div className="logo">
        <h2>MyApp</h2>
      </div>

      <ul className="nav-links">
        <li>
          <NavLink to="/" className={navLinkClass}>Home</NavLink>
        </li>
        
        {!token ? (
          <>
            <li><NavLink to="/login" className={navLinkClass}>Login</NavLink></li>
            <li><NavLink to="/signup" className={navLinkClass}>Signup</NavLink></li>
          </>
        ) : (
          <>
            <li><NavLink to="/dashboard" className={navLinkClass}>Dashboard</NavLink></li>
            <li>
              <NavLink to="/login" onClick={logout} className="nav-link">Logout</NavLink>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;