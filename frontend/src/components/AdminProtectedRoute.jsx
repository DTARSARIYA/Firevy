
import React from "react";
import { Navigate, Outlet, useLocation } from "react-router";

export default function AdminProtectedRoute() {
  const location = useLocation();

  // Read authentication token from current browser tab
  const token = sessionStorage.getItem("firevy_admin_token");

  // No token means admin is not authenticated in this tab
  if (!token) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return <Outlet />;
}
