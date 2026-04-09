import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { forgotPassword } from "../../utils/utility";

export default function ForgotPassword() {
  const [userId, setUserId] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!userId.trim()) {
      setMessage("Please enter your user ID or email.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await forgotPassword(userId.trim());
      setMessage(response.message);
    } catch (requestError) {
      setMessage(requestError.message || "Unable to send reset instructions right now.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-screen">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2 className="login-title">Forgot Password</h2>
        <p className="login-subtitle">Recover your ERP account securely</p>

        <div className="field">
          <label>User ID / Institutional Email</label>
          <input
            value={userId}
            onChange={(event) => {
              setUserId(event.target.value);
              setMessage("");
            }}
            placeholder="e.g. student@college.edu"
          />
        </div>

        {message ? (
          <p className="section-subtitle" style={{ marginTop: 0 }}>
            {message}
          </p>
        ) : null}

        <button className="login-btn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send Reset Link"}
        </button>
        <button
          className="btn"
          type="button"
          style={{ width: "100%", marginTop: 10 }}
          onClick={() => navigate("/")}
        >
          Back to Login
        </button>
      </form>
    </div>
  );
}
