import React, { useEffect, useState } from "react";
import { Outlet } from "react-router";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "./Header";
import Footer from "./Footer";
import ScrollToTop from "../common/ScrollToTop";
import ShapeCursor from "../common/ShapeCursor";
import FirevyLoader from "../common/FirevyLoader";
import {
  GooeySvgFilters,
  StickyContactBadge,
} from "../common/ShapePrimitives";

/**
 * Shared page shell rendering MadeByShape-matched fixed header,
 * Lenis smooth scrolling synced with GSAP ScrollTrigger,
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

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return undefined;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      anchors: true,
    });

    window.__lenis = lenis;
    if (window.__loaderActive) {
      lenis.stop();
    }
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const resizeObserver = new ResizeObserver(() => {
      lenis.resize();
    });
    resizeObserver.observe(document.body);

    return () => {
      resizeObserver.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
      if (window.__lenis === lenis) {
        delete window.__lenis;
      }
    };
  }, []);

  return (
    <div className="mbs-site-shell">
      <FirevyLoader />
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
