import { useEffect } from "react";
import { useLocation } from "react-router";

/**
 * Scrolls to the matching hash anchor or top of page on route changes,
 * using Lenis when active.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const lenis = window.__lenis;
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        if (lenis) {
          lenis.scrollTo(target);
        } else {
          target.scrollIntoView({ behavior: "smooth" });
        }
        return;
      }
    }
    if (lenis) {
      lenis.resize();
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  return null;
}
