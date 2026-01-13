import "./AdminPanel.css";
import { useState, useEffect } from "react";
import "./AdminPanel.css";

function AdminPanel() {
  const [doctors, setDoctors] = useState([]);

  // form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [clinic, setClinic] = useState("");
  const [experience, setExperience] = useState("");
  const [fee, setFee] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("doctors")) || [];
    setDoctors(saved);
  }, []);

  const resetForm = () => {
    setName("");
    setEmail("");
    setPassword("");
    setSpecialization("");
    setClinic("");
    setExperience("");
    setFee("");
    setEditingIndex(null);
  };

  const saveDoctor = () => {
    if (!name || !email || !password || !specialization || !clinic || !fee) {
      alert("Please fill all required fields");
      return;
    }

    const newDoctor = {
      name,
      email,
      password,
      specialization,
      clinic,
      experience: Number(experience),
      fee: Number(fee),
      verified: false,
    };

    let updatedDoctors = [...doctors];

    if (editingIndex !== null) {
      updatedDoctors[editingIndex] = {
        ...updatedDoctors[editingIndex],
        ...newDoctor,
      };
    } else {
      updatedDoctors.push(newDoctor);
    }

    setDoctors(updatedDoctors);
    localStorage.setItem("doctors", JSON.stringify(updatedDoctors));
    resetForm();
  };

  const deleteDoctor = (index) => {
    if (!window.confirm("Delete this doctor?")) return;
    const updated = doctors.filter((_, i) => i !== index);
    setDoctors(updated);
    localStorage.setItem("doctors", JSON.stringify(updated));
  };

  const editDoctor = (doc, index) => {
    setName(doc.name);
    setEmail(doc.email);
    setPassword(doc.password);
    setSpecialization(doc.specialization);
    setClinic(doc.clinic);
    setExperience(doc.experience);
    setFee(doc.fee);
    setEditingIndex(index);
  };

  const toggleVerify = (index) => {
    const updated = [...doctors];
    updated[index].verified = !updated[index].verified;
    setDoctors(updated);
    localStorage.setItem("doctors", JSON.stringify(updated));
  };

  return (
    <div className="admin-panel">
      <h2>Admin Dashboard</h2>

      {/* ===== ADD / EDIT DOCTOR ===== */}
      <h3>{editingIndex !== null ? "Edit Doctor" : "Add Doctor"}</h3>

      <div className="admin-form">
        <input placeholder="Doctor Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="Email (Username)" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input placeholder="Initial Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <input placeholder="Specialization" value={specialization} onChange={(e) => setSpecialization(e.target.value)} />
        <input placeholder="Clinic / Hospital" value={clinic} onChange={(e) => setClinic(e.target.value)} />
        <input placeholder="Experience (years)" type="number" value={experience} onChange={(e) => setExperience(e.target.value)} />
        <input placeholder="Consultation Fee" type="number" value={fee} onChange={(e) => setFee(e.target.value)} />

        <button onClick={saveDoctor}>
          {editingIndex !== null ? "Update Doctor" : "Add Doctor"}
        </button>
      </div>

      {/* ===== DOCTOR LIST ===== */}
      <h3>Doctors</h3>

      {doctors.length === 0 && <p className="admin-empty">No doctors added yet</p>}

      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Specialization</th>
            <th>Clinic</th>
            <th>Fee</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map((doc, index) => (
            <tr key={index}>
              <td>{doc.name}</td>
              <td>{doc.email}</td>
              <td>{doc.specialization}</td>
              <td>{doc.clinic}</td>
              <td>₹{doc.fee}</td>
              <td>
                {doc.verified ? (
                  <span className="status-verified">Verified</span>
                ) : (
                  <span className="status-unverified">Unverified</span>
                )}
              </td>
              <td className="admin-actions">
                <button className="btn-edit" onClick={() => editDoctor(doc, index)}>Edit</button>
                <button className={doc.verified ? "btn-unverify" : "btn-verify"} onClick={() => toggleVerify(index)}>
                  {doc.verified ? "Unverify" : "Verify"}
                </button>
                <button className="btn-delete" onClick={() => deleteDoctor(index)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminPanel;
