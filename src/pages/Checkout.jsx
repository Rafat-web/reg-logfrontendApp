
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import {
  createPaymentOrder,
  verifyPayment,
} from "../services/orderService";

function Checkout() {
  const { cartItems, cartTotal, removeFromCart } = useCart();

  const loggedInUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("nm-user") || "null");
    } catch {
      return null;
    }
  })();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");

      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  };

  const handlePlaceOrder = async (event) => {
    event.preventDefault();

    if (loading || cartItems.length === 0) {
      return;
    }

    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);

    const orderData = {
      customerName: formData.get("customerName"),
      mobileNumber: formData.get("mobileNumber"),
      email: formData.get("email"),
      deliveryAddress: formData.get("deliveryAddress"),
      pinCode: formData.get("pinCode"),

      // Send product names and quantities only.
      // Backend retrieves actual prices from MySQL.
      items: cartItems.map((item) => ({
        productName: item.name,
        quantity: item.quantity,
      })),
    };

    try {
      const scriptLoaded = await loadRazorpayScript();

      if (!scriptLoaded) {
        throw new Error("Unable to load Razorpay checkout. Please try again.");
      }

      // Create order on backend
      const paymentOrder = await createPaymentOrder(orderData);

      const options = {
        key: paymentOrder.key,
        amount: paymentOrder.amount,
        currency: paymentOrder.currency,
        name: "NM Dry Fruits & Masala Merchant",
        description: "Purchase Payment",
        order_id: paymentOrder.razorpayOrderId,

        prefill: {
          name: paymentOrder.customerName,
          email: paymentOrder.email,
          contact: paymentOrder.mobileNumber,
        },

        theme: {
          color: "#8b5e34",
        },

        handler: async function (paymentResponse) {
          try {
            setLoading(true);
            setError("");

            // Verify payment on backend
            const verificationResponse = await verifyPayment({
              orderId: paymentOrder.orderId,
              razorpayOrderId: paymentResponse.razorpay_order_id,
              razorpayPaymentId: paymentResponse.razorpay_payment_id,
              razorpaySignature: paymentResponse.razorpay_signature,
            });

            // Clear cart only after successful verification
            cartItems.forEach((item) => {
              removeFromCart(item.name);
            });

            setOrderConfirmation(verificationResponse);

          } catch (verificationError) {
            console.error(
              "Payment verification error:",
              verificationError
            );

            setError(
              "Payment verification could not be completed. Please contact us with your payment details before trying again."
            );
          } finally {
            setLoading(false);
          }
        },

        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        setError(
          response.error?.description ||
          "Payment failed. Please try again."
        );
        setLoading(false);
      });

      razorpay.open();

      setLoading(false);

    } catch (err) {
      console.error("Checkout error:", err);

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        err.message ||
        "Unable to start checkout. Please try again."
      );

      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <section className="checkout-page">
        <div className="container">
          <div className="section-heading">
            <span>NM PREMIUM COLLECTION</span>
            <h2>Secure Checkout</h2>
            <p>Complete your details for fresh and premium delivery.</p>
          </div>

          {orderConfirmation ? (
            <div className="empty-cart">
              <h3>Thank you for your order!</h3>

              <p>{orderConfirmation.message}</p>

              <p>
                Order ID:{" "}
                <strong>{orderConfirmation.orderId}</strong>
              </p>

              <p>
                Total Amount:{" "}
                <strong>
                  ₹{Number(orderConfirmation.totalAmount).toLocaleString("en-IN")}
                </strong>
              </p>

              <p>
                Payment Status:{" "}
                <strong>{orderConfirmation.paymentStatus}</strong>
              </p>

              <p>
                Order Status:{" "}
                <strong>{orderConfirmation.orderStatus}</strong>
              </p>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="empty-cart">
              <h3>Your shopping bag is empty!</h3>
              <p>Please add products before proceeding to checkout.</p>
            </div>
          ) : (
            <div className="checkout-container">
              <form
                className="checkout-form"
                onSubmit={handlePlaceOrder}
              >
                <h3>Delivery Information</h3>

                <label>Full Name</label>
                <input
                  type="text"
                  name="customerName"
                  defaultValue={loggedInUser?.name || ""}
                  placeholder="Enter your full name"
                  minLength="3"
                  required
                />

                <label>Mobile Number</label>
                <input
                  type="tel"
                  name="mobileNumber"
                  placeholder="Enter 10-digit mobile number"
                  pattern="[0-9]{10}"
                  required
                />

                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  defaultValue={loggedInUser?.email || ""}
                  placeholder="Enter your email"
                  required
                />

                <label>Full Delivery Address</label>
                <textarea
                  name="deliveryAddress"
                  placeholder="House number, street, area, city"
                  rows="4"
                  required
                />

                <label>PIN Code</label>
                <input
                  type="text"
                  name="pinCode"
                  placeholder="Enter 6-digit PIN code"
                  pattern="[0-9]{6}"
                  required
                />

                {error && (
                  <p className="checkout-error">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="checkout-btn"
                  disabled={loading}
                >
                  {loading ? "Please wait..." : "Pay Now"}
                </button>
              </form>

              <div className="checkout-summary">
                <h3>Your Order</h3>

                {cartItems.map((item) => (
                  <div className="checkout-product" key={item.name}>
                    <div>
                      <strong>{item.name}</strong>
                      <p>
                        {item.weight} × {item.quantity}
                      </p>
                    </div>

                    <strong>
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </strong>
                  </div>
                ))}

                <div className="cart-total-row grand-total">
                  <span>Grand Total</span>
                  <strong>
                    ₹{cartTotal.toLocaleString("en-IN")}
                  </strong>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Checkout;
