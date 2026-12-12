
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import API_BASE_URL from "../services/api";


function ChangePassword() {
  const navigate = useNavigate();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (newPassword.length < 8) {
      setError("New password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    const token = localStorage.getItem("nm-token");

    if (!token) {
      setError("Please log in again.");
      navigate("/login");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${API_BASE_URL}/api/auth/change-password`,
        {
          currentPassword,
          newPassword
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage(response.data);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to change password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="container" style={{ maxWidth: "500px", margin: "50px auto", minHeight: "55vh" }}>
        <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
          Change Password
        </h2>

        <p style={{ textAlign: "center", marginBottom: "25px" }}>
          Update your account password securely.
        </p>

        {message && (
          <p style={{ color: "green", textAlign: "center" }}>
            {message}
          </p>
        )}

        {error && (
          <p style={{ color: "red", textAlign: "center" }}>
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <label>Current Password</label>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Enter current password"
            required
            style={{ width: "100%", padding: "12px", margin: "8px 0 18px" }}
          />

          <label>New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter new password"
            minLength="8"
            required
            style={{ width: "100%", padding: "12px", margin: "8px 0 18px" }}
          />

          <label>Confirm New Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            required
            style={{ width: "100%", padding: "12px", margin: "8px 0 20px" }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "13px",
              background: "#79512d",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            {loading ? "Updating..." : "Update Password"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "20px" }}>
          <Link to="/admin/orders">Back to Admin Orders</Link>
        </p>
      </div>

      <Footer />
    </>
  );
}

export default ChangePassword;
