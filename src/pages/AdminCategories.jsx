
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  getCategories,
  addCategory,
  updateCategory,
  deleteCategory,
} from "../services/categoryService";

function AdminCategories() {
  const navigate = useNavigate();

  const token = localStorage.getItem("nm-token");

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("nm-user") || "null");
  } catch {
    user = null;
  }

  const isAdmin = user?.role?.toUpperCase() === "ADMIN";

  const [categories, setCategories] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadCategories = async () => {
    try {
      const data = await getCategories(token);
      setCategories(Array.isArray(data) ? data : []);
      setError("");
    } catch (err) {
      if (err.response?.status === 401) {
        setError("Your session has expired. Please login again.");
      } else if (err.response?.status === 403) {
        setError("Admin access required.");
      } else {
        setError("Unable to load categories. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token || !isAdmin) {
      setError("Admin login is required to manage categories.");
      setLoading(false);
      return;
    }

    loadCategories();
  }, []);

  const filteredCategories = useMemo(() => {
    return categories.filter((category) =>
      (category.name || "").toLowerCase().includes(search.toLowerCase())
    );
  }, [categories, search]);

  const resetForm = () => {
    setCategoryName("");
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    const cleanedName = categoryName.trim();

    if (!cleanedName) {
      setError("Please enter a category name.");
      return;
    }

    const duplicate = categories.some(
      (category) =>
        category.name.toLowerCase() === cleanedName.toLowerCase() &&
        category.id !== editingId
    );

    if (duplicate) {
      setError("This category already exists.");
      return;
    }

    setSaving(true);

    try {
      if (editingId !== null) {
        await updateCategory(editingId, cleanedName, token);
        setMessage("Category renamed successfully.");
      } else {
        await addCategory(cleanedName, token);
        setMessage("Category added successfully.");
      }

      resetForm();
      setLoading(true);
      await loadCategories();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        (typeof err.response?.data === "string" ? err.response.data : "") ||
        "Unable to save category. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (category) => {
    setEditingId(category.id);
    setCategoryName(category.name);
    setError("");
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (category) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${category.name}"?`
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      await deleteCategory(category.id, token);
      setMessage("Category deleted successfully.");

      if (editingId === category.id) {
        resetForm();
      }

      setLoading(true);
      await loadCategories();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        (typeof err.response?.data === "string" ? err.response.data : "") ||
        "Unable to delete category. If products use this category, move them first."
      );
    }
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
              {error || "Admin login is required."}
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

          <Link to="/admin/orders" className="admin-nav-link">
            <span className="admin-nav-icon">▤</span>
            Orders
          </Link>

          <Link to="/admin/products" className="admin-nav-link">
            <span className="admin-nav-icon">▧</span>
            Products
          </Link>

          <Link to="/admin/categories" className="admin-nav-link active">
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
              <span className="admin-eyebrow">INVENTORY MANAGEMENT</span>
              <h1>Categories</h1>
              <p>Create and manage your store product categories.</p>
            </div>

            <button
              type="button"
              className="admin-refresh-button"
              onClick={() => {
                setLoading(true);
                loadCategories();
              }}
            >
              ↻ Refresh Categories
            </button>
          </div>

          {error && <div className="admin-error-message">{error}</div>}
          {message && <div className="admin-success-message">{message}</div>}

          <div className="admin-stats-grid admin-product-stats">
            <div className="admin-stat-card">
              <div className="admin-stat-icon">▥</div>
              <div>
                <span>Total Categories</span>
                <h3>{loading ? "—" : categories.length}</h3>
              </div>
            </div>
          </div>

          <section className="admin-product-form-panel">
            <div className="admin-panel-heading">
              <div>
                <h2>
                  {editingId !== null ? "Rename Category" : "Add New Category"}
                </h2>
                <p>
                  {editingId !== null
                    ? "Update the selected category name."
                    : "Add a category to organize your products."}
                </p>
              </div>

              {editingId !== null && (
                <button
                  type="button"
                  className="admin-cancel-button"
                  onClick={resetForm}
                >
                  Cancel Editing
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="admin-product-form">
              <div className="admin-form-grid">
                <div className="admin-form-field admin-form-full">
                  <label>Category Name *</label>
                  <input
                    type="text"
                    value={categoryName}
                    onChange={(event) => setCategoryName(event.target.value)}
                    placeholder="Example: Premium Dry Fruits"
                    maxLength={100}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="admin-save-button"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingId !== null
                  ? "✓ Update Category"
                  : "+ Add Category"}
              </button>
            </form>
          </section>

          <section className="admin-products-panel">
            <div className="admin-panel-heading">
              <div>
                <h2>Category Collection</h2>
                <p>View, rename and delete your product categories.</p>
              </div>

              <span className="admin-order-count">
                {loading ? "Loading..." : `${filteredCategories.length} categories`}
              </span>
            </div>

            <div className="admin-order-toolbar">
              <input
                type="search"
                placeholder="Search categories..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            {loading ? (
              <div className="admin-empty-state">
                <h3>Loading categories...</h3>
                <p>Please wait while we retrieve your categories.</p>
              </div>
            ) : filteredCategories.length === 0 ? (
              <div className="admin-empty-state">
                <h3>
                  {categories.length === 0
                    ? "No categories available"
                    : "No matching categories"}
                </h3>
                <p>
                  {categories.length === 0
                    ? "Add your first category using the form above."
                    : "Try another search."}
                </p>
              </div>
            ) : (
              <div className="admin-table-wrapper">
                <table className="admin-orders-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>CATEGORY NAME</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredCategories.map((category) => (
                      <tr key={category.id}>
                        <td>
                          <strong>#{category.id}</strong>
                        </td>
                        <td>
                          <strong>{category.name}</strong>
                        </td>
                        <td>
                          <div className="admin-product-actions">
                            <button
                              type="button"
                              className="admin-edit-button"
                              onClick={() => handleEdit(category)}
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              className="admin-delete-button"
                              onClick={() => handleDelete(category)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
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

export default AdminCategories;
