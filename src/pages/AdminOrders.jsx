
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAllOrders } from "../services/adminOrderService";

function AdminOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const token = localStorage.getItem("nm-token");

  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("nm-user") || "null");
    } catch {
      return null;
    }
  })();

  const isAdmin = user?.role?.toUpperCase() === "ADMIN";

  useEffect(() => {
    const loadOrders = async () => {
      if (!token || !isAdmin) {
        setError("Admin login is required to view customer orders.");
        setLoading(false);
        return;
      }

      try {
        const data = await getAllOrders(token);
        setOrders(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err.response?.status === 401) {
          localStorage.removeItem("nm-token");
          localStorage.removeItem("nm-user");
          setError("Your session has expired. Please login again.");
        } else if (err.response?.status === 403) {
          setError("Admin access required to view customer orders.");
        } else {
          setError("Unable to load orders. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, [token, isAdmin]);

  const formatPrice = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  const paidOrders = orders.filter(
    (order) => String(order.paymentStatus).toUpperCase() === "PAID"
  );

  const pendingOrders = orders.filter(
    (order) => String(order.orderStatus).toUpperCase() === "PENDING"
  );

  const totalRevenue = paidOrders.reduce(
    (total, order) => total + Number(order.totalAmount || 0),
    0
  );

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        String(order.id).includes(searchText) ||
        (order.customerName || "").toLowerCase().includes(searchText) ||
        (order.email || "").toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "ALL" ||
        String(order.orderStatus).toUpperCase() === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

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

  const handleLogout = () => {
    localStorage.removeItem("nm-token");
    localStorage.removeItem("nm-user");
    navigate("/login");
  };

  if (!token || !isAdmin) {
    return (
      <div className="admin-layout">
        <main className="admin-main">
          <section className="admin-content">
            <div className="admin-error-message">
              {error || "Admin login is required to view customer orders."}
              <button onClick={() => navigate("/login")}>Login</button>
            </div>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <Link to="/" className="admin-brand">
          <div className="admin-brand-logo">NM</div>
          <div>
            <h2>NM MERCHANT</h2>
            <span>ADMINISTRATION</span>
          </div>
        </Link>

        <div className="admin-sidebar-section">
          <p className="admin-menu-heading">MAIN MENU</p>

          <Link to="/admin/orders" className="admin-nav-link active">
            <span className="admin-nav-icon">▤</span>
            Orders
          </Link>

          <Link to="/admin/products" className="admin-nav-link">
            <span className="admin-nav-icon">▧</span>
            Products
          </Link>

          <Link to="/admin/categories" className="admin-nav-link">
            <span className="admin-nav-icon">▥</span>
            Categories
          </Link>
        </div>

        <div className="admin-sidebar-bottom">
          <Link to="/" className="admin-nav-link">
            <span className="admin-nav-icon">⌂</span>
            Visit Store
          </Link>

          <button
            type="button"
            className="admin-logout-button"
            onClick={handleLogout}
          >
            <span className="admin-nav-icon">↪</span>
            Logout
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="admin-topbar-label">
              NM DRY FRUITS & MASALA MERCHANT
            </p>
            <h2>Merchant Management</h2>
          </div>

          <div className="admin-profile">
            <div className="admin-profile-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <span>Store Owner</span>
            </div>
          </div>
        </header>

        <section className="admin-content">
          <div className="admin-page-heading">
            <div>
              <span className="admin-eyebrow">ORDER MANAGEMENT</span>
              <h1>Orders</h1>
              <p>Track customer purchases and manage deliveries.</p>
            </div>

            <button
              type="button"
              className="admin-refresh-button"
              onClick={() => window.location.reload()}
            >
              ↻ Refresh Orders
            </button>
          </div>

          {error && (
            <div className="admin-error-message">
              {error}
              {error.includes("login") && (
                <button onClick={() => navigate("/login")}>Login</button>
              )}
            </div>
          )}

          <div className="admin-stats-grid">
            <div className="admin-stat-card">
              <div className="admin-stat-icon">▤</div>
              <div>
                <span>Total Orders</span>
                <h3>{loading ? "—" : orders.length}</h3>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon">◷</div>
              <div>
                <span>Pending Orders</span>
                <h3>{loading ? "—" : pendingOrders.length}</h3>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon">₹</div>
              <div>
                <span>Paid Revenue</span>
                <h3>{loading ? "—" : formatPrice(totalRevenue)}</h3>
              </div>
            </div>
          </div>

          <section className="admin-orders-panel">
            <div className="admin-panel-heading">
              <div>
                <h2>All Customer Orders</h2>
                <p>View and monitor orders placed in your store.</p>
              </div>

              <span className="admin-order-count">
                {loading ? "Loading..." : `${filteredOrders.length} orders`}
              </span>
            </div>

            <div className="admin-order-toolbar">
              <input
                type="search"
                placeholder="Search order ID, customer or email..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search orders"
              />

              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filter orders by status"
              >
                <option value="ALL">All Order Statuses</option>
                <option value="PENDING">Pending</option>
                <option value="CONFIRMED">Confirmed</option>
                <option value="PROCESSING">Processing</option>
                <option value="SHIPPED">Shipped</option>
                <option value="DELIVERED">Delivered</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
            </div>

            {loading ? (
              <div className="admin-empty-state">
                <h3>Loading orders...</h3>
                <p>Please wait while we retrieve your customer orders.</p>
              </div>
            ) : !error && filteredOrders.length === 0 ? (
              <div className="admin-empty-state">
                <h3>
                  {orders.length === 0
                    ? "No orders yet"
                    : "No matching orders"}
                </h3>
                <p>
                  {orders.length === 0
                    ? "Customer purchases will appear here."
                    : "Try changing your search or status filter."}
                </p>
              </div>
            ) : !error ? (
              <div className="admin-table-wrapper">
                <table className="admin-orders-table">
                  <thead>
                    <tr>
                      <th>ORDER</th>
                      <th>CUSTOMER</th>
                      <th>PRODUCTS</th>
                      <th>AMOUNT</th>
                      <th>PAYMENT</th>
                      <th>ORDER STATUS</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredOrders.map((order) => (
                      <tr key={order.id}>
                        <td>
                          <strong className="admin-order-id">
                            #{order.id}
                          </strong>
                        </td>

                        <td>
                          <strong>{order.customerName}</strong>
                          <span className="admin-table-subtext">
                            {order.email}
                          </span>
                          <span className="admin-table-subtext">
                            {order.mobileNumber}
                          </span>
                        </td>

                        <td>
                          {order.items?.map((item) => (
                            <div className="admin-product-line" key={item.id}>
                              {item.productName}
                              <span>
                                {item.weight} × {item.quantity}
                              </span>
                            </div>
                          ))}
                        </td>

                        <td>
                          <strong>{formatPrice(order.totalAmount)}</strong>
                        </td>

                        <td>
                          <span className={getStatusClass(order.paymentStatus)}>
                            {order.paymentStatus || "Unknown"}
                          </span>
                          {order.razorpayPaymentId && (
                            <span className="admin-table-subtext">
                              {order.razorpayPaymentId}
                            </span>
                          )}
                        </td>

                        <td>
                          <span className={getStatusClass(order.orderStatus)}>
                            {order.orderStatus || "Unknown"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </section>
        </section>

        <footer className="admin-footer">
          © {new Date().getFullYear()} NM Dry Fruits & Masala Merchant
          <span>Merchant Administration</span>
        </footer>
      </main>
    </div>
  );
}

export default AdminOrders;
