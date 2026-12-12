
import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import "../styles/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const links = [
    ["Home", "/"],
    ["About", "/about"],
    ["Services", "/services"],
    ["Projects", "/projects"],
    ["Contact", "/contact"],
    ["Feedback", "/feedback"],
  ];

  return (
    <header className="navbar">
      <Link to="/" className="nav-logo" onClick={closeMenu}>
        <span className="logo-icon">RK</span>
        <span>
          <strong>RK FABRICATION</strong>
          <small>BUILDING YOUR TRUST</small>
        </span>
      </Link>

      <button
        className="menu-toggle"
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <nav className={menuOpen ? "nav-links active" : "nav-links"}>
        {links.map(([label, path]) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            onClick={closeMenu}
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <Link to="/contact" className="nav-button" onClick={closeMenu}>
        Get Quote
      </Link>
    </header>
  );
}

export default Navbar;
