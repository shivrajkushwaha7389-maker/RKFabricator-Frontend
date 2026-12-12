
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/AdminDashboard.css";
import "../../styles/ManageFeedback.css";

function ManageFeedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

const API = `${import.meta.env.VITE_API_URL}/api/admin/feedback`;

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API, {
        method: "GET",
        credentials: "include"
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();
      setFeedbacks(Array.isArray(data) ? data : []);

    } catch (err) {
      console.error("Feedback loading error:", err);
      setError("Feedback load nahi ho raha. Login session ya backend API check karo.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const approveFeedback = async (id) => {
    try {
      const response = await fetch(`${API}/approve/${id}`, {
        method: "PUT",
        credentials: "include"
      });

      if (!response.ok) {
        throw new Error(`Approval Error: ${response.status}`);
      }

      alert("Feedback approved successfully!");
      fetchFeedbacks();

    } catch (err) {
      console.error(err);
      alert("Feedback approve nahi hua!");
    }
  };

  const deleteFeedback = async (id) => {
    if (!window.confirm("Are you sure you want to delete this feedback?")) {
      return;
    }

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
        credentials: "include"
      });

      if (!response.ok) {
        throw new Error(`Delete Error: ${response.status}`);
      }

      alert("Feedback deleted successfully!");
      fetchFeedbacks();

    } catch (err) {
      console.error(err);
      alert("Feedback delete nahi hua!");
    }
  };

  const approvedCount = feedbacks.filter(
    (f) => f.isApproved === true
  ).length;

  const pendingCount = feedbacks.length - approvedCount;

  return (
    <div className="admin-dashboard">

      <aside className="admin-sidebar">
        <h2>RK FABRICATOR</h2>

        <Link to="/admin/profile">Profile</Link>
        <Link to="/admin/dashboard">Dashboard</Link>
        <Link to="/admin/requests">Manage Requests</Link>
        <Link to="/admin/feedback" className="active">
          Manage Feedback
        </Link>
        <Link to="/admin/projects">Manage Projects</Link>

        <Link
          to="/admin/login"
          className="admin-logout"
          onClick={() => sessionStorage.removeItem("adminLoggedIn")}
        >
          Logout
        </Link>
      </aside>

      <main className="admin-main manage-feedback">

        <div className="feedback-heading">
          <div>
            <h1>Manage Feedback</h1>
            <p>Manage customer reviews and feedback</p>
          </div>

          <button onClick={fetchFeedbacks}>
            Refresh
          </button>
        </div>

        <div className="feedback-stats">
          <div className="feedback-stat">
            <h3>Total Feedback</h3>
            <h2>{feedbacks.length}</h2>
          </div>

          <div className="feedback-stat">
            <h3>Approved</h3>
            <h2>{approvedCount}</h2>
          </div>

          <div className="feedback-stat">
            <h3>Pending</h3>
            <h2>{pendingCount}</h2>
          </div>
        </div>

        <div className="feedback-table-container">
          <h2>Customer Feedback</h2>

          {loading ? (
            <p className="feedback-message">Loading feedback...</p>
          ) : error ? (
            <p className="feedback-error">{error}</p>
          ) : feedbacks.length === 0 ? (
            <p className="feedback-message">No feedback available.</p>
          ) : (
            <div className="feedback-table-scroll">
              <table className="feedback-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Customer</th>
                    <th>Rating</th>
                    <th>Comment</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {feedbacks.map((feedback) => {
                    const rating = Math.max(
                      0,
                      Math.min(5, Number(feedback.rating) || 0)
                    );

                    return (
                      <tr key={feedback.id}>
                        <td>{feedback.id}</td>
                        <td>{feedback.customerName}</td>

                        <td className="feedback-stars">
                          {"★".repeat(rating)}
                          {"☆".repeat(5 - rating)}
                        </td>

                        <td>{feedback.comment}</td>

                        <td>
                          <span className={
                            feedback.isApproved
                              ? "status-approved"
                              : "status-pending"
                          }>
                            {feedback.isApproved ? "Approved" : "Pending"}
                          </span>
                        </td>

                        <td className="feedback-actions">
                          {!feedback.isApproved && (
                            <button
                              className="approve-btn"
                              onClick={() => approveFeedback(feedback.id)}
                            >
                              Approve
                            </button>
                          )}

                          <button
                            className="delete-btn"
                            onClick={() => deleteFeedback(feedback.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default ManageFeedback;
