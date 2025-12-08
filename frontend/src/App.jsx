import React from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";

export default function App() {
  const navigate = useNavigate();

  const isLoggedIn = !!localStorage.getItem("token"); // check login status

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logged out successfully!");
    navigate("/"); // redirect to login
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Timesheet App</h1>

      <nav>
        {/* Show links only if user NOT logged in */}
        {!isLoggedIn && (
          <>
            <Link to="/">Login</Link> |{" "}
            <Link to="/register">Register</Link>
          </>
        )}

        {/* Show protected route links only if user IS logged in */}
        {isLoggedIn && (
          <>
            <Link to="/manager">Manager</Link> |{" "}
            <button onClick={handleLogout} style={{ cursor: "pointer" }}>
              Logout
            </button>
          </>
        )}
      </nav>

      <hr />
      <Outlet />
    </div>
  );
}
