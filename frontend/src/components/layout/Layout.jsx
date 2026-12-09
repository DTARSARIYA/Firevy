import React, { useEffect, useState } from "react";
import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import ScrollToTop from "../common/ScrollToTop";
import ShapeCursor from "../common/ShapeCursor";
import {
  GooeySvgFilters,
  StickyContactBadge,
} from "../common/ShapePrimitives";

/**
 * Shared page shell rendering MadeByShape-matched fixed header,
 * active route content, rounded dark footer, SVG goo filters,
 * custom cursor follower, and sticky floating contact badge.
 */
export default function Layout() {
  const [isDark, setIsDark] = useState(() => {
    try {
      return (
        document.documentElement.classList.contains("dark") ||
        localStorage.getItem("firevy-theme") === "dark"
      );
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      root.dataset.theme = "dark";
      root.style.colorScheme = "dark";
    } else {
      root.classList.remove("dark");
      delete root.dataset.theme;
      root.style.colorScheme = "light";
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", isDark ? "#0e0f11" : "#ffffff");
    }
    try {
      localStorage.setItem("firevy-theme", isDark ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  return (
    <div className="mbs-site-shell">
      <GooeySvgFilters />
      <ScrollToTop />
      <Header
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />
      <main>
        <Outlet />
      </main>
      <Footer />
      <StickyContactBadge />
      <ShapeCursor />
    </div>
  );
}
