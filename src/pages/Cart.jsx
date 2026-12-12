
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";


function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();

  return (
    <>
      <Navbar />

      <section className="products-page cart-page">
        <div className="container">

          <div className="section-heading">
            <span>YOUR NM SELECTION</span>
            <h2>Shopping Cart</h2>
            <p>Review your selected dry fruits, nuts, seeds and spices.</p>
          </div>

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <h3>Your shopping bag is empty!</h3>
              <p>Discover our premium collection and add your favourites.</p>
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
                Shop Collection →
              </Link>
            </div>
          ) : (
            <div className="cart-container">

              <div className="cart-items">
                {cartItems.map((item) => (
                  <div className="cart-item" key={item.name}>

                    <img
                      src={item.image}
                      alt={item.name}
                    />

                    <div className="cart-item-details">
                      <h3>{item.name}</h3>
                      <p>{item.weight}</p>
                      <strong>₹{item.price}</strong>

                      <div className="cart-quantity">
                        <button
                          onClick={() =>
                            updateQuantity(item.name, item.quantity - 1)
                          }
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() =>
                            updateQuantity(item.name, item.quantity + 1)
                          }
                        >
                          +
                        </button>
                      </div>

                      <button
                        className="remove-cart-btn"
                        onClick={() => removeFromCart(item.name)}
                      >
                        Remove
                      </button>
                    </div>

                    <strong className="cart-item-total">
                      ₹{item.price * item.quantity}
                    </strong>

                  </div>
                ))}
              </div>

              <div className="cart-summary">
  <h3>Order Summary</h3>

  <div className="cart-total-row">
    <span>Total Items</span>
    <strong>
      {cartItems.reduce((total, item) => total + item.quantity, 0)}
    </strong>
  </div>

  <div className="cart-total-row">
    <span>Subtotal</span>
    <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
  </div>

                <div className="cart-total-row">
                  <span>Delivery</span>
                  <strong>Calculated at checkout</strong>
                </div>

                <div className="cart-total-row grand-total">
                  <span>Total</span>
                  <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
                </div>

                <Link to="/checkout" className="checkout-btn">
  Proceed to Checkout →
</Link>

<Link to="/products" className="continue-shopping-btn">
  Continue Shopping
</Link>
              </div>

            </div>
          )}

        </div>
      </section>

      <Footer />
    </>
  );
}

export default Cart;
