
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  ShoppingBag,
  Headphones,
  ArrowRight,
} from "lucide-react";

function Chatbot() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Welcome to NM Dry Fruits & Masala Merchant! 👋",
    },
    {
      sender: "bot",
      text: "I'm your shopping assistant. I can help you explore products, place orders and understand our shopping process. What would you like to know?",
    },
  ]);

  const getReply = (question) => {
    const q = question.toLowerCase();

    if (q.includes("hello") || q.includes("hi") || q.includes("hey")) {
      return "Hello! 😊 Welcome to NM. How can I help you with your shopping today?";
    }

    if (
      q.includes("almond") ||
      q.includes("cashew") ||
      q.includes("pistachio") ||
      q.includes("walnut") ||
      q.includes("dry fruit")
    ) {
      return "We have a Dry Fruits collection for you! Visit our Products page to see the available products and their current prices.";
    }

    if (
      q.includes("spice") ||
      q.includes("masala") ||
      q.includes("turmeric") ||
      q.includes("pepper") ||
      q.includes("chilli")
    ) {
      return "Explore our Authentic Spices collection! You can view available products, weights and prices on our Products page.";
    }

    if (q.includes("syrup")) {
      return "You can explore our Syrups collection on the Products page.";
    }

    if (q.includes("seed")) {
      return "You can find our available Seeds in the Products section.";
    }

    if (
      q.includes("order") ||
      q.includes("buy") ||
      q.includes("purchase") ||
      q.includes("checkout")
    ) {
      return "Placing an order is easy! 1. Browse Products. 2. Add items to your cart. 3. Open your Cart. 4. Continue to Checkout and complete your order.";
    }

    if (q.includes("track") || q.includes("status")) {
      return "You can check your order information by logging in and opening the My Orders section.";
    }

    if (q.includes("payment") || q.includes("pay")) {
      return "You can complete payment through the payment option provided during Checkout. Please follow the instructions displayed there.";
    }

    if (
      q.includes("login") ||
      q.includes("account") ||
      q.includes("register") ||
      q.includes("password")
    ) {
      return "You can register for a new account or log in to your existing account. If you forget your password, use the Forgot Password option on the Login page.";
    }

    if (
      q.includes("contact") ||
      q.includes("support") ||
      q.includes("human") ||
      q.includes("help")
    ) {
      return "We're happy to help! Visit our Contact page to find the available contact information.";
    }

    if (q.includes("delivery") || q.includes("shipping")) {
      return "For delivery and shipping information, please contact our team through the Contact page.";
    }

    if (q.includes("thank")) {
      return "You're most welcome! Thank you for shopping with NM. 🌿";
    }

    return "I'm sorry, I don't have that information yet. Please explore our Products page or contact our team for further assistance.";
  };

  const sendMessage = (text = message) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setMessages((previous) => [
      ...previous,
      { sender: "user", text: trimmed },
      { sender: "bot", text: getReply(trimmed) },
    ]);

    setMessage("");
  };

  const quickQuestions = [
    "Explore products",
    "How to place an order?",
    "Payment options",
    "Track my order",
  ];

  const handleQuickQuestion = (question) => {
    if (question === "Explore products") {
      navigate("/products");
      setIsOpen(false);
      return;
    }
    sendMessage(question);
  };

  return (
    <div className="nm-chatbot">
      {isOpen && (
        <section className="nm-chat-window">
          <header className="nm-chat-header">
            <div className="nm-chat-brand">
              <div className="nm-chat-logo">NM</div>
              <div>
                <h3>NM Shopping Assistant</h3>
                <p>
                  <span className="nm-online-dot"></span>
                  Online assistant
                </p>
              </div>
            </div>

            <button
              className="nm-chat-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              <X size={21} />
            </button>
          </header>

          <div className="nm-chat-welcome">
            <div className="nm-chat-welcome-icon">
              <Sparkles size={18} />
            </div>
            <div>
              <strong>How can we help you?</strong>
              <span>Ask us anything about shopping at NM.</span>
            </div>
          </div>

          <div className="nm-chat-messages">
            <div className="nm-chat-day">TODAY</div>

            {messages.map((item, index) => (
              <div
                key={index}
                className={`nm-chat-row ${item.sender}`}
              >
                {item.sender === "bot" && (
                  <div className="nm-chat-avatar">NM</div>
                )}

                <div className={`nm-chat-bubble ${item.sender}`}>
                  {item.text}
                </div>
              </div>
            ))}

            {messages.length === 2 && (
              <div className="nm-chat-quick">
                <span>QUICK QUESTIONS</span>
                {quickQuestions.map((question) => (
                  <button
                    key={question}
                    onClick={() => handleQuickQuestion(question)}
                  >
                    {question}
                    <ArrowRight size={14} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="nm-chat-footer">
            <form
              className="nm-chat-input-area"
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage();
              }}
            >
              <input
                type="text"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Type your message..."
                aria-label="Type your message"
              />

              <button
                type="submit"
                disabled={!message.trim()}
                aria-label="Send message"
              >
                <Send size={18} />
              </button>
            </form>

            <p className="nm-chat-disclaimer">
              NM automated shopping assistant
            </p>
          </div>
        </section>
      )}

      <button
        className={`nm-chat-launcher ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? (
          <X size={25} />
        ) : (
          <>
            <MessageCircle size={25} />
            <span className="nm-chat-launcher-dot"></span>
          </>
        )}
      </button>
    </div>
  );
}

export default Chatbot;
