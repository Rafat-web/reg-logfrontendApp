import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import API_BASE_URL from "../services/api";


function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
       `${API_BASE_URL}/api/auth/login`,
        {
          email,
          password,
        }
      );

      const user = response.data;

      localStorage.setItem("nm-token", user.token);

      localStorage.setItem(
        "nm-user",
        JSON.stringify({
          name: user.name,
          email: user.email,
          role: user.role,
        })
      );

      if (String(user.role).toUpperCase() === "ADMIN") {
        navigate("/admin/orders");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login failed. Please check your email and password."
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
            <h2>Welcome Back</h2>
            <p>Login to your NM account.</p>
          </div>

          <form
            className="checkout-form"
            onSubmit={handleLogin}
            style={{
              maxWidth: "500px",
              margin: "0 auto",
            }}
          >
            <h3>Account Login</h3>

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />

            <p style={{ textAlign: "right", marginTop: "10px" }}>
              <Link
                to="/forgot-password"
                style={{
                  color: "#8b5e20",
                  fontWeight: "600",
                  textDecoration: "none",
                }}
              >
                Forgot Password?
              </Link>
            </p>

            {error && (
              <p className="checkout-error">
                {error}
              </p>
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
              {loading ? "Logging in..." : "Login"}
            </button>

            <p style={{ textAlign: "center", marginTop: "18px" }}>
              Don't have an account?{" "}
              <Link to="/register">Create Account</Link>
            </p>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Login;
