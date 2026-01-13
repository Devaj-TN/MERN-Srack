import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function PaymentSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    const pending = JSON.parse(
      localStorage.getItem("pendingAppointment")
    );

    if (!pending) {
      navigate("/dashboard");
      return;
    }

    const existing =
      JSON.parse(localStorage.getItem("appointments")) || [];

    const confirmed = {
      ...pending,
      status: "Upcoming",
    };

    localStorage.setItem(
      "appointments",
      JSON.stringify([...existing, confirmed])
    );

    localStorage.removeItem("pendingAppointment");

    // 🔴 IMPORTANT: delay to ensure storage write
    setTimeout(() => {
      navigate("/dashboard");
    }, 300);
  }, [navigate]);

  return (
    <div style={{ padding: 30 }}>
      <h2>Payment Successful</h2>
      <p>Your appointment has been confirmed.</p>
    </div>
  );
}

export default PaymentSuccess;
