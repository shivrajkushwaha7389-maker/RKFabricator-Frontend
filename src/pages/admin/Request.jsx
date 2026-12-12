
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/AdminDashboard.css";
import "../../styles/AdminRequest.css";

function ManageRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API = `${import.meta.env.VITE_API_URL}/api/inquiries`;

  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API);

      if (!response.ok) {
        throw new Error("Unable to fetch enquiries");
      }

      const data = await response.json();
      setRequests(data);
    } catch (err) {
      setError("Unable to load customer enquiries.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(`${API}/${id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ status })
      });

      if (!response.ok) {
        throw new Error("Status update failed");
      }

      alert("Request status updated successfully!");
      fetchRequests();
    } catch (err) {
      alert("Status update failed. Please try again.");
    }
  };

  const deleteRequest = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this enquiry?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      alert("Enquiry deleted successfully!");
      fetchRequests();
    } catch (err) {
      alert("Enquiry could not be deleted.");
    }
  };

  return (
    <div className="admin-dashboard">

      {/* SAME DASHBOARD SIDEBAR */}

      <aside className="admin-sidebar">
        <h2>RK FABRICATOR</h2>

        <Link to="/admin/profile">Profile</Link>
        <Link to="/admin/dashboard">Dashboard</Link>
        <Link to="/admin/requests" className="active">
          Manage Requests
        </Link>
        <Link to="/admin/feedback">Manage Feedback</Link>
        <Link to="/admin/projects">Manage Projects</Link>

        <Link
          to="/admin/login"
          className="admin-logout"
          onClick={() => sessionStorage.removeItem("adminLoggedIn")}
        >
          Logout
        </Link>
      </aside>

      {/* MAIN CONTENT */}

      <main className="admin-main request-admin-main">

        <div className="admin-topbar request-topbar">
          <div>
            <h1>Manage Requests</h1>
            <p>View and manage customer enquiries</p>
          </div>

          <button
            className="request-refresh-btn"
            onClick={fetchRequests}
            disabled={loading}
          >
            {loading ? "Loading..." : "↻ Refresh"}
          </button>
        </div>

        <div className="request-summary-card">
          <div>
            <span>Total Customer Enquiries</span>
            <h2>{requests.length}</h2>
          </div>
          <div className="request-summary-icon">📩</div>
        </div>

        <div className="request-content-card">
          <div className="request-section-heading">
            <div>
              <h2>Customer Enquiries</h2>
              <p>Manage all incoming customer requests here.</p>
            </div>
          </div>

          {loading && (
            <div className="request-message">
              Loading enquiries...
            </div>
          )}

          {error && (
            <div className="request-error">
              {error}
            </div>
          )}

          {!loading && !error && requests.length === 0 && (
            <div className="request-message">
              No customer enquiries found.
            </div>
          )}

          {!loading && !error && requests.length > 0 && (
            <div className="request-table-wrapper">
              <table className="request-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Customer</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Service</th>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {requests.map((item) => (
                    <tr key={item.id}>
                      <td>#{item.id}</td>
                      <td className="request-customer">
                        {item.customerName}
                      </td>
                      <td>{item.phone}</td>
                      <td>{item.email || "N/A"}</td>
                      <td>{item.serviceType || "N/A"}</td>
                      <td className="request-message-cell">
                        {item.message}
                      </td>

                      <td>
                        <select
                          className="status-select"
                          value={item.status || "PENDING"}
                          onChange={(e) =>
                            updateStatus(item.id, e.target.value)
                          }
                        >
                          <option value="PENDING">Pending</option>
                          <option value="IN_PROGRESS">In Progress</option>
                          <option value="COMPLETED">Completed</option>
                        </select>
                      </td>

                      <td>
                        <button
                          className="delete-request-btn"
                          onClick={() => deleteRequest(item.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </main>
    </div>
  );
}

export default ManageRequests;
