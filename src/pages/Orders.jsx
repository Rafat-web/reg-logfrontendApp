import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getMyOrders } from "../services/orderService";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("nm-token");

  useEffect(() => {
    const loadOrders = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const data = await getMyOrders(token);
        setOrders(Array.isArray(data) ? data : []);
        setError("");
      } catch (err) {
        if (err.response?.status === 401) {
          localStorage.removeItem("nm-token");
          localStorage.removeItem("nm-user");
          setError("Your session has expired. Please login again to view your orders.");
        } else {
          setError("Unable to load your orders right now. Please try again later.");
        }
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, [token]);

  const formatPrice = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  const getStatusClass = (status) => {
    const value = String(status || "").toUpperCase();

    if (["PAID", "CONFIRMED", "DELIVERED"].includes(value)) {
      return "admin-status admin-status-success";
    }

    if (["PENDING", "PROCESSING"].includes(value)) {
      return "admin-status admin-status-pending";
    }

    if (["FAILED", "CANCELLED", "REJECTED"].includes(value)) {
      return "admin-status admin-status-danger";
    }

    return "admin-status admin-status-neutral";
  };

  return (
    <>
      <Navbar />

      <section className="checkout-page">
        <div className="container">
          <div className="section-heading">
            <span>ORDER HISTORY</span>
            <h2>My Orders</h2>
            <p>Track your NM Dry Fruits & Masala Merchant purchases.</p>
          </div>

          {!token ? (
            <div className="empty-cart">
              <h3>Login Required</h3>
              <p>Please login with your account email to view your order history.</p>
              <Link
                to="/login"
                className="shop-btn"
                style={{
                  display: "inline-block",
                  marginTop: "18px",
                  padding: "12px 24px",
                  borderRadius: "7px",
                  textDecoration: "none",
                  fontWeight: "700",
                }}
              >
                Login to View Orders →
              </Link>
            </div>
          ) : loading ? (
            <div className="empty-cart">
              <h3>Loading your orders...</h3>
              <p>Please wait while we fetch your recent purchases.</p>
            </div>
          ) : error ? (
            <div className="empty-cart">
              <p className="checkout-error">{error}</p>
              <Link
                to="/login"
                className="shop-btn"
                style={{
                  display: "inline-block",
                  marginTop: "14px",
                  padding: "12px 24px",
                  borderRadius: "7px",
                  textDecoration: "none",
                  fontWeight: "700",
                }}
              >
                Login Again →
              </Link>
            </div>
          ) : orders.length === 0 ? (
            <div className="empty-cart">
              <h3>No orders found</h3>
              <p>
                You haven&apos;t placed any orders with your registered email yet.
              </p>
              <Link
                to="/products"
                className="shop-btn"
                style={{
                  display: "inline-block",
                  marginTop: "18px",
                  padding: "12px 24px",
                  borderRadius: "7px",
                  textDecoration: "none",
                  fontWeight: "700",
                }}
              >
                Start Shopping →
              </Link>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {orders.map((order) => (
                <article
                  key={order.id}
                  className="checkout-summary"
                  style={{ padding: "24px" }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                      paddingBottom: "14px",
                      borderBottom: "1px solid #D8E3D5",
                    }}
                  >
                    <div>
                      <strong style={{ color: "#173D2B", fontSize: "18px" }}>
                        Order #{order.id}
                      </strong>
                      {order.createdAt && (
                        <p style={{ margin: "4px 0 0", color: "#68796B", fontSize: "13px" }}>
                          Placed on{" "}
                          {new Date(order.createdAt).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </p>
                      )}
                    </div>

                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      <span className={getStatusClass(order.paymentStatus)}>
                        Payment: {order.paymentStatus || "PENDING"}
                      </span>
                      <span className={getStatusClass(order.orderStatus)}>
                        Order: {order.orderStatus || "PENDING"}
                      </span>
                    </div>
                  </div>

                  <div>
                    {order.items?.map((item) => (
                      <div className="checkout-product" key={item.id}>
                        <div>
                          <strong>{item.productName}</strong>
                          <p>
                            {item.weight} × {item.quantity}
                          </p>
                        </div>
                        <strong>{formatPrice(item.lineTotal)}</strong>
                      </div>
                    ))}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                      marginTop: "14px",
                      paddingTop: "14px",
                      borderTop: "1px solid #E8F0E5",
                    }}
                  >
                    <span style={{ color: "#68796B", fontSize: "13px" }}>
                      Delivery: {order.deliveryAddress}
                      {order.pinCode ? ` - ${order.pinCode}` : ""}
                    </span>

                    <strong style={{ color: "#C7472C", fontSize: "18px" }}>
                      Total: {formatPrice(order.totalAmount)}
                    </strong>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Orders;
