import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import "../../styles/ServiceCursor.css";

/* Areas that swap the native arrow for the blue arrow bubble. */
const TRIGGER_SELECTORS = [
  // Home page services section
  ".services-section",
  ".service-card",
  // Services page editorial rows & groups
  ".sp-expertise",
  ".sp-service-row",
  ".sp-group-left",
  ".sp-group-stage",
  ".sp-hero-devicons",
  ".sp-process-section",
  ".sp-closing-inner",
].join(",");

/* Items that get the enlarged bubble. */
const ACTIVE_SELECTORS = [
  ".service-card",
  ".sp-service-row",
  ".sp-group-left",
].join(",");

/**
 * MadeByShape-style arrow cursor: while the pointer sits on the services
 * content the native cursor is hidden and a blue arrow bubble follows it.
 * Desktop (fine pointer) only.
 */
export default function ServiceCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return undefined;
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;

    const root = cursor;
    const bubble = root.querySelector(".svc-cursor-bubble");
    const html = document.documentElement;

    const xTo = gsap.quickTo(root, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(root, "y", { duration: 0.35, ease: "power3.out" });

    let visible = false;
    let active = false;

    const setVisible = (next) => {
      if (next === visible) return;
      visible = next;
      html.classList.toggle("svc-hide-cursor", next);
      gsap.to(root, {
        autoAlpha: next ? 1 : 0,
        scale: next ? 1 : 0.6,
        duration: 0.22,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const setActive = (next) => {
      if (next === active || !bubble) return;
      active = next;
      gsap.to(bubble, {
        scale: next ? 1.16 : 1,
        duration: 0.3,
        ease: "back.out(2)",
        overwrite: "auto",
      });
    };

    const onMove = (event) => {
      xTo(event.clientX);
      yTo(event.clientY);

      const target = event.target instanceof Element ? event.target : null;
      const overTrigger = !!target?.closest(TRIGGER_SELECTORS);

      setVisible(overTrigger);
      setActive(overTrigger && !!target.closest(ACTIVE_SELECTORS));
    };

    const onLeave = () => {
      setVisible(false);
      setActive(false);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
      html.classList.remove("svc-hide-cursor");
      gsap.killTweensOf(root);
      if (bubble) gsap.killTweensOf(bubble);
    };
  }, []);

  return (
    <div className="svc-cursor" ref={cursorRef} aria-hidden="true">
      <span className="svc-cursor-bubble">
        <ArrowUpRight size={18} strokeWidth={2.4} />
      </span>
    </div>
  );
}
