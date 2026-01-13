import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  const email = localStorage.getItem("email");
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("role");
    localStorage.removeItem("email");
    navigate("/login");
  };

  return (
    <nav className="nav">
      <div className="nav-logo">
        <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
          Medi<span>Connect</span>
        </Link>
      </div>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>

        {/* ✅ ONLY PATIENT CAN SEE DOCTOR LIST */}
        {role === "patient" && (
          <li>
            <Link to="/doctors">Doctors</Link>
          </li>
        )}

        {role === "patient" && (
          <li>
            <Link to="/dashboard">Dashboard</Link>
          </li>
        )}

        {role === "doctor" && (
          <li>
            <Link to="/doctor-panel">Doctor Panel</Link>
          </li>
        )}

        {role === "admin" && (
          <li>
            <Link to="/admin-panel">Admin Panel</Link>
          </li>
        )}
      </ul>

      <div className="nav-auth">
        {!role && (
          <>
            <Link to="/login" className="btn btn-outline">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary">
              Sign Up
            </Link>
          </>
        )}

        {role && (
          <div className="dropdown">
            <button
              className="btn btn-outline"
              onClick={() => setOpen(!open)}
            >
              Settings ▾
            </button>

            {open && (
              <div className="dropdown-menu">
                <div className="dropdown-item email">{email}</div>

                <button
                  onClick={handleLogout}
                  className="dropdown-item logout"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
