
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
if (response.ok) {
  const checkResponse = await fetch(`${API}/check-session`, {
    method: "GET",
    credentials: "include"
  });

  if (checkResponse.ok) {
    sessionStorage.setItem("adminLoggedIn", "true");
    navigate("/admin/dashboard");
  } else {
    setError("Login successful, but session could not be verified.");
  }
} else {
  setError(data.message || "Invalid Username or Password!");
}

    } catch (err) {
      setError("We're unable to sign you in right now. Please try again in a moment.");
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
          onClick={() => navigate("/")}
        >
          Back to Website
        </button>

      </div>
    </div>
  );
}

export default AdminLogin;
