import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import API_BASE_URL from "../services/api";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/auth/forgot-password`,
        { email }
      );

      setMessage(response.data);
    } catch (err) {
      const data = err.response?.data;
      setError(
        (Array.isArray(data?.errors) && data.errors[0]?.defaultMessage) ||
        data?.message ||
        (typeof data === "string" && data.trim() ? data : null) ||
        "Unable to send reset link. Please try again."
      );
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
            <h2>Forgot Password?</h2>
            <p>
              Enter your registered email address to receive
              a password reset link.
            </p>
          </div>

          <form
            className="checkout-form"
            onSubmit={handleSubmit}
            style={{ maxWidth: "500px", margin: "0 auto" }}
          >
            <h3>Reset Your Password</h3>

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            {message && (
              <p style={{ color: "green", marginTop: "15px" }}>
                {message}
              </p>
            )}

            {error && (
              <p className="checkout-error">{error}</p>
            )}

            <button
              type="submit"
              className="checkout-btn"
              disabled={loading}
              style={{
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>

            <p style={{ textAlign: "center", marginTop: "18px" }}>
              Remember your password?{" "}
              <Link to="/login">Back to Login</Link>
            </p>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default ForgotPassword;
