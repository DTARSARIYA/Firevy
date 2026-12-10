
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router";

import Layout from "./components/layout/Layout";

// Public Website Pages
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import WorkPage from "./pages/WorkPage";
import AboutPage from "./pages/AboutPage";
import ProcessPage from "./pages/ProcessPage";
import ResourcesPage from "./pages/ResourcesPage";
import BlogPage from "./pages/BlogPage";
import CompanyPage from "./pages/CompanyPage";
import ContactPage from "./pages/ContactPage";
import ProjectPlannerPage from "./pages/ProjectPlannerPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import FaqsPage from "./pages/FaqsPage";
import Portfolio from "./pages/Portfolio";
import SolutionDetailPage from "./pages/SolutionDetailPage";

// Admin Components
import AdminLogin from "./admin/pages/AdminLogin";
import AdminDashboard from "./admin/pages/AdminDashboard";
import AdminProjects from "./admin/pages/AdminProjects";
import AdminServices from "./admin/pages/AdminServices";
import AdminFAQ from "./admin/pages/AdminFAQ";
import AdminUsers from "./admin/pages/AdminUsers";
import AdminBlog from "./admin/pages/AdminBlog";
import AdminEnquiries from "./admin/pages/AdminEnquiries";
import AdminSettings from "./admin/pages/AdminSettings";

import AdminLayout from "./admin/layouts/AdminLayout";
import AdminProtectedRoute from "./admin/components/AdminProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ADMIN LOGIN */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        {/* PROTECTED ADMIN PANEL */}
        <Route element={<AdminProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route
              index
              element={
                <Navigate
                  to="/admin/dashboard"
                  replace
                />
              }
            />

            {/* DASHBOARD */}
            <Route
              path="dashboard"
              element={<AdminDashboard />}
            />

            {/* PROJECTS */}
            <Route
              path="projects"
              element={<AdminProjects />}
            />

            {/* SERVICES */}
            <Route
              path="services"
              element={<AdminServices />}
            />

            {/* FAQ */}
            <Route
              path="faq"
              element={<AdminFAQ />}
            />

            {/* USERS */}
            <Route
              path="users"
              element={<AdminUsers />}
            />

            {/* BLOG */}
            <Route
              path="blog"
              element={<AdminBlog />}
            />

            {/* ENQUIRIES */}
            <Route
              path="enquiries"
              element={<AdminEnquiries />}
            />

            {/* SETTINGS */}
            <Route
              path="settings"
              element={<AdminSettings />}
            />
          </Route>
        </Route>

        {/* PUBLIC FIREVY WEBSITE */}
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />

          <Route
            path="/services"
            element={<ServicesPage />}
          />
          <Route
            path="/services/:slug"
            element={<ServicesPage />}
          />

          <Route
            path="/work"
            element={<WorkPage />}
          />
          <Route
            path="/work/:slug"
            element={<WorkPage />}
          />

          <Route
            path="/portfolio"
            element={<Portfolio />}
          />
          <Route
            path="/portfolio/:category"
            element={<Portfolio />}
          />
          <Route
            path="/portfolio/:category/:projectSlug"
            element={<Portfolio />}
          />

          <Route
            path="/about"
            element={<AboutPage />}
          />
          <Route
            path="/process"
            element={<ProcessPage />}
          />

          <Route
            path="/resources"
            element={<ResourcesPage />}
          />
          <Route
            path="/resources/:slug"
            element={<ResourcesPage />}
          />

          <Route
            path="/blog"
            element={<BlogPage basePath="/blog" />}
          />
          <Route
            path="/blog/:slug"
            element={<BlogPage basePath="/blog" />}
          />

          {/* COMPANY PAGES */}
          <Route
            path="/company"
            element={
              <Navigate
                to="/company/about-firevy"
                replace
              />
            }
          />
          <Route
            path="/company/:slug"
            element={<CompanyPage />}
          />

          {/* CAREERS REDIRECT */}
          <Route
            path="/careers"
            element={
              <Navigate
                to="/company/careers"
                replace
              />
            }
          />

          <Route
            path="/contact"
            element={<ContactPage />}
          />

          <Route
            path="/project-planner"
            element={<ProjectPlannerPage />}
          />

          <Route
            path="/privacy-policy"
            element={<PrivacyPolicyPage />}
          />

          <Route
            path="/faqs"
            element={<FaqsPage />}
          />

          <Route
            path="/solutions/:slug"
            element={<SolutionDetailPage />}
          />

          {/* PUBLIC WEBSITE 404 */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
