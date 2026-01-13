import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Payment.css";

function Payment() {
  const navigate = useNavigate();
  const [method, setMethod] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // later: call Razorpay / Stripe here
    setTimeout(() => {
      setIsProcessing(false);
      navigate("/payment/success");
      // for failure test, use: navigate("/payment/failure");
    }, 1500);
  };

  return (
    <div className="pay-container">
      <div className="pay-card">
        <h2>Complete Your Payment</h2>
        <p className="pay-subtitle">Doctor: Dr. Example Name • Consultation</p>

        <div className="pay-summary">
          <div className="pay-row">
            <span>Consultation Fee</span>
            <span>₹500</span>
          </div>
          <div className="pay-row">
            <span>Platform Fee</span>
            <span>₹20</span>
          </div>
          <div className="pay-row">
            <span>GST</span>
            <span>₹30</span>
          </div>
          <div className="pay-row pay-total">
            <span>Total</span>
            <span>₹550</span>
          </div>
        </div>

        <div className="pay-methods">
          <button
            className={method === "card" ? "method-btn active" : "method-btn"}
            onClick={() => setMethod("card")}
          >
            Card
          </button>
          <button
            className={method === "upi" ? "method-btn active" : "method-btn"}
            onClick={() => setMethod("upi")}
          >
            UPI
          </button>
          <button
            className={method === "wallet" ? "method-btn active" : "method-btn"}
            onClick={() => setMethod("wallet")}
          >
            Wallet
          </button>
        </div>

        <form onSubmit={handleSubmit} className="pay-form">
          {method === "card" && (
            <>
              <div className="form-group">
                <label>Card Number</label>
                <input type="text" placeholder="1234 5678 9012 3456" required />
              </div>

              <div className="pay-row-2">
                <div className="form-group">
                  <label>Expiry</label>
                  <input type="text" placeholder="MM/YY" required />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input type="password" placeholder="***" required />
                </div>
              </div>

              <div className="form-group">
                <label>Name on Card</label>
                <input type="text" placeholder="Full Name" required />
              </div>
            </>
          )}

          {method === "upi" && (
            <div className="form-group">
              <label>UPI ID</label>
              <input type="text" placeholder="yourname@upi" required />
              <small className="hint">
                You will get a collect request in your UPI app.
              </small>
            </div>
          )}

          {method === "wallet" && (
            <div className="form-group">
              <label>Select Wallet</label>
              <select required>
                <option value="">Choose wallet</option>
                <option value="paytm">Paytm Wallet</option>
                <option value="phonepe">PhonePe Wallet</option>
                <option value="amazonpay">Amazon Pay</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary pay-btn"
            disabled={isProcessing}
          >
            {isProcessing ? "Processing..." : "Pay ₹550"}
          </button>

          <p className="pay-note">
            By paying, you agree to our <span>Terms</span> and{" "}
            <span>Refund Policy</span>.
          </p>
        </form>
      </div>
    </div>
  );
}

export default Payment;
