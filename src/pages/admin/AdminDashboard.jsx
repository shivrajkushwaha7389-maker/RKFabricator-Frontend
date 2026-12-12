
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/AdminDashboard.css";

const API = `${import.meta.env.VITE_API_URL}/api/admin`;

function AdminDashboard() {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;

    const checkSession = async () => {
      try {
        const response = await fetch(`${API}/check-session`, {
          method: "GET",
          credentials: "include"
        });

        if (!response.ok) {
          sessionStorage.removeItem("adminLoggedIn");
          if (active) navigate("/admin/login", { replace: true });
          return;
        }

        if (active) {
          sessionStorage.setItem("adminLoggedIn", "true");
          setChecking(false);
        }

      } catch (error) {
        console.error("Session Error:", error);
        if (active) navigate("/admin/login", { replace: true });
      }
    };

    checkSession();

    return () => {
      active = false;
    };
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await fetch(`${API}/logout`, {
        method: "POST",
        credentials: "include"
      });
    } catch (error) {
      console.error("Logout error:", error);
    }

    sessionStorage.removeItem("adminLoggedIn");
    navigate("/admin/login", { replace: true });
  };

  if (checking) {
    return <div className="admin-dashboard">Checking session...</div>;
  }

  return (
    <div className="admin-dashboard">

      <aside className="admin-sidebar">
        <h2>RK FABRICATOR</h2>
        <Link to="/admin/profile">Profile</Link>
        <Link to="/admin/dashboard" className="active">Dashboard</Link>
        <Link to="/admin/requests">Manage Requests</Link>
        <Link to="/admin/feedback">Manage Feedback</Link>
        <Link to="/admin/projects">Manage Projects</Link>

        <button
          className="admin-logout"
          onClick={handleLogout}
        >
          Logout
        </button>
      </aside>

      <main className="admin-main">
        <div className="admin-topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to RK Fabricator Admin Panel</p>
          </div>
          <span>Admin</span>
        </div>

        <div className="admin-cards">
          <div className="admin-card">
            <h3>Total Enquiries</h3>
            <h1>0</h1>
          </div>

          <div className="admin-card">
            <h3>Pending Requests</h3>
            <h1>0</h1>
          </div>

          <div className="admin-card">
            <h3>Total Feedback</h3>
            <h1>0</h1>
          </div>

          <div className="admin-card">
            <h3>Total Projects</h3>
            <h1>0</h1>
          </div>
        </div>

        <div className="admin-welcome">
          <h2>Welcome, Admin!</h2>
          <p>
            Manage customer enquiries, feedback and projects
            from this dashboard.
          </p>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
