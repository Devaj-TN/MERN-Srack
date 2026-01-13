// src/pages/BookAppointment.js
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import "./BookAppointment.css";

function BookAppointment() {
  const { state } = useLocation();
  const { id } = useParams();
  const navigate = useNavigate();

  const doctor = state?.doctor || {
    name: "Selected Doctor",
    specialization: "",
    fee: 500,
    email: "demo@hospital.com",
  };

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [mode, setMode] = useState("online");

  const totalFee = doctor.fee + 50;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!date || !time) {
      alert("Please select date and time");
      return;
    }

    const patientEmail = localStorage.getItem("email");

    // ✅ SAVE AS PENDING APPOINTMENT
    const pendingAppointment = {
      id: Date.now(),
      patientEmail,
      doctorEmail: doctor.email || doctor.name,
      doctorName: doctor.name,
      specialization: doctor.specialization,
      date,
      time,
      mode,
      amount: totalFee,
      status: "Pending Payment",
    };

    localStorage.setItem(
      "pendingAppointment",
      JSON.stringify(pendingAppointment)
    );

    // Go to payment
    navigate("/payment");
  };

  return (
    <div className="book-page">
      <div className="book-card">
        <h2>Book Appointment</h2>
        <p className="book-sub">
          {doctor.name} • {doctor.specialization || "Doctor"}
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Time</label>
            <input
              type="time"
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Consultation Mode</label>
            <select value={mode} onChange={(e) => setMode(e.target.value)}>
              <option value="online">Online Video</option>
              <option value="clinic">In Clinic</option>
            </select>
          </div>

          <div className="book-summary">
            <div className="book-row">
              <span>Doctor Fee</span>
              <span>₹{doctor.fee}</span>
            </div>
            <div className="book-row">
              <span>Platform / Tax</span>
              <span>₹50</span>
            </div>
            <div className="book-row book-total">
              <span>Total</span>
              <span>₹{totalFee}</span>
            </div>
          </div>

          <button type="submit" className="btn btn-primary book-btn">
            Proceed to Payment
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookAppointment;
