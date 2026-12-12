
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import API_BASE_URL from "../services/api";


function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleRegister = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/auth/register`,
        form
      );

      setMessage(response.data);
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      const data = err.response?.data;
      setError(
        (Array.isArray(data?.errors) && data.errors[0]?.defaultMessage) ||
        data?.message ||
        (typeof data === "string" && data.trim() ? data : null) ||
        "Registration failed. Please try again."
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
            <h2>Create Your Account</h2>
            <p>Join NM for premium dry fruits, nuts and spices.</p>
          </div>

          <form
            className="checkout-form"
            onSubmit={handleRegister}
            style={{ maxWidth: "500px", margin: "0 auto" }}
          >
            <h3>New Customer Registration</h3>

            <label>Full Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              minLength={3}
              maxLength={50}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />

            <label>Mobile Number</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter your 10-digit mobile number"
              pattern="[0-9]{10}"
              required
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Create a password (min 8 characters)"
              minLength={8}
              maxLength={100}
              required
            />

            {message && <p>{message}</p>}
            {error && <p className="checkout-error">{error}</p>}

            <button
              type="submit"
              className="checkout-btn"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

            <p style={{ textAlign: "center", marginTop: "18px" }}>
              Already registered? <Link to="/login">Login here</Link>
            </p>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Register;
