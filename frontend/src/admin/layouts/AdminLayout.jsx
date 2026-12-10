
import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Users,
  MessageSquare,
  Settings,
  LogOut,
  Menu,
  X,
  Globe,
  Wrench,
  HelpCircle,
  BookOpen,
} from "lucide-react";

import "../styles/Admin.css";

const navigation = [
  {
    title: "OVERVIEW",
    items: [
      {
        name: "Dashboard",
        path: "/admin/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      {
        name: "Projects",
        path: "/admin/projects",
        icon: BriefcaseBusiness,
      },
      {
        name: "Services",
        path: "/admin/services",
        icon: Wrench,
      },
      {
        name: "FAQ",
        path: "/admin/faq",
        icon: HelpCircle,
      },
      {
        name: "Users",
        path: "/admin/users",
        icon: Users,
      },
      {
        name: "Blog",
        path: "/admin/blog",
        icon: BookOpen,
      },
      {
        name: "Enquiries",
        path: "/admin/enquiries",
        icon: MessageSquare,
      },
    ],
  },
  {
    title: "SYSTEM",
    items: [
      {
        name: "Settings",
        path: "/admin/settings",
        icon: Settings,
      },
    ],
  },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    const confirmed = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmed) return;

    localStorage.removeItem("firevy_admin_token");
    localStorage.removeItem("firevy_admin");
    sessionStorage.removeItem("firevy_admin_logged_in");

    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="admin-app admin-shell">

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="admin-mobile-overlay"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`admin-sidebar ${
          mobileOpen ? "mobile-open" : ""
        }`}
      >
        {/* Logo */}
        <div className="admin-sidebar-logo">
          FIREVY<span>.</span>
        </div>

        <div className="admin-sidebar-caption">
          ADMINISTRATION
        </div>

        {/* Navigation Groups */}
        <nav className="admin-navigation">
          {navigation.map((group) => (
            <div key={group.title}>
              <div className="admin-nav-label">
                {group.title}
              </div>

              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/admin/dashboard"}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `admin-nav-link ${
                        isActive ? "active" : ""
                      }`
                    }
                  >
                    <Icon size={18} strokeWidth={1.8} />
                    <span>{item.name}</span>
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Sidebar Bottom */}
        <div className="admin-sidebar-bottom">
          <button
            className="admin-nav-link admin-logout"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>

          <div className="admin-sidebar-footer">
            <span className="admin-online-dot" />
            Admin panel active
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">

        {/* Topbar */}
        <header className="admin-topbar">
          <div className="admin-topbar-left">

            {/* Mobile Menu */}
            <button
              className="admin-mobile-menu"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation"
            >
              {mobileOpen ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}
            </button>

            <div>
              <h1>Admin Dashboard</h1>

              <p className="admin-muted">
                Welcome back to Firevy administration.
              </p>
            </div>
          </div>

          {/* Topbar Right */}
          <div className="admin-topbar-right">

            <a
              className="admin-website-link"
              href="/"
              target="_blank"
              rel="noreferrer"
            >
              <Globe size={16} />
              <span>View Website</span>
            </a>

            <div className="admin-profile">
              <div className="admin-avatar">
                A
              </div>

              <div>
                <strong>Administrator</strong>
                <small>Super Admin</small>
              </div>
            </div>

          </div>
        </header>

        {/* Page Content */}
        <Outlet />

      </main>
    </div>
  );
}
