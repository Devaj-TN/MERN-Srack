// src/pages/PatientLogin.js
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

function PatientLogin() {
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    navigate("/dashboard"); // patient dashboard
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Patient Login</h2>
        <p className="auth-subtitle">Login to book doctor appointments.</p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" required placeholder="patient@example.com" />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" required />
          </div>

          <button className="btn btn-primary auth-btn">Login</button>
        </form>

        <p className="auth-footer">
          New user? <Link to="/register">Create Account</Link>
        </p>
      </div>
    </div>
  );
}

export default PatientLogin;
