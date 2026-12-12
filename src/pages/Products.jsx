
import { useSearchParams, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { getProducts } from "../services/productService";

function Products() {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") || "All Products";

  const [products, setProducts] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [addedMessage, setAddedMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await getProducts();

        const productsWithImages = data.map((product) => ({
          ...product,
          image: product.imageUrl
        }));

        setProducts(productsWithImages);
        setError("");
      } catch (err) {
        console.error("Error loading products:", err);
        setError("Unable to load products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = useMemo(() => {
    const dbCategories = Array.from(
      new Set(products.map((product) => product.category).filter(Boolean))
    );
    return ["All Products", ...dbCategories];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        category === "All Products" ||
        String(product.category || "").toLowerCase() === category.toLowerCase();

      const matchesSearch =
        !query ||
        String(product.name || "").toLowerCase().includes(query) ||
        String(product.category || "").toLowerCase().includes(query) ||
        String(product.weight || "").toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [products, category, searchQuery]);

  const handleCategorySelect = (selectedCategory) => {
    if (selectedCategory === "All Products") {
      setSearchParams({});
    } else {
      setSearchParams({ category: selectedCategory });
    }
  };

  const updateQuantity = (productName, change) => {
    setQuantities((prev) => ({
      ...prev,
      [productName]: Math.max(
        0,
        (prev[productName] ?? 0) + change
      )
    }));
  };

  const handleAddToCart = (product) => {
    const quantity = quantities[product.name] ?? 0;

    if (quantity <= 0) return;

    addToCart(product, quantity);
    setAddedMessage(`${product.name} (${quantity}) added to cart.`);
    setTimeout(() => setAddedMessage(""), 2500);
  };

  const handleBuyNow = (product) => {
    const quantity = quantities[product.name] ?? 0;

    if (quantity <= 0) return;

    addToCart(product, quantity);
    navigate("/checkout");
  };

  return (
    <>
      <Navbar />

      <section className="products-page">
        <div className="container">
          <div className="section-heading">
            <span>NM PREMIUM COLLECTION</span>
            <h2>{category}</h2>
            <p>
              Explore our carefully selected collection of
              premium quality products.
            </p>
          </div>

          {!loading && !error && products.length > 0 && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                marginBottom: "28px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "10px",
                  justifyContent: "center",
                }}
              >
                {categories.map((cat) => {
                  const isActive =
                    cat.toLowerCase() === category.toLowerCase();
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategorySelect(cat)}
                      style={{
                        padding: "9px 16px",
                        borderRadius: "20px",
                        border: "1px solid #D8E3D5",
                        background: isActive ? "#173D2B" : "#FFFFFF",
                        color: isActive ? "#FFD477" : "#24352A",
                        fontWeight: "700",
                        fontSize: "13px",
                        cursor: "pointer",
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div style={{ maxWidth: "460px", width: "100%", margin: "0 auto" }}>
                <input
                  type="search"
                  placeholder="Search dry fruits, spices, nuts or seeds..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  aria-label="Search products"
                  style={{
                    width: "100%",
                    height: "44px",
                    padding: "0 15px",
                    borderRadius: "8px",
                    border: "1px solid #D8E3D5",
                    background: "#FFFFFF",
                    color: "#24352A",
                    fontSize: "14px",
                    outline: "none",
                  }}
                />
              </div>
            </div>
          )}

          {addedMessage && (
            <p
              style={{
                maxWidth: "460px",
                margin: "0 auto 22px",
                padding: "11px 15px",
                borderRadius: "7px",
                background: "#E2F3E5",
                color: "#24743B",
                border: "1px solid #C6E7CC",
                textAlign: "center",
                fontWeight: "600",
                fontSize: "13px",
              }}
            >
              {addedMessage}
            </p>
          )}

          {loading && <p>Loading products...</p>}

          {error && <p>{error}</p>}

          {!loading && !error && filteredProducts.length === 0 && (
            <p>No products found in this category.</p>
          )}

          {!loading && !error && filteredProducts.length > 0 && (
            <div className="product-grid">
              {filteredProducts.map((product) => {
                const quantity = quantities[product.name] ?? 0;

                return (
                  <div className="product-card" key={product.id}>
                    <div className="product-image">
                      {product.image && (
                        <img src={product.image} alt={product.name} />
                      )}
                    </div>

                    <div className="product-info">
                      <h3>{product.name}</h3>
                      <p>{product.weight}</p>

                      <strong className="product-price">
                        ₹{product.price}
                      </strong>

                      <div className="quantity-selector">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.name, -1)}
                          disabled={quantity === 0}
                          aria-label={`Decrease ${product.name} quantity`}
                        >
                          −
                        </button>

                        <span>{quantity}</span>

                        <button
                          type="button"
                          onClick={() => updateQuantity(product.name, 1)}
                          aria-label={`Increase ${product.name} quantity`}
                        >
                          +
                        </button>
                      </div>

                      <div className="product-action-buttons">
                        <button
                          type="button"
                          className="add-to-cart-btn"
                          onClick={() => handleAddToCart(product)}
                          disabled={quantity === 0}
                        >
                          Add to Cart
                        </button>

                        <button
                          type="button"
                          className="buy-now-btn"
                          onClick={() => handleBuyNow(product)}
                          disabled={quantity === 0}
                        >
                          Buy Now
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Products;
