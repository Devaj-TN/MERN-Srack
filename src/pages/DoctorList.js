// src/pages/DoctorList.js
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DoctorCard from "../components/DoctorCard";
import "./DoctorList.css";

function DoctorList() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  const [doctors, setDoctors] = useState([]);

  // 🔒 Allow only patients
  useEffect(() => {
    if (role !== "patient") {
      navigate("/");
    }
  }, [role, navigate]);

  // 📥 Load doctors
  useEffect(() => {
    const savedDoctors = JSON.parse(localStorage.getItem("doctors")) || [];

    // ✅ show only verified doctors
    const verifiedDoctors = savedDoctors.filter(
      (doc) => doc.verified === true
    );

    if (verifiedDoctors.length > 0) {
      // Map admin doctors to card format
      setDoctors(
        verifiedDoctors.map((doc, index) => ({
          id: index + 1,
          name: doc.name || doc.email,
          specialization: doc.specialization || "Doctor",
          clinic: "MediConnect Partner Clinic",
          rating: 4.7,
          experience: 5,
          fee: doc.fee || 500,
          email: doc.email,
        }))
      );
    } else {
      // 🧪 Demo fallback
      setDoctors([
        {
          id: 1,
          name: "Dr. Arjun Menon",
          specialization: "Cardiologist",
          clinic: "City Heart Care, Kochi",
          rating: 4.8,
          experience: 12,
          fee: 600,
          email: "demo1@hospital.com",
        },
        {
          id: 2,
          name: "Dr. Priya Nair",
          specialization: "Dermatologist",
          clinic: "SkinGlow Clinic, Bengaluru",
          rating: 4.6,
          experience: 8,
          fee: 500,
          email: "demo2@hospital.com",
        },
        {
          id: 3,
          name: "Dr. Rahul Verma",
          specialization: "General Physician",
          clinic: "GreenLife Hospital, Chennai",
          rating: 4.7,
          experience: 10,
          fee: 400,
          email: "demo3@hospital.com",
        },
      ]);
    }
  }, []);

  // 📌 Book handler
  const handleBook = (doctor) => {
    navigate(`/book/${doctor.id}`, { state: { doctor } });
  };

  return (
    <div className="doc-list-page">
      <h2>Available Doctors</h2>
      <p className="doc-list-sub">
        Choose a doctor and proceed to book your appointment.
      </p>

      <div className="doc-list">
        {doctors.map((doc) => (
          <DoctorCard key={doc.id} doctor={doc} onBook={handleBook} />
        ))}
      </div>
    </div>
  );
}

export default DoctorList;
