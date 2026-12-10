
import React, { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router";

export default function AdminProtectedRoute() {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const verifyAdmin = async () => {
      const token = localStorage.getItem("firevy_admin_token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:5000/api/auth/me",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error("Authentication failed.");
        }

        localStorage.setItem(
          "firevy_admin",
          JSON.stringify(data.admin)
        );

        sessionStorage.setItem(
          "firevy_admin_logged_in",
          "true"
        );

        setAuthenticated(true);
      } catch (error) {
        localStorage.removeItem("firevy_admin_token");
        localStorage.removeItem("firevy_admin");
        sessionStorage.removeItem("firevy_admin_logged_in");

        setAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    verifyAdmin();
  }, []);

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 14,
          color: "#777",
        }}
      >
        Verifying administrator access...
      </div>
    );
  }

  if (!authenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}
