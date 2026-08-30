import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark shadow-sm">
      <div className="container">
        {/* Logo */}
        <NavLink to="/" className="navbar-brand fw-bold">
          <i className="bi bi-shield-check me-2"></i>
          Warranty Tracker
        </NavLink>

        {/* Mobile Toggle Button */}
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar" aria-controls="mainNavbar"
          aria-expanded="false" aria-label="Toggle navigation" >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="mainNavbar" >
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-3">

            {/* Dashboard */}
            <li className="nav-item">
              <NavLink to="/" end className={({ isActive }) =>
                  `nav-link ${
                    isActive ? "active fw-semibold" : ""
                  }`
                }
              >
                <i className="bi bi-speedometer2 me-1"></i>
                Dashboard
              </NavLink>
            </li>

            {/* Products */}
            <li className="nav-item">
              <NavLink to="/products" className={({ isActive }) =>
                  `nav-link ${
                    isActive ? "active fw-semibold" : ""
                  }`
                }
              >

                <i className="bi bi-box-seam me-1"></i>
                Products
              </NavLink>
            </li>

            {/* Reports */}
            <li className="nav-item">
              <NavLink to="/reports" className={({ isActive }) =>
                  `nav-link ${
                    isActive ? "active fw-semibold" : ""
                  }`
                }
              >
                <i className="bi bi-bar-chart me-1"></i>
                Reports
              </NavLink>
            </li>

            {/* About */}
            <li className="nav-item">
              <NavLink to="/about" className={({ isActive }) =>
                  `nav-link ${
                    isActive ? "active fw-semibold" : ""
                  }`
                }
              >

                <i className="bi bi-info-circle me-1"></i>
                About
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;