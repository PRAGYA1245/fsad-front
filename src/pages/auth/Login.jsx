import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getStoredSession, login, saveSession } from "../../utils/utility";

export default function Login() {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const activeSession = getStoredSession();

    if (activeSession?.route) {
      navigate(activeSession.route, { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!userId.trim() || !password.trim()) {
      setError("Please enter user ID/email and password.");
      return;
    }

    setIsSubmitting(true);

    try {
      const session = await login(userId.trim(), password.trim());
      saveSession(session);
      setError("");
      navigate(session.route, { replace: true });
    } catch (requestError) {
      setError(requestError.message || "Invalid credentials. Please use a valid database user account.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-screen">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="login-brand">
          <div className="logo-box">ERP</div>
          <h1 style={{ margin: 0, color: "#1ba0e5" }}>ERP</h1>
        </div>

        <h2 className="login-title">Sign In</h2>
        <p className="login-subtitle">Access your institutional workspace</p>

        <div className="security-note">
          <strong>Role-based access system</strong>
          Authorized personnel only. Access is monitored and logged.
        </div>

        <div className="field">
          <label>User ID / Institutional Email</label>
          <input
            value={userId}
            onChange={(event) => {
              setUserId(event.target.value);
              setError("");
            }}
            placeholder="e.g. admin@college.edu"
          />
        </div>

        <div className="field">
          <label>Password</label>
          <input
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              setError("");
            }}
            type="password"
            placeholder="Enter your password"
          />
        </div>

        <div className="inline-row">
          <label className="remember">
            <input type="checkbox" />
            Remember this device
          </label>
        </div>

        {error ? <p className="error-text">{error}</p> : null}

        <button className="login-btn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Signing In..." : "Secure Login ->"}
        </button>

        <div className="auth-links">
          <button type="button" className="auth-link-btn" onClick={() => navigate("/forgot-password")}>
            Forgot password?
          </button>
          <button type="button" className="auth-link-btn" onClick={() => navigate("/need-help")}>
            Need help?
          </button>
        </div>

        <div className="auth-footer">Sign in with a valid user account stored in the database.</div>
      </form>
    </div>
  );
}
