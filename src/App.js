import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import DoctorPanel from "./pages/DoctorPanel";
import AdminPanel from "./pages/AdminPanel";

import DoctorList from "./pages/DoctorList";
import BookAppointment from "./pages/BookAppointment";

import Payment from "./pages/Payment";
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentFailure from "./pages/PaymentFailure";

import VideoCall from "./pages/VideoCall";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/doctor-panel" element={<DoctorPanel />} />
        <Route path="/admin-panel" element={<AdminPanel />} />

        <Route path="/doctors" element={<DoctorList />} />
        <Route path="/book/:id" element={<BookAppointment />} />

        <Route path="/payment" element={<Payment />} />
        <Route path="/payment/success" element={<PaymentSuccess />} />
        <Route path="/payment/failure" element={<PaymentFailure />} />

        <Route path="/video/:appointmentId" element={<VideoCall />} />
      </Routes>
    </Router>
  );
}

export default App;
