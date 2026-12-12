
import { useState } from "react";
import { useLocation } from "react-router-dom";
import "../../styles/Contact.css";

function Contact() {
  const location = useLocation();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: location.state?.service || "",
    address: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitted(false);
    setError("");

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);

    // React form data ko Java Entity ke fields se match karna
    const enquiryData = {
      customerName: formData.name,
      phone: formData.phone,
      email: formData.email,
      serviceType: formData.service,
      message: `Project Address: ${formData.address || "Not provided"}\n\nProject Details: ${formData.message}`
    };

    try {
      const response = await fetch(
        "http://localhost:8080/api/inquiries",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(enquiryData)
        }
      );

      if (!response.ok) {
        throw new Error("Enquiry submission failed.");
      }

      await response.json();

      setSubmitted(true);

      setFormData({
        name: "",
        phone: "",
        email: "",
        service: "",
        address: "",
        message: ""
      });

    } catch (err) {
      console.error("Enquiry Error:", err);
      setError(
        "Unable to submit enquiry. Please check your backend connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">

      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>Let's discuss your next construction project.</p>
      </section>

      <section className="contact-container">

        <div className="contact-info">
          <h2>Get In Touch</h2>
          <p>
            Have a project in mind? Contact RK Fabricator
            for reliable construction and technical services.
          </p>

          <div className="contact-info-item">
            <span>📍</span>
            <div>
              <h3>Our Location</h3>
              <p>Siddh Nagar, Sewaniya Onkar, Bhopal, Madhya Pradesh</p>
            </div>
          </div>

          <div className="contact-info-item">
            <span>📞</span>
            <div>
              <h3>Call Us</h3>
              <p>+91 7974623505</p>
            </div>
          </div>

          <div className="contact-info-item">
            <span>✉️</span>
            <div>
              <h3>Email Us</h3>
              <p>rkfabricator@gmail.com</p>
            </div>
          </div>

          <div className="contact-info-item">
            <span>🕒</span>
            <div>
              <h3>Working Hours</h3>
              <p>Monday - Saturday</p>
            </div>
          </div>
        </div>

        <div className="contact-form-box">
          <h2>Send Your Enquiry</h2>
          <p>Fill out the form and our team will contact you.</p>

       {submitted && (
  <div className="success-message">
    <h3>✓ Enquiry Submitted Successfully!</h3>
    <p>
      Thank you for contacting RK Fabricator.
      Your project enquiry has been received successfully.
    </p>
    <p>
      Our team will contact you soon on your registered mobile number.
    </p>
  </div>
)}

          {error && (
            <div className="success-message" style={{ color: "red" }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="contact-input-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-input-group">
              <label>Mobile Number *</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter 10-digit mobile number"
                value={formData.phone}
                onChange={handleChange}
                maxLength="10"
                required
              />
            </div>

            <div className="contact-input-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="contact-input-group">
              <label>Select Service *</label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Choose a service</option>
                <option value="Building Construction">Building Construction</option>
                <option value="Road Construction / CC Road">Road Construction / CC Road</option>
                <option value="Fabrication Work">Fabrication Work</option>
                <option value="Electrical Work">Electrical Work</option>
                <option value="Plumbing Work">Plumbing Work</option>
                <option value="Lift Installation">Lift Installation</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="contact-input-group">
              <label>Project Address</label>
              <input
                type="text"
                name="address"
                placeholder="Enter project location"
                value={formData.address}
                onChange={handleChange}
              />
            </div>

            <div className="contact-input-group">
              <label>Project Details *</label>
              <textarea
                name="message"
                placeholder="Describe your project requirements..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="contact-submit-btn"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Enquiry →"}
            </button>

          </form>
        </div>

      </section>
    </div>
  );
}

export default Contact;
