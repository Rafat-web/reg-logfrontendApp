
import { useState } from "react";
import {
  MapPin,
  Mail,
  Clock,
  Send,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const OWNER_EMAIL = "rafatkousar2003@gmail.com";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (event) => {
    setForm((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Customer Enquiry - ${form.name}`
    );

    const body = encodeURIComponent(
      `New Customer Enquiry

Customer Name: ${form.name}
Customer Email: ${form.email}
Mobile Number: ${form.phone}

Message:
${form.message}
`
    );

    const mailtoLink =
      `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`;

    window.location.href = mailtoLink;
  };

  return (
    <>
      <Navbar />

      <section className="checkout-page">
        <div className="container">

          <div className="section-heading">
            <span>GET IN TOUCH</span>
            <h2>Contact Us</h2>
            <p>
              Questions about bulk orders, product availability,
              or your delivery? We are happy to help.
            </p>
          </div>

          <div className="checkout-container">

            {/* CONTACT FORM */}
            <form
              className="checkout-form"
              onSubmit={handleSubmit}
            >
              <h3>Send Us a Message</h3>

              <label htmlFor="contactName">
                Full Name
              </label>

              <input
                id="contactName"
                name="name"
                type="text"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                minLength={3}
                required
              />

              <label htmlFor="contactEmail">
                Email Address
              </label>

              <input
                id="contactEmail"
                name="email"
                type="email"
                placeholder="Enter your email address"
                value={form.email}
                onChange={handleChange}
                required
              />

              <label htmlFor="contactPhone">
                Mobile Number
              </label>

              <input
                id="contactPhone"
                name="phone"
                type="tel"
                placeholder="Enter 10-digit mobile number"
                pattern="[0-9]{10}"
                maxLength={10}
                value={form.phone}
                onChange={handleChange}
                required
              />

              <label htmlFor="contactMessage">
                Message
              </label>

              <textarea
                id="contactMessage"
                name="message"
                placeholder="Write your question or order enquiry..."
                rows={5}
                value={form.message}
                onChange={handleChange}
                minLength={10}
                required
              />

              <button
                type="submit"
                className="checkout-btn"
              >
                <Send size={17} />
                Send Message
              </button>

              <p style={{
                fontSize: "12px",
                color: "#777",
                marginTop: "12px",
              }}>
                Your email application will open with your
                enquiry addressed to our store owner.
              </p>
            </form>

            {/* STORE INFORMATION */}
            <div className="checkout-summary">
              <h3>Store Information</h3>

              <div className="checkout-product">
                <div>
                  <strong style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}>
                    <MapPin size={17} color="#C7472C" />
                    Location
                  </strong>

                  <p>India</p>
                </div>
              </div>

              <div className="checkout-product">
                <div>
                  <strong style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}>
                    <Mail size={17} color="#C7472C" />
                    Owner Email
                  </strong>

                  <p>
                    <a
                      href={`mailto:${OWNER_EMAIL}`}
                      style={{
                        color: "#173D2B",
                        fontWeight: "600",
                        textDecoration: "none",
                      }}
                    >
                      {OWNER_EMAIL}
                    </a>
                  </p>
                </div>
              </div>

              <div className="checkout-product">
                <div>
                  <strong style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}>
                    <Clock size={17} color="#C7472C" />
                    Business Hours
                  </strong>

                  <p>
                    Monday – Saturday:
                    <br />
                    9:30 AM – 8:00 PM
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Contact;
