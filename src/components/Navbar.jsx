import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    isActive ? "active" : "";

  return (
    <header>
      <nav className="navbar">
        <div className="container">
          <div className="logo">
            <Link to="/">NOAK RESTAURANT</Link>
          </div>

          <ul className="nav-links">
            <li>
              <NavLink
                to="/"
                end
                className={linkClass}
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/about"
                className={linkClass}
              >
                About
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/menu"
                className={linkClass}
              >
                Menu
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/contact"
                className={linkClass}
              >
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}