
import { Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import AdminOrders from "./pages/AdminOrders";
import Register from "./pages/Register";
import AdminProducts from "./pages/AdminProducts";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Orders from "./pages/Orders";
import ChangePassword from "./pages/ChangePassword";
import AdminProfile from "./pages/AdminProfile";

import AdminCategories from "./pages/AdminCategories";
import Chatbot from "./components/Chatbot";

function Home() {
  const categories = [
    {
      name: "Dry Fruits",
      image:
        "https://images.unsplash.com/photo-1608797178974-15b35a64ede9?w=600",
    },
    {
      name: "Syrups",
      image:
        "https://www.coville.com.tw/upload/4170/ckeditor_images/c76623f9-3b1a-41cb-a658-5a4f24d27504.webp",
    },
    {
      name: "Authentic Spices",
      image:
        "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600",
    },
    {
      name: "Seeds",
      image:
        "https://www.earthenstory.com/cdn/shop/collections/ChatGPT_Image_Mar_18_2026_09_56_05_PM_7e8ae8a6-2ada-4321-a91e-1441a2dc4927.png?v=1774254276",
    },
  ];

  return (
    <>
      <Navbar />

      <section className="hero hero-cinematic">
        <div className="hero-overlay"></div>
        <div className="hero-watermark">NM</div>

        <div className="container hero-content">
          <div className="hero-text">
            <span className="hero-tag">
              NM DRY FRUITS & MASALA MERCHANT
            </span>

            <h1>
              Nature's Finest
              <span>Dry Fruits & Spices</span>
              Delivered With Love
            </h1>

            <p>
              Discover premium dry fruits, authentic spices and
              handpicked goodness. Quality you can taste in every bite.
            </p>

            <div className="hero-buttons">
              <Link to="/products" className="shop-btn">
                Shop Collection →
              </Link>

              <Link to="/login" className="explore-btn">
                Login to Your Account
              </Link>
            </div>

            <div className="hero-trust">
              <span>✦ Premium Quality</span>
              <span>✦ Carefully Selected</span>
              <span>✦ Natural Goodness</span>
            </div>
          </div>
        </div>

        <div className="hero-bottom-label">
          <span>THE TASTE OF NATURE</span>
          <span>PREMIUM DRY FRUITS • AUTHENTIC MASALAS</span>
        </div>
      </section>

      <section className="categories-section">
        <div className="container">
          <div className="section-heading">
            <span>EXPLORE OUR COLLECTION</span>
            <h2>Shop By Category</h2>
            <p>
              Discover our carefully selected range of premium products.
            </p>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <Link
                to={`/products?category=${encodeURIComponent(category.name)}`}
                className="category-card"
                key={category.name}
              >
                <img src={category.image} alt={category.name} />

                <div className="category-overlay">
                  <h3>{category.name}</h3>
                  <span>Explore Collection →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="why-section">
        <div className="container">
          <div className="section-heading">
            <span>THE NM PROMISE</span>
            <h2>Why Choose Us?</h2>
            <p>Quality and care in every product we deliver.</p>
          </div>

          <div className="why-grid">
            <div className="why-card">
              <div className="why-icon">✦</div>
              <h3>Premium Quality</h3>
              <p>
                Carefully selected products with a focus on quality.
              </p>
            </div>

            <div className="why-card">
              <div className="why-icon">♡</div>
              <h3>Fresh Products</h3>
              <p>
                Enjoy freshness and great taste in every purchase.
              </p>
            </div>

            <div className="why-card">
              <div className="why-icon">❖</div>
              <h3>Trusted Service</h3>
              <p>
                Customer satisfaction is always our priority.
              </p>
            </div>

            <div className="why-card">
              <div className="why-icon">⌂</div>
              <h3>Easy Shopping</h3>
              <p>
                A simple and convenient shopping experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}


function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin/orders" element={<AdminOrders />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/admin/profile" element={<AdminProfile />} />
        <Route path="/admin/categories" element={<AdminCategories />} />
      </Routes>

      <Chatbot />
    </>
  );
}


export default App;
