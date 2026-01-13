// src/pages/AdminLogin.js
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function AdminLogin() {
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    navigate("/admin-panel"); // admin dashboard
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Admin Login</h2>
        <p className="auth-subtitle">Admin access only.</p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Admin Username</label>
            <input type="text" required placeholder="admin123" />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" required />
          </div>

          <button className="btn btn-primary auth-btn">Login</button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
