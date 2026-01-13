// src/components/DoctorCard.js
import "./DoctorCard.css";

function DoctorCard({ doctor, onBook }) {
  return (
    <div className="doc-card">
      <div className="doc-main">
        <h3>{doctor.name}</h3>
        <p className="doc-special">{doctor.specialization}</p>
        <p className="doc-clinic">{doctor.clinic}</p>

        <div className="doc-tags">
          <span>⭐ {doctor.rating}</span>
          <span>{doctor.experience} yrs exp</span>
        </div>
      </div>

      <div className="doc-side">
        <p className="doc-fee">₹{doctor.fee}</p>
        <p className="doc-fee-label">Consultation</p>
        <button className="btn btn-primary" onClick={() => onBook(doctor)}>
          Book
        </button>
      </div>
    </div>
  );
}

export default DoctorCard;
