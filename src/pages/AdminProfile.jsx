
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./AdminProfile.css";
import API_BASE_URL from "../services/api";


const API = `${API_BASE_URL}/api/auth`;

const getApiMessage = (data, fallback) => {
  if (typeof data === "string") {
    return data;
  }

  return (
    data?.message ||
    data?.error ||
    data?.detail ||
    fallback
  );
};

function AdminProfile() {
  const navigate = useNavigate();

  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("nm-user") || "null");
    } catch {
      return null;
    }
  })();

  const token = localStorage.getItem("nm-token");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const headers = {
    Authorization: `Bearer ${token}`
  };

  const changePassword = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (newPassword.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${API}/change-password`,
        { currentPassword, newPassword },
        { headers }
      );

      setMessage(
        getApiMessage(response.data, "Password updated successfully.")
      );

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

    } catch (err) {
      console.error(
        "Change Password Error:",
        err.response?.data || err
      );

      setError(
        getApiMessage(
          err.response?.data,
          "Unable to change password."
        )
      );
    } finally {
      setLoading(false);
    }
  };

  if (!user || !token) {
    return (
      <>
        <Navbar />

        <div className="container" style={{ padding: "60px 20px" }}>
          <h2>Please log in to view your profile.</h2>
          <Link to="/login">Go to Login</Link>
        </div>

        <Footer />
      </>
    );
  }

  const isAdmin = String(user.role).toUpperCase() === "ADMIN";

  return (
    <>
      <Navbar />

      <main
        className="container"
        style={{
          maxWidth: "750px",
          margin: "40px auto",
          padding: "20px",
          minHeight: "60vh"
        }}
      >
        <h2>{isAdmin ? "Admin Profile" : "My Profile"}</h2>

        {/* Account Information */}
        <section
          style={{
            padding: "25px",
            marginTop: "25px",
            border: "1px solid #ddd",
            borderRadius: "10px"
          }}
        >
          <h3>Account Information</h3>

          <p>
            <strong>Name:</strong> {user.name}
          </p>

          <p>
            <strong>Current Email:</strong> {user.email}
          </p>

          <p>
            <strong>Role:</strong> {user.role}
          </p>
        </section>

        {/* Success Message */}
        {message && (
          <p style={{ color: "green", marginTop: "18px" }}>
            {message}
          </p>
        )}

        {/* Error Message */}
        {error && (
          <p style={{ color: "red", marginTop: "18px" }}>
            {error}
          </p>
        )}

        {/* Change Password */}
        <section
          style={{
            padding: "25px",
            marginTop: "25px",
            border: "1px solid #ddd",
            borderRadius: "10px"
          }}
        >
          <h3>Change Password</h3>

          <form onSubmit={changePassword}>
            <label>Current Password</label>

            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Current password"
              required
              style={{
                width: "100%",
                padding: "12px",
                margin: "10px 0"
              }}
            />

            <label>New Password</label>

            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="At least 8 characters"
              minLength="8"
              required
              style={{
                width: "100%",
                padding: "12px",
                margin: "10px 0"
              }}
            />

            <label>Confirm New Password</label>

            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              required
              style={{
                width: "100%",
                padding: "12px",
                margin: "10px 0 20px"
              }}
            />

            <button type="submit" disabled={loading}>
              {loading ? "Updating..." : "Update Password"}
            </button>
          </form>
        </section>

        {/* Back Link */}
        <div style={{ textAlign: "center", marginTop: "25px" }}>
          <Link
            to={isAdmin ? "/admin/orders" : "/orders"}
            className="profile-back-link"
          >
            Back to {isAdmin ? "Admin Orders" : "My Orders"}
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default AdminProfile;
