
import { useState, useEffect } from "react";
import "../../styles/Feedback.css";

const BASE_URL = import.meta.env.VITE_API_URL;

const PUBLIC_API = `${BASE_URL}/api/feedback/approved`;
const SUBMIT_API = `${BASE_URL}/api/admin/feedback/submit`;

function Feedback() {
  const [form, setForm] = useState({
    name: "",
    rating: "5",
    message: ""
  });

  const [reviews, setReviews] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [reviewsLoading, setReviewsLoading] = useState(true);

  // Load only approved reviews
  const loadReviews = async () => {
    try {
      setReviewsLoading(true);

      const response = await fetch(PUBLIC_API, {
        method: "GET",
        cache: "no-store"
      });

      if (!response.ok) {
        throw new Error("Unable to load reviews");
      }

      const data = await response.json();

      setReviews(Array.isArray(data) ? data : []);

    } catch (err) {
      console.error("Review loading error:", err);
    } finally {
      setReviewsLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Submit new feedback
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSubmitted(false);

    try {
      const response = await fetch(SUBMIT_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          customerName: form.name.trim(),
          rating: Number(form.rating),
          comment: form.message.trim()
        })
      });

      if (!response.ok) {
        throw new Error("Feedback submission failed");
      }

      setSubmitted(true);

      setForm({
        name: "",
        rating: "5",
        message: ""
      });

    } catch (err) {
      console.error("Feedback submission error:", err);
      setError("Feedback Not Submitted. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="feedback-page">

      <div className="feedback-heading">
        <span>YOUR OPINION MATTERS</span>
        <h1>Share Your Feedback</h1>
        <p>
          Your feedback helps RK Fabricator improve our services
          and provide better quality work.
        </p>
      </div>

      <div className="feedback-container">

        <div className="feedback-info">
          <h2>We Value Your Experience!</h2>
          <p>
            Have you worked with us? Tell us about your experience.
            Your suggestions are important to us.
          </p>

          <div className="feedback-points">
            <div>✓ Quality of Work</div>
            <div>✓ On-Time Completion</div>
            <div>✓ Customer Satisfaction</div>
            <div>✓ Service Experience</div>
          </div>
        </div>

        <div className="feedback-form-box">

          {submitted && (
            <div className="feedback-success">
              Thank you! Your feedback has been submitted successfully.
              It will appear after admin approval.
            </div>
          )}

          {error && (
            <div className="feedback-error">{error}</div>
          )}

          <h2>Give Your Feedback</h2>

          <form onSubmit={handleSubmit}>
            <label>Full Name</label>

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label>Your Rating</label>

            <select
              name="rating"
              value={form.rating}
              onChange={handleChange}
            >
              <option value="5">★★★★★ - Excellent</option>
              <option value="4">★★★★ - Very Good</option>
              <option value="3">★★★ - Good</option>
              <option value="2">★★ - Average</option>
              <option value="1">★ - Poor</option>
            </select>

            <label>Your Feedback</label>

            <textarea
              name="message"
              placeholder="Write your experience or suggestions..."
              value={form.message}
              onChange={handleChange}
              rows="5"
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Submitting..." : "Submit Feedback"}
            </button>
          </form>
        </div>

      </div>

      {/* APPROVED CUSTOMER REVIEWS */}

      <section className="customer-reviews">

        <div className="reviews-heading">
          <span>TESTIMONIALS</span>
          <h2>What Our Customers Say</h2>
          <p>Real experiences shared by our customers.</p>
        </div>

        {reviewsLoading ? (
          <p className="no-reviews">Loading reviews...</p>
        ) : reviews.length === 0 ? (
          <p className="no-reviews">
            No customer reviews available yet.
          </p>
        ) : (
          <div className="reviews-grid">

            {reviews.map((review) => (
              <div className="review-card" key={review.id}>

                <div className="review-stars">
                  {"★".repeat(review.rating || 0)}
                  {"☆".repeat(5 - (review.rating || 0))}
                </div>

                <p className="review-comment">
                  "{review.comment}"
                </p>

                <div className="review-customer">
                  <div className="review-avatar">
                    {review.customerName?.charAt(0).toUpperCase()}
                  </div>

                  <h3>{review.customerName}</h3>
                </div>

              </div>
            ))}

          </div>
        )}

      </section>

    </div>
  );
}

export default Feedback;
