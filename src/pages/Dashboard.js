import "./Dashboard.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Dashboard() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const email = localStorage.getItem("email");

  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("appointments")) || [];

    // show only logged-in user's appointments
    const userAppointments = stored.filter(
      (a) => a.patientEmail === email
    );

    setAppointments(userAppointments);
  }, [email]);

  return (
    <div className="dash-page">
      <h2>Your Appointments</h2>
      <p className="dash-sub">Your booked consultations are listed below.</p>

      {appointments.length === 0 && (
        <p>No appointments booked yet.</p>
      )}

      <div className="dash-grid">
        {appointments.map((a) => (
          <div key={a.id} className="dash-card">
            <h3>{a.doctorName}</h3>
            <p className="dash-spec">{a.specialization}</p>

            <p className="dash-line">
              <span>Date:</span> {a.date} at {a.time}
            </p>

            <p className="dash-line">
              <span>Mode:</span>{" "}
              {a.mode === "online" ? "Online" : "Clinic"}
            </p>

            <p className={`dash-status ${a.status.toLowerCase()}`}>
              {a.status}
            </p>

            {/* ✔ ONLY for online consultation */}
            {a.mode === "online" && (
              <button
                className="btn btn-primary dash-join-btn"
                onClick={() =>
                  navigate(
                    `/video/${a.id}?doctor=${encodeURIComponent(
                      a.doctorName
                    )}`
                  )
                }
              >
                Join Video Consultation
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
