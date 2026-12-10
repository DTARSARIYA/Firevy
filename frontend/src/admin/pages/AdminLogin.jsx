
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { ArrowUpRight, LockKeyhole } from "lucide-react";
import "../styles/Admin.css";

const API_URL = "http://localhost:5000/api";

export default function AdminLogin() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success || !data.token) {
        throw new Error(
          data.message || "Invalid email or password."
        );
      }

      // Remove old persistent authentication
      localStorage.removeItem("firevy_admin_token");
      localStorage.removeItem("firevy_admin");

      // Save authentication only in this browser tab
      sessionStorage.setItem(
        "firevy_admin_token",
        data.token
      );

      sessionStorage.setItem(
        "firevy_admin",
        JSON.stringify(data.admin || {})
      );

      // Redirect to originally requested admin page
      const destination = location.state?.from?.pathname;

      if (destination?.startsWith("/admin") &&
          destination !== "/admin/login") {
        navigate(destination, { replace: true });
      } else {
        navigate("/admin/dashboard", { replace: true });
      }
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to server. Please check your backend."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-app admin-login-page">
      <section className="admin-login-visual">
        <div className="admin-login-brand">
          FIREVY<span>.</span>
        </div>

        <div className="admin-login-visual-content">
          <div className="admin-login-eyebrow">
            FIREVY STUDIO / ADMINISTRATION
          </div>

          <h1>
            Create.
            <br />
            Manage.
            <br />
            <span>Elevate.</span>
          </h1>

          <p>
            Your creative workspace starts here.
            Manage projects, content and enquiries
            from one central dashboard.
          </p>
        </div>

        <div className="admin-login-visual-footer">
          © {new Date().getFullYear()} FIREVY STUDIO.
          ALL RIGHTS RESERVED.
        </div>
      </section>

      <section className="admin-login-form-area">
        <div className="admin-login-card">
          <div className="admin-login-mobile-brand">
            FIREVY<span>.</span>
          </div>

          <div
            style={{
              width: 46,
              height: 46,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 28,
              borderRadius: 9,
              color: "#ff6b35",
              background: "#fff0e9",
            }}
          >
            <LockKeyhole size={21} />
          </div>

          <h1>Welcome back.</h1>

          <p>
            Enter your administrator credentials
            to access your workspace.
          </p>

          <form onSubmit={handleLogin}>
            <div className="admin-field">
              <label htmlFor="admin-email">
                EMAIL ADDRESS
              </label>

              <input
                id="admin-email"
                type="email"
                placeholder="admin@firevy.co"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                required
              />
            </div>

            <div className="admin-field">
              <label htmlFor="admin-password">
                PASSWORD
              </label>

              <input
                id="admin-password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            {error && (
              <div className="admin-login-error">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="admin-primary-btn"
              disabled={loading}
            >
              {loading
                ? "Signing In..."
                : "Sign In To Dashboard"}

              {!loading && (
                <ArrowUpRight
                  size={17}
                  style={{
                    verticalAlign: "middle",
                    marginLeft: 8,
                  }}
                />
              )}
            </button>
          </form>

          <p
            style={{
              marginTop: 28,
              marginBottom: 0,
              color: "#aaa",
              fontSize: 11,
              textAlign: "center",
            }}
          >
            Protected administrator access · Firevy Studio
          </p>
        </div>
      </section>
    </div>
  );
}
