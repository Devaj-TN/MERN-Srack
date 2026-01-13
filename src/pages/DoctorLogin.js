// src/pages/DoctorLogin.js
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function DoctorLogin() {
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    navigate("/doctor-panel"); // doctor dashboard
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Doctor Login</h2>
        <p className="auth-subtitle">Login to manage appointments.</p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Doctor ID</label>
            <input type="text" required placeholder="Enter your doctor ID" />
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

export default DoctorLogin;
