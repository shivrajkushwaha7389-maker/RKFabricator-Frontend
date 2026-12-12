
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/AdminLogin.css";

const API = `${import.meta.env.VITE_API_URL}/api/admin`;

function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      // Step 1: Admin Login
      const response = await fetch(`${API}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({
          username,
          password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Invalid Username or Password!");
        return;
      }

      // Step 2: Verify Backend Session
      const checkResponse = await fetch(`${API}/check-session`, {
        method: "GET",
        credentials: "include",
        cache: "no-store"
      });

      const sessionData = await checkResponse.json();

      if (checkResponse.ok && sessionData.authenticated === true) {
        sessionStorage.setItem("adminLoggedIn", "true");
        navigate("/admin/dashboard", { replace: true });
      } else {
        setError(
          "Login successful, but backend session is not active. Please check browser cookies."
        );
      }

    } catch (error) {
      console.error("Admin login error:", error);
      setError("Unable to connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-box">

        <h2>RK FABRICATOR</h2>
        <h3>Admin Login</h3>
        <p>Login to manage your website</p>

        <form onSubmit={handleLogin}>

          <input
            id="username"
            name="username"
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            id="password"
            name="password"
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p className="admin-error">{error}</p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Please Wait..." : "Login"}
          </button>

        </form>

        <button
          className="back-home"
          type="button"
          onClick={() => navigate("/")}
        >
          Back to Website
        </button>

      </div>
    </div>
  );
}

export default AdminLogin;
