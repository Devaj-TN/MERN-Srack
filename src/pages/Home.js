import { useNavigate, Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const handleProtectedNav = (path) => {
    if (!role) {
      // save intended page
      localStorage.setItem("redirectAfterLogin", path);
      navigate("/login");
    } else {
      navigate(path);
    }
  };

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-left">
          <h1>
            Book Trusted <span>Doctors</span> Online
          </h1>
          <p>
            Search specialists, view ratings and schedule appointments in a few clicks.
            Online or in-clinic – your health, your choice.
          </p>

          {/* BUTTONS */}
          {role !== "admin" && role !== "doctor" && (
            <div className="hero-actions">
              <button
                className="btn btn-primary"
                onClick={() => handleProtectedNav("/doctors")}
              >
                Find Doctors
              </button>

              <button
                className="btn btn-primary"
                onClick={() => handleProtectedNav("/dashboard")}
              >
                Manage Appointments
              </button>
            </div>
          )}

          <div className="hero-stats">
            <div>
              <h3>1000+</h3>
              <p>Patients served</p>
            </div>
            <div>
              <h3>200+</h3>
              <p>Verified doctors</p>
            </div>
            <div>
              <h3>24/7</h3>
              <p>Online support</p>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-card">
            <h3>Quick Appointment</h3>
            <p>Choose a specialization and get a slot instantly.</p>
            <ul>
              <li>✔ General Physician</li>
              <li>✔ Cardiologist</li>
              <li>✔ Dermatologist</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
