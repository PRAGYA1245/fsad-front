import { useNavigate } from "react-router-dom";

export default function NeedHelp() {
  const navigate = useNavigate();

  return (
    <div className="auth-screen">
      <div className="login-card">
        <h2 className="login-title">Need Help?</h2>
        <p className="login-subtitle">Support information for ERP portal users</p>

        <div className="panel" style={{ marginBottom: 12 }}>
          <p><strong>Helpdesk Email:</strong> support@erp.edu</p>
          <p><strong>Phone:</strong> +91 1800-123-456</p>
          <p><strong>Timings:</strong> Mon - Sat, 9:00 AM to 6:00 PM</p>
        </div>

        <div className="panel" style={{ marginBottom: 12 }}>
          <p><strong>For Students:</strong> Contact Academic Cell for account lock/reset.</p>
          <p><strong>For Faculty:</strong> Contact Department IT Coordinator.</p>
          <p><strong>For Admin:</strong> Contact ERP System Team directly.</p>
        </div>

        <button className="btn" type="button" style={{ width: "100%" }} onClick={() => navigate("/")}>
          Back to Login
        </button>
      </div>
    </div>
  );
}
