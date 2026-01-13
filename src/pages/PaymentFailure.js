import { Link } from "react-router-dom";
import "./Payment.css";

function PaymentFailure() {
  return (
    <div className="pay-container">
      <div className="pay-card failure">
        <div className="status-icon failure-icon">!</div>
        <h2>Payment Failed</h2>
        <p className="pay-subtitle">
          Your payment could not be processed. This can happen due to network issues,
          insufficient balance or bank server error.
        </p>

        <div className="pay-summary">
          <div className="pay-row">
            <span>Amount</span>
            <span>₹550</span>
          </div>
          <div className="pay-row">
            <span>Status</span>
            <span>Failed</span>
          </div>
        </div>

        <div className="pay-actions">
          <Link to="/payment" className="btn btn-primary">
            Try Again
          </Link>
          <Link to="/dashboard" className="btn btn-outline">
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PaymentFailure;
