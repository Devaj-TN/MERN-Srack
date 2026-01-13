import { Link } from "react-router-dom";
import "./Auth.css";

function Register() {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Account</h2>
        <p className="auth-subtitle">
          Book appointments faster and track your health.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Register will work after backend is connected 🙂");
          }}
        >
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="John Doe" required />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="you@example.com" required />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="Create a strong password" required />
          </div>

          <button type="submit" className="btn btn-primary auth-btn">
            Sign Up
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
