
import React from "react";
import { Link } from "react-router-dom";
import "../../styles/AdminDashboard.css";
import "../../styles/AdminProfile.css";

function AdminProfile() {
  return (
    <div className="admin-dashboard">

      {/* SAME ADMIN SIDEBAR */}

      <aside className="admin-sidebar">
        <h2>RK FABRICATOR</h2>

        <Link to="/admin/profile" className="active">Profile</Link>
        <Link to="/admin/dashboard">Dashboard</Link>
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

      {/* PROFILE CONTENT */}

      <main className="admin-main admin-profile-main">

        <div className="profile-heading">
          <div>
            <span className="profile-subtitle">ACCOUNT SETTINGS</span>
            <h1>Admin Profile</h1>
            <p>Manage your administrator information.</p>
          </div>

          <span className="profile-status">
            <span className="status-dot"></span>
            Active Admin
          </span>
        </div>

        <div className="profile-main-card">

          <div className="profile-left">
            <div className="profile-image-frame">
              <img
                src="/images/head.jpeg"
                alt="Ravi Kumar Kushwaha"
                className="admin-profile-photo"
              />
            </div>

            <h2>Ravi Kumar Kushwaha</h2>
            <p className="profile-designation">Administrator</p>

            <div className="profile-divider"></div>

            <span className="profile-company">
              RK FABRICATOR
            </span>
          </div>

          <div className="profile-right">
            <div className="profile-info-heading">
              <h2>Personal Information</h2>
              <p>Your registered administrator details</p>
            </div>

            <div className="profile-info-grid">

              <div className="profile-info-item">
                <span className="info-icon">👤</span>
                <div>
                  <small>Full Name</small>
                  <h3>Ravi Kumar Kushwaha</h3>
                </div>
              </div>

              <div className="profile-info-item">
                <span className="info-icon">💼</span>
                <div>
                  <small>Account Role</small>
                  <h3>Administrator</h3>
                </div>
              </div>

              <div className="profile-info-item">
                <span className="info-icon">📞</span>
                <div>
                  <small>Contact Number</small>
                  <h3>7974623505</h3>
                </div>
              </div>

              <div className="profile-info-item">
                <span className="info-icon">🏢</span>
                <div>
                  <small>Company</small>
                  <h3>RK Fabricator</h3>
                </div>
              </div>

              <div className="profile-info-item full-width">
                <span className="info-icon">📍</span>
                <div>
                  <small>Location</small>
                  <h3>Siddh Nagar, Sewaniya, Onkar, Bhopal</h3>
                </div>
              </div>

            </div>
          </div>

        </div>

      </main>
    </div>
  );
}

export default AdminProfile;
