import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, Play } from "lucide-react";

/**
 * Global SVG filters matching MadeByShape's gooey headline cutouts (#goo)
 * and liquid pill-to-circle button joins (#buttonFilter).
 */
export function GooeySvgFilters() {
  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }}
    >
      <defs>
        <filter id="goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
        <filter id="buttonFilter">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
            result="buttonFilter"
          />
          <feComposite in="SourceGraphic" in2="buttonFilter" operator="atop" />
        </filter>
      </defs>
    </svg>
  );
}

/**
 * Concave inverted corner fillet SVG used on MadeByShape cutouts.
 * position: "tl" | "tr" | "bl" | "br"
 */
export function InvertedCorner({ position = "tl", className = "" }) {
  const path =
    position === "tr" || position === "br"
      ? "M98.1 0h1.9v51.9h-1.9c0-27.6-22.4-50-50-50V0h50z"
      : "M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z";

  return (
    <svg
      className={`mbs-inv-corner mbs-inv-${position} ${className}`}
      viewBox="0 0 100 100"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

/**
 * MadeByShape liquid-merged pill + trailing arrow/play circle button.
 * variant: "lime" | "dark" | "light"
 * icon: "arrow" | "play"
 */
export function GooeyButton({
  to,
  href,
  onClick,
  children,
  variant = "lime",
  icon = "arrow",
  type = "button",
  className = "",
  target,
  rel,
}) {
  const IconComp = icon === "play" ? Play : ArrowUpRight;

  const inner = (
    <>
      <span className="mbs-goo-pill">{children}</span>
      <span className="mbs-goo-circle" aria-hidden="true">
        <span className="mbs-goo-icons">
          <IconComp size={icon === "play" ? 13 : 15} fill={icon === "play" ? "currentColor" : "none"} />
          <IconComp size={icon === "play" ? 13 : 15} fill={icon === "play" ? "currentColor" : "none"} />
        </span>
      </span>
    </>
  );

  const classes = `mbs-goo-btn mbs-goo-${variant} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={classes}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={classes}
        target={target}
        rel={rel}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}

/**
 * Floating bottom-right sticky lime badge with circular SVG text & eyes emoji,
 * visible between 33vh from top and 1000px from page bottom.
 */
export function StickyContactBadge() {
  const [visible, setVisible] = useState(false);
  const [scrollDeg, setScrollDeg] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const fromBottom = docHeight - (y + winHeight);

      setVisible(y > winHeight * 0.33 && fromBottom > 900);
      setScrollDeg(y / 10);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <Link
      to="/contact"
      aria-label="Start a project with Firevy"
      className={`mbs-sticky-badge ${visible ? "is-visible" : ""}`}
    >
      <span
        className="mbs-sticky-badge-ring"
        style={{ transform: `rotate(${scrollDeg}deg)` }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 120 120" className="mbs-sticky-badge-svg">
          <defs>
            <path
              id="mbs-badge-circle"
              d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
            />
          </defs>
          <text>
            <textPath href="#mbs-badge-circle" startOffset="0%">
              Let&apos;s talk websites • Let&apos;s talk software • Let&apos;s talk AI •
            </textPath>
          </text>
        </svg>
      </span>
      <span className="mbs-sticky-badge-eyes" aria-hidden="true">
        👀
      </span>
    </Link>
  );
}
