import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";

/**
 * MadeByShape-style lime circular cursor follower on [data-cursor] targets.
 * Hidden on coarse pointers (touch devices).
 */
export default function ShapeCursor() {
  const cursorRef = useRef(null);
  const [cursorMode, setCursorMode] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return undefined;

    const el = cursorRef.current;
    if (!el) return undefined;

    let rafId = 0;
    let targetX = -120;
    let targetY = -120;
    let currentX = -120;
    let currentY = -120;

    const tick = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const trigger = e.target?.closest?.("[data-cursor]");
      if (trigger) {
        setCursorMode(trigger.getAttribute("data-cursor") || "arrow");
      } else {
        setCursorMode(null);
      }
    };

    const onLeave = () => {
      setVisible(false);
      setCursorMode(null);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`mbs-custom-cursor ${cursorMode ? "is-active" : ""} ${
        visible ? "is-visible" : ""
      }`}
    >
      <span className="mbs-custom-cursor-inner">
        {cursorMode === "play" ? (
          <Play size={24} fill="currentColor" />
        ) : cursorMode === "close" ? (
          <X size={24} />
        ) : (
          <ArrowUpRight size={28} strokeWidth={1.35} />
        )}
      </span>
    </div>
  );
}
