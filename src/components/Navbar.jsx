
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, Search, Menu, X, LogOut } from "lucide-react";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("nm-user") || "null");
    } catch {
      return null;
    }
  })();

  const isAdmin = String(user?.role || "").toUpperCase() === "ADMIN";

  const handleLogout = () => {
    localStorage.removeItem("nm-token");
    localStorage.removeItem("nm-user");
    setMobileMenuOpen(false);
    navigate("/login");
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container nav-content">
        <Link to="/" className="logo">
          <span className="logo-icon">NM</span>
          <span>
            <strong>NM DRY FRUITS</strong>
            <small>& MASALA MERCHANT</small>
          </span>
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Shop</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            aria-label="Search products"
            onClick={() => navigate("/products")}
          >
            <Search />
          </button>

          <Link to="/cart" aria-label="Shopping cart">
            <ShoppingBag />
            {cartCount > 0 && (
              <span className="cart-count">{cartCount}</span>
            )}
          </Link>

          {user ? (
            <>
              {isAdmin ? (
                <>
                  <Link to="/admin/orders" className="login-btn">
                    Admin Orders
                  </Link>
                  <Link to="/admin/profile" className="login-btn">
                    Admin Profile
                  </Link>
                 

                  <Link to="/admin/products" className="login-btn">
                    Admin Products
                  </Link>

                  
                </>
              ) : (
              <>
                <Link to="/orders" className="login-btn">
                  My Orders
                </Link>

                
              </>
            )}

              <button
                type="button"
                className="login-btn"
                onClick={handleLogout}
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="login-btn">
                Login
              </Link>

              <Link to="/register" className="login-btn">
                Register
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="mobile-menu"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          style={{
            background: "#102C1F",
            borderTop: "1px solid rgba(255,255,255,0.15)",
            padding: "14px 4%",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <Link to="/" onClick={closeMobileMenu} style={{ color: "#FFFDF7" }}>
            Home
          </Link>

          <Link to="/products" onClick={closeMobileMenu} style={{ color: "#FFFDF7" }}>
            Shop
          </Link>

          <Link to="/about" onClick={closeMobileMenu} style={{ color: "#FFFDF7" }}>
            About Us
          </Link>

          <Link to="/contact" onClick={closeMobileMenu} style={{ color: "#FFFDF7" }}>
            Contact
          </Link>

          {user && (
            <>
              {isAdmin ? (
                <>
                  

                  <Link to="/admin/products" onClick={closeMobileMenu} style={{ color: "#FFFDF7" }}>
                    Admin Products
                  </Link>

                  
                </>
              ) : (
                <Link to="/orders" onClick={closeMobileMenu} style={{ color: "#FFFDF7" }}>
                  My Orders
                </Link>
              )}

              <button
                type="button"
                onClick={handleLogout}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#FFFDF7",
                  textAlign: "left",
                  padding: 0,
                  cursor: "pointer",
                }}
              >
                Logout
              </button>
            </>
          )}

          {!user && (
            <>
              <Link to="/login" onClick={closeMobileMenu} style={{ color: "#FFFDF7" }}>
                Login
              </Link>

              <Link to="/register" onClick={closeMobileMenu} style={{ color: "#FFFDF7" }}>
                Register
              </Link>
            </>
          )}

          <Link to="/cart" onClick={closeMobileMenu} style={{ color: "#FFFDF7" }}>
            Cart ({cartCount})
          </Link>
        </div>
      )}
    </header>
  );
}

export default Navbar;
