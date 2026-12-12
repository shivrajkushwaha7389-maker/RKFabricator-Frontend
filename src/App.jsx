
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// User Pages
import Home from "./pages/user/Home";
import About from "./pages/user/About";
import Services from "./pages/user/Services";
import Projects from "./pages/user/Projects";
import Contact from "./pages/user/Contact";
import UserFeedback from "./pages/user/Feedback";

// Admin Pages
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProfile from "./pages/admin/AdminProfile";
import Request from "./pages/admin/Request";
import ManageFeedback from "./pages/admin/ManageFeedback";
import ManageProjects from "./pages/admin/ManageProjects";

import "./App.css";

const API = `${import.meta.env.VITE_API_URL}/api/admin`;
const IS_ADMIN_APP = import.meta.env.VITE_APP_MODE === "admin";

// User Website Layout
function UserLayout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

// Admin Protected Route
function ProtectedAdminRoute({ children }) {
  const [authenticated, setAuthenticated] = useState(null);

  useEffect(() => {
    let active = true;

    const checkSession = async () => {
      try {
        const response = await fetch(
          `${API}/check-session`,
          {
            method: "GET",
            credentials: "include"
          }
        );

        if (active) {
          setAuthenticated(response.ok);
        }
      } catch (error) {
        if (active) {
          setAuthenticated(false);
        }
      }
    };

    checkSession();

    return () => {
      active = false;
    };
  }, []);

  if (authenticated === null) {
    return <div className="admin-loading">Checking admin access...</div>;
  }

  if (!authenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

// Main App

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {IS_ADMIN_APP ? (
          <>
            <Route
              path="/"
              element={<Navigate to="/admin/login" replace />}
            />

            <Route path="/admin" element={<Navigate to="/admin/login" replace />} />

            <Route path="/admin/login" element={<AdminLogin />} />

            <Route
              path="/admin/dashboard"
              element={<ProtectedAdminRoute><AdminDashboard /></ProtectedAdminRoute>}
            />

            <Route
              path="/admin/profile"
              element={<ProtectedAdminRoute><AdminProfile /></ProtectedAdminRoute>}
            />

            <Route
              path="/admin/requests"
              element={<ProtectedAdminRoute><Request /></ProtectedAdminRoute>}
            />

            <Route
              path="/admin/feedback"
              element={<ProtectedAdminRoute><ManageFeedback /></ProtectedAdminRoute>}
            />

            <Route
              path="/admin/projects"
              element={<ProtectedAdminRoute><ManageProjects /></ProtectedAdminRoute>}
            />

            <Route path="*" element={<Navigate to="/admin/login" replace />} />
          </>
        ) : (
          <>
            <Route path="/" element={<UserLayout><Home /></UserLayout>} />
            <Route path="/about" element={<UserLayout><About /></UserLayout>} />
            <Route path="/services" element={<UserLayout><Services /></UserLayout>} />
            <Route path="/projects" element={<UserLayout><Projects /></UserLayout>} />
            <Route path="/contact" element={<UserLayout><Contact /></UserLayout>} />
            <Route path="/feedback" element={<UserLayout><UserFeedback /></UserLayout>} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        )}

      </Routes>
    </BrowserRouter>
  );
}


export default App;
