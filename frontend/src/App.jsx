
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router";

import Layout from "./components/layout/Layout";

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

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>

          {/* HOME */}
          <Route path="/" element={<HomePage />} />

          {/* SERVICES */}
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServicesPage />} />

          {/* WORK */}
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:slug" element={<WorkPage />} />

          {/* PORTFOLIO */}
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/:category" element={<Portfolio />} />
          <Route
            path="/portfolio/:category/:projectSlug"
            element={<Portfolio />}
          />

          {/* ABOUT */}
          <Route path="/about" element={<AboutPage />} />

          {/* PROCESS */}
          <Route path="/process" element={<ProcessPage />} />

          {/* RESOURCES & BLOG */}
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/resources/:slug" element={<ResourcesPage />} />
          <Route path="/blog" element={<BlogPage basePath="/blog" />} />
          <Route path="/blog/:slug" element={<BlogPage basePath="/blog" />} />

          {/* COMPANY */}
          <Route
            path="/company"
            element={<Navigate to="/company/about-firevy" replace />}
          />
          <Route path="/company/:slug" element={<CompanyPage />} />
          <Route
            path="/careers"
            element={<Navigate to="/company/careers" replace />}
          />

          {/* CONTACT */}
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/project-planner" element={<ProjectPlannerPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/faqs" element={<FaqsPage />} />

          {/* SOLUTION DETAILS */}
          <Route
            path="/solutions/:slug"
            element={<SolutionDetailPage />}
          />

          {/* 404 */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}
