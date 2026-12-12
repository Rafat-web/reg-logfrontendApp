
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getProducts } from "../services/productService";
import {
  addProduct,
  updateProduct,
  deleteProduct,
} from "../services/adminProductService";
import { getCategories } from "../services/categoryService";

const initialForm = {
  name: "",
  weight: "",
  price: "",
  category: "Dry Fruits",
  imageUrl: "",
};

function AdminProducts() {
  const navigate = useNavigate();

  const token = localStorage.getItem("nm-token");

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("nm-user") || "null");
  } catch {
    user = null;
  }

  const isAdmin = user?.role?.toUpperCase() === "ADMIN";

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [formData, setFormData] = useState(initialForm);

  const loadProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(Array.isArray(data) ? data : []);
    } catch {
      setError("Unable to load products. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const data = await getCategories(token);
      setCategories(Array.isArray(data) ? data : []);
    } catch {
      setError("Unable to load product categories.");
    }
  };

  useEffect(() => {
    if (!token || !isAdmin) {
      setError("Admin login is required to manage products.");
      setLoading(false);
      return;
    }

    loadProducts();
    loadCategories();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = (product.name || "")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        categoryFilter === "ALL" ||
        product.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, categoryFilter]);

  const categoryCount = new Set(
    products.map((product) => product.category).filter(Boolean)
  ).size;

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString("en-IN")}`;

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const resetForm = () => {
    setFormData(initialForm);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!formData.category) {
      setError("Please select a product category.");
      return;
    }

    if (Number(formData.price) <= 0) {
      setError("Please enter a valid product price.");
      return;
    }

    const product = {
      ...formData,
      price: Number(formData.price),
    };

    setSaving(true);

    try {
      if (editingId !== null) {
        await updateProduct(editingId, product, token);
        setMessage("Product updated successfully.");
      } else {
        await addProduct(product, token);
        setMessage("Product added successfully.");
      }

      resetForm();
      setLoading(true);
      await loadProducts();
    } catch (err) {
      setError(
        err.response?.status === 403
          ? "Admin access required."
          : err.response?.status === 401
          ? "Your login session is invalid. Please login again."
          : err.response?.data?.message || "Unable to save product."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product.id);

    setFormData({
      name: product.name || "",
      weight: product.weight || "",
      price: String(product.price ?? ""),
      category: product.category || "",
      imageUrl: product.imageUrl || "",
    });

    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    setError("");
    setMessage("");

    try {
      await deleteProduct(id, token);
      setMessage("Product deleted successfully.");

      if (editingId === id) {
        resetForm();
      }

      setLoading(true);
      await loadProducts();
    } catch (err) {
      setError(
        err.response?.status === 403
          ? "Admin access required."
          : "Unable to delete product."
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

          <Link to="/admin/products" className="admin-nav-link active">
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
              <span className="admin-eyebrow">INVENTORY MANAGEMENT</span>
              <h1>Products</h1>
              <p>Add, update and manage your store collection.</p>
            </div>

            <button
              type="button"
              className="admin-refresh-button"
              onClick={() => {
                setLoading(true);
                loadProducts();
                loadCategories();
              }}
            >
              ↻ Refresh Products
            </button>
          </div>

          {error && (
            <div className="admin-error-message">{error}</div>
          )}

          {message && (
            <div className="admin-success-message">{message}</div>
          )}

          <div className="admin-stats-grid admin-product-stats">
            <div className="admin-stat-card">
              <div className="admin-stat-icon">▧</div>
              <div>
                <span>Total Products</span>
                <h3>{loading ? "—" : products.length}</h3>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon">▥</div>
              <div>
                <span>Categories</span>
                <h3>{categories.length}</h3>
              </div>
            </div>
          </div>

          <section className="admin-product-form-panel">
            <div className="admin-panel-heading">
              <div>
                <h2>
                  {editingId !== null ? "Edit Product" : "Add New Product"}
                </h2>
                <p>
                  {editingId !== null
                    ? "Update the details of your selected product."
                    : "Enter the details to add a product to your store."}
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
                <div className="admin-form-field">
                  <label>Product Name *</label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Example: Premium Almonds"
                    required
                  />
                </div>

                <div className="admin-form-field">
                  <label>Weight / Size *</label>
                  <input
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    placeholder="Example: 250g"
                    required
                  />
                </div>

                <div className="admin-form-field">
                  <label>Price (₹) *</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="Enter product price"
                    min="0.01"
                    step="0.01"
                    required
                  />
                </div>

                <div className="admin-form-field">
                  <label>Product Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Category</option>

                    {categories.map((category) => (
                      <option key={category.id} value={category.name}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="admin-form-field admin-form-full">
                  <label>Product Image URL</label>
                  <input
                    name="imageUrl"
                    type="url"
                    value={formData.imageUrl}
                    onChange={handleChange}
                    placeholder="https://example.com/product-image.jpg"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="admin-save-button"
                disabled={saving || categories.length === 0}
              >
                {saving
                  ? "Saving..."
                  : editingId !== null
                  ? "✓ Update Product"
                  : "+ Add Product"}
              </button>

              {categories.length === 0 && (
                <p>Please add a category before adding products.</p>
              )}
            </form>
          </section>

          <section className="admin-products-panel">
            <div className="admin-panel-heading">
              <div>
                <h2>Product Collection</h2>
                <p>Manage the products available in your online store.</p>
              </div>

              <span className="admin-order-count">
                {loading
                  ? "Loading..."
                  : `${filteredProducts.length} products`}
              </span>
            </div>

            <div className="admin-order-toolbar">
              <input
                type="search"
                placeholder="Search products by name..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />

              <select
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value)}
              >
                <option value="ALL">All Categories</option>

                {categories.map((category) => (
                  <option key={category.id} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {loading ? (
              <div className="admin-empty-state">
                <h3>Loading products...</h3>
                <p>Please wait while we retrieve your products.</p>
              </div>
            ) : products.length === 0 ? (
              <div className="admin-empty-state">
                <h3>No products available</h3>
                <p>Add your first product using the form above.</p>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="admin-empty-state">
                <h3>No matching products</h3>
                <p>Try another search or category.</p>
              </div>
            ) : (
              <div className="admin-product-grid">
                {filteredProducts.map((product) => (
                  <article className="admin-product-card" key={product.id}>
                    <div className="admin-product-image">
                      {product.imageUrl ? (
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <div className="admin-product-placeholder">NM</div>
                      )}
                    </div>

                    <div className="admin-product-details">
                      <span className="admin-product-category">
                        {product.category}
                      </span>

                      <h3>{product.name}</h3>

                      <p className="admin-product-weight">
                        Pack size: {product.weight}
                      </p>

                      <div className="admin-product-card-bottom">
                        <strong>{formatPrice(product.price)}</strong>

                        <div className="admin-product-actions">
                          <button
                            type="button"
                            className="admin-edit-button"
                            onClick={() => handleEdit(product)}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            className="admin-delete-button"
                            onClick={() => handleDelete(product.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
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

export default AdminProducts;
