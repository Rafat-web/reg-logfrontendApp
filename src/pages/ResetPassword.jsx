import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import API_BASE_URL from "../services/api";


function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = (searchParams.get("token") || "").trim();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const extractErrorMessage = (err) => {
    const data = err.response?.data;

    if (Array.isArray(data?.errors) && data.errors[0]?.defaultMessage) {
      return data.errors[0].defaultMessage;
    }

    if (typeof data?.message === "string" && data.message.trim()) {
      return data.message;
    }

    if (typeof data === "string" && data.trim()) {
      return data;
    }

    return "Unable to reset password. Your reset link may be invalid or expired.";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setMessage("");

    if (!token) {
      setError("Password reset token is missing. Please request a new reset link.");
      return;
    }

    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (newPassword.length > 100) {
      setError("Password must be 100 characters or fewer.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match. Please enter the same password in both fields.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/auth/reset-password`,
        {
          token,
          newPassword,
        }
      );

      setMessage(
        typeof response.data === "string" && response.data.trim()
          ? response.data
          : "Password reset successful. You can now log in."
      );
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <section className="checkout-page">
        <div className="container">
          <div className="section-heading">
            <span>NM DRY FRUITS & MASALA MERCHANT</span>
            <h2>Create New Password</h2>
            <p>
              Choose a strong password of at least 8 characters for your NM account.
            </p>
          </div>

          <div
            className="checkout-form"
            style={{ maxWidth: "500px", margin: "0 auto" }}
          >
            <h3>Reset Password</h3>

            {!token ? (
              <div>
                <p className="checkout-error">
                  This password reset link is missing a valid token. Please request a
                  new password reset link.
                </p>

                <Link
                  to="/forgot-password"
                  className="checkout-btn"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textDecoration: "none",
                  }}
                >
                  Request New Reset Link
                </Link>

                <p style={{ textAlign: "center", marginTop: "18px" }}>
                  Remember your password?{" "}
                  <Link
                    to="/login"
                    style={{ color: "#8b5e20", fontWeight: "600" }}
                  >
                    Back to Login
                  </Link>
                </p>
              </div>
            ) : message ? (
              <div>
                <p
                  style={{
                    padding: "13px 15px",
                    borderRadius: "7px",
                    background: "#E2F3E5",
                    color: "#24743B",
                    border: "1px solid #C6E7CC",
                    fontSize: "14px",
                    fontWeight: "600",
                    marginBottom: "20px",
                  }}
                >
                  {message}
                </p>

                <Link
                  to="/login"
                  className="checkout-btn"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textDecoration: "none",
                  }}
                >
                  Continue to Login →
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <label htmlFor="newPassword">New Password</label>
                <div style={{ position: "relative", marginBottom: "20px" }}>
                  <input
                    id="newPassword"
                    type={showNewPassword ? "text" : "password"}
                    placeholder="Minimum 8 characters"
                    value={newPassword}
                    onChange={(event) => setNewPassword(event.target.value)}
                    minLength={8}
                    maxLength={100}
                    required
                    style={{ marginBottom: 0, paddingRight: "46px" }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword((prev) => !prev)}
                    aria-label={showNewPassword ? "Hide new password" : "Show new password"}
                    style={{
                      position: "absolute",
                      right: "10px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "transparent",
                      border: "none",
                      color: "#68796B",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "4px",
                    }}
                  >
                    {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <label htmlFor="confirmPassword">Confirm New Password</label>
                <div style={{ position: "relative", marginBottom: "20px" }}>
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Re-enter your new password"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    minLength={8}
                    maxLength={100}
                    required
                    style={{ marginBottom: 0, paddingRight: "46px" }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={
                      showConfirmPassword ? "Hide confirm password" : "Show confirm password"
                    }
                    style={{
                      position: "absolute",
                      right: "10px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "transparent",
                      border: "none",
                      color: "#68796B",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "4px",
                    }}
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {error && <p className="checkout-error">{error}</p>}

                <button
                  type="submit"
                  className="checkout-btn"
                  disabled={loading}
                >
                  {loading ? "Resetting Password..." : "Reset Password"}
                </button>

                <p style={{ textAlign: "center", marginTop: "18px" }}>
                  Need a fresh link?{" "}
                  <Link
                    to="/forgot-password"
                    style={{ color: "#8b5e20", fontWeight: "600" }}
                  >
                    Forgot Password
                  </Link>{" "}
                  •{" "}
                  <Link
                    to="/login"
                    style={{ color: "#173D2B", fontWeight: "600" }}
                  >
                    Back to Login
                  </Link>
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default ResetPassword;
