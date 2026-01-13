import { useNavigate } from "react-router-dom";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const email = e.target.email.value.trim();
    const password = e.target.password.value.trim();

    // Save email for navbar display
    localStorage.setItem("email", email);

    let role = "patient";

    // ADMIN LOGIN (only admin@...)
    if (email.startsWith("admin@")) {
      role = "admin";
    } else {
      // DOCTOR LOGIN (created by admin)
      const doctors = JSON.parse(localStorage.getItem("doctors")) || [];
      const doctor = doctors.find(
        (d) => d.email === email && d.password === password
      );
      if (doctor) {
        role = "doctor";
      }
    }

    // Save role
    localStorage.setItem("role", role);

    // ✅ REDIRECT LOGIC (IMPORTANT PART)
    const redirectPath = localStorage.getItem("redirectAfterLogin");

    if (redirectPath) {
      localStorage.removeItem("redirectAfterLogin");
      navigate(redirectPath);
    } else {
      // Default redirects
      if (role === "admin") navigate("/admin-panel");
      else if (role === "doctor") navigate("/doctor-panel");
      else navigate("/dashboard");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" required />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" required />
          </div>

          <button className="btn btn-primary">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
