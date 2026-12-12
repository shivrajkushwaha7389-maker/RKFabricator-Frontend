
import { Link } from "react-router-dom";
import "../../styles/AdminDashboard.css";

function AdminDashboard() {
  return (
    <div className="admin-dashboard">

      <aside className="admin-sidebar">
        <h2>RK FABRICATOR</h2>
        <Link to="/admin/profile">Profile</Link>
        <Link to="/admin/dashboard" className="active">Dashboard</Link>
        <Link to="/admin/requests">Manage Requests</Link>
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
