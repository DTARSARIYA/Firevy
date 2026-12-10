
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import gsap from "gsap";
import Logo from "../common/Logo";
import { GooeyButton } from "../common/ShapePrimitives";
import teamPhoto from "../../assets/about/team.jpeg";
import culturePhoto from "../../assets/about/our_culture.JPG";
import "../../styles/Header.css";

const SERVICES_MENU = [
  {
    title: "Product & UX Design",
    desc: "Research-led UX, prototypes and UI systems built for clarity.",
    to: "/services/product-ux-design",
  },
  {
    title: "Custom Software",
    desc: "Scalable SaaS platforms, ERPs and bespoke web applications.",
    to: "/services/custom-software",
  },
  {
    title: "Brand Identity",
    desc: "Distinctive visual identities, typography and brand guidelines.",
    to: "/services/brand-identity",
  },
  {
    title: "Cloud & DevOps",
    desc: "Zero-downtime AWS cloud migrations, Docker and CI/CD pipelines.",
    to: "/services/cloud-devops",
  },
  {
    title: "Web & Mobile Apps",
    desc: "High-craft web platforms and native-grade mobile applications.",
    to: "/services",
  },
];

const ABOUT_MENU = [
  {
    title: "About us",
    desc: "Over 23 years of digital craft, strategy and engineering.",
    to: "/about",
  },
  {
    title: "Meet the Team",
    desc: "The co-founders, designers and engineers behind Firevy.",
    to: "/company/our-team",
  },
  {
    title: "Culture",
    desc: "How we collaborate, learn and celebrate milestones together.",
    to: "/company/events-activities",
  },
  {
    title: "Testimonials",
    desc: "What ambitious startups and enterprise partners say about us.",
    to: "/company/testimonials",
  },
];

export default function Header({ isDark = false, onToggleTheme }) {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  const { pathname } = useLocation();

  const lastYRef = useRef(0);
  const mobileRef = useRef(false);
  const headerRef = useRef(null);

  mobileRef.current = mobileOpen;

  // Staggered navbar reveal synced after FirevyLoader finishes
  useLayoutEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return undefined;

    let played = false;
    let listening = false;
    let startHeaderReveal = null;

    const ctx = gsap.context(() => {
      const brand = headerEl.querySelector(".mbs-header-brand");
      const navItems = gsap.utils.toArray(".mbs-desktop-nav .mbs-nav-item", headerEl);
      const actionItems = gsap.utils.toArray(".mbs-header-actions > *", headerEl);
      const targets = [brand, ...navItems, ...actionItems].filter(Boolean);

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power4.out" },
        onComplete: () => {
          gsap.set(targets, { clearProps: "transform,opacity" });
        },
      });

      if (brand) {
        tl.from(brand, { y: -18, opacity: 0, duration: 0.65 }, 0);
      }
      if (navItems.length) {
        tl.from(
          navItems,
          { y: -16, opacity: 0, duration: 0.55, stagger: 0.06 },
          0.08
        );
      }
      if (actionItems.length) {
        tl.from(
          actionItems,
          { y: -16, opacity: 0, duration: 0.55, stagger: 0.07 },
          0.22
        );
      }

      startHeaderReveal = () => {
        if (played) return;
        played = true;
        tl.play();
      };

      if (window.__loaderDone || !window.__loaderActive) {
        startHeaderReveal();
      } else {
        tl.pause(0);
        listening = true;
        window.addEventListener("firevy:loader-complete", startHeaderReveal, {
          once: true,
        });
      }
    }, headerEl);

    return () => {
      if (listening && startHeaderReveal) {
        window.removeEventListener("firevy:loader-complete", startHeaderReveal);
      }
      ctx.revert();
    };
  }, []);

  // Header scroll behavior
  useEffect(() => {
    lastYRef.current = window.scrollY || 0;

    const onScroll = () => {
      const y = window.scrollY || 0;
      const prev = lastYRef.current;

      setScrolled(y > 24);

      if (mobileRef.current || y <= 240) {
        setHidden(false);
      } else if (y > prev + 6) {
        setHidden(true);
      } else if (y < prev - 6) {
        setHidden(false);
      }

      lastYRef.current = y;
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close menus on route change
  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  // Lock background scrolling when mobile menu opens
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    if (mobileOpen) {
      window.__lenis?.stop();
    } else {
      window.__lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
      window.__lenis?.start();
    };
  }, [mobileOpen]);

  const closeAll = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  const toggleDropdown = (menu) => {
    setOpenDropdown((current) =>
      current === menu ? null : menu
    );
  };

  return (
    <>
      {/* BACKGROUND OVERLAY */}
      {openDropdown && (
        <div
          className="mbs-page-backdrop"
          onClick={() => setOpenDropdown(null)}
          aria-hidden="true"
        />
      )}

      {/* HEADER */}
      <header
        ref={headerRef}
        className={`mbs-header ${
          scrolled ? "is-scrolled" : ""
        } ${hidden ? "is-hidden" : ""} ${
          mobileOpen ? "is-mobile-open" : ""
        } ${
          openDropdown ? "has-dropdown-open" : ""
        }`}
      >
        <div className="mbs-header-shell">
          <div className="mbs-header-bar">

            {/* LOGO */}
            <div
              className="mbs-header-brand"
              onClick={closeAll}
            >
              <Logo theme={isDark ? "dark" : "light"} />
            </div>

            {/* DESKTOP NAVIGATION */}
            <nav
              className="mbs-desktop-nav"
              aria-label="Main navigation"
            >

              {/* SERVICES */}
              <div
                className={`mbs-nav-item ${
                  openDropdown === "services" ? "is-open" : ""
                }`}
                onMouseEnter={() =>
                  setOpenDropdown("services")
                }
                onMouseLeave={() =>
                  setOpenDropdown(null)
                }
              >
                <Link
                  to="/services"
                  className={`mbs-nav-link ${
                    pathname.startsWith("/services")
                      ? "is-active"
                      : ""
                  }`}
                  onClick={closeAll}
                  aria-haspopup="true"
                  aria-expanded={openDropdown === "services"}
                >
                  <span className="mbs-link">Services</span>
                </Link>

                <div className="mbs-mega-dropdown">
                  <span className="mbs-mega-pointer" />

                  <div className="mbs-mega-grid">
                    <div className="mbs-mega-list">
                      {SERVICES_MENU.map((item) => (
                        <Link
                          key={item.title}
                          to={item.to}
                          className="mbs-mega-row"
                          onClick={closeAll}
                        >
                          <div className="mbs-mega-row-text">
                            <strong>{item.title}</strong>
                            <span>{item.desc}</span>
                          </div>

                          <span className="mbs-mega-arrow">
                            <ArrowUpRight size={16} />
                          </span>
                        </Link>
                      ))}
                    </div>

                    <Link
                      to="/services"
                      className="mbs-mega-feature"
                      onClick={closeAll}
                    >
                      <img
                        src={teamPhoto}
                        alt="Firevy studio team"
                      />

                      <div className="mbs-mega-feature-scrim" />

                      <div className="mbs-mega-feature-body">
                        <span className="mbs-eyebrow-light">
                          <i />
                          Explore
                        </span>

                        <strong>View all Services</strong>

                        <span className="mbs-mega-feature-arrow">
                          <ArrowUpRight size={16} />
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>

              {/* WORK */}
              <div className="mbs-nav-item">
                <Link
                  to="/portfolio"
                  className={`mbs-nav-link ${
                    pathname.startsWith("/portfolio") ||
                    pathname.startsWith("/work")
                      ? "is-active"
                      : ""
                  }`}
                  onClick={closeAll}
                >
                  <span className="mbs-link">Work</span>
                </Link>
              </div>

              {/* ABOUT */}
              <div
                className={`mbs-nav-item ${
                  openDropdown === "about" ? "is-open" : ""
                }`}
                onMouseEnter={() =>
                  setOpenDropdown("about")
                }
                onMouseLeave={() =>
                  setOpenDropdown(null)
                }
              >
                <Link
                  to="/about"
                  className={`mbs-nav-link ${
                    pathname.startsWith("/about") ||
                    pathname.startsWith("/company")
                      ? "is-active"
                      : ""
                  }`}
                  onClick={closeAll}
                  aria-haspopup="true"
                  aria-expanded={openDropdown === "about"}
                >
                  <span className="mbs-link">About</span>
                </Link>

                <div className="mbs-mega-dropdown mbs-mega-center">
                  <span className="mbs-mega-pointer" />

                  <div className="mbs-mega-grid">
                    <div className="mbs-mega-list">
                      {ABOUT_MENU.map((item) => (
                        <Link
                          key={item.title}
                          to={item.to}
                          className="mbs-mega-row"
                          onClick={closeAll}
                        >
                          <div className="mbs-mega-row-text">
                            <strong>{item.title}</strong>
                            <span>{item.desc}</span>
                          </div>

                          <span className="mbs-mega-arrow">
                            <ArrowUpRight size={16} />
                          </span>
                        </Link>
                      ))}
                    </div>

                    <Link
                      to="/company/about-firevy"
                      className="mbs-mega-feature"
                      onClick={closeAll}
                    >
                      <img
                        src={culturePhoto}
                        alt="Firevy studio culture"
                      />

                      <div className="mbs-mega-feature-scrim" />

                      <div className="mbs-mega-feature-body">
                        <span className="mbs-eyebrow-light">
                          <i />
                          Studio
                        </span>

                        <strong>Inside Firevy.Co</strong>

                        <span className="mbs-mega-feature-arrow">
                          <ArrowUpRight size={16} />
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>

              {/* BLOG */}
              <div className="mbs-nav-item">
                <Link
                  to="/resources"
                  className={`mbs-nav-link ${
pathname.startsWith("/resources") ||
pathname.startsWith("/blog")                      ? "is-active"
                      : ""
                  }`}
                  onClick={closeAll}
                >
                  <span className="mbs-link">Blog</span>
                </Link>
              </div>

              {/* CONTACT */}
              <div className="mbs-nav-item">
                <Link
                  to="/contact"
                  className={`mbs-nav-link ${
                    pathname.startsWith("/contact")
                      ? "is-active"
                      : ""
                  }`}
                  onClick={closeAll}
                >
                  <span className="mbs-link">Contact</span>
                </Link>
              </div>
            </nav>

            {/* HEADER ACTIONS */}
            <div className="mbs-header-actions">

              {/* THEME BUTTON */}
              <button
                type="button"
                className="mbs-theme-btn"
                onClick={onToggleTheme}
                aria-label={
                  isDark
                    ? "Switch to light mode"
                    : "Switch to dark mode"
                }
                title={isDark ? "Light mode" : "Dark mode"}
              >
                {isDark ? (
                  <Sun size={16} />
                ) : (
                  <Moon size={16} />
                )}
              </button>

              {/* DESKTOP CTA */}
              <div className="mbs-header-cta">
                <GooeyButton
                  to="/project-planner"
                  variant="lime"
                  onClick={closeAll}
                >
                  Start a project
                </GooeyButton>
              </div>

              {/* MOBILE MENU BUTTON */}
              <button
                type="button"
                className="mbs-mobile-trigger"
                onClick={() => {
                  setMobileOpen((prev) => !prev);
                  setOpenDropdown(null);
                }}
                aria-label={
                  mobileOpen ? "Close menu" : "Open menu"
                }
                aria-expanded={mobileOpen}
              >
                <span>
                  {mobileOpen ? "Close" : "Menu"}
                </span>

                {mobileOpen ? (
                  <X size={16} />
                ) : (
                  <Menu size={16} />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE FULL-WIDTH SLIDE-DOWN MENU */}
        <div
          className={`mbs-mobile-drawer ${
            mobileOpen ? "is-open" : ""
          }`}
          data-lenis-prevent
        >
          <div className="mbs-mobile-inner">

            <div className="mbs-mobile-eyebrow">
              <span className="mbs-dot" />
              Have a look around...
            </div>

            <div className="mbs-mobile-links">
              <Link to="/services" onClick={closeAll}>
                Services
              </Link>

              <Link to="/portfolio" onClick={closeAll}>
                Work
              </Link>

              <Link to="/about" onClick={closeAll}>
                About
              </Link>

              <Link to="/resources" onClick={closeAll}>
                Blog
              </Link>

              <Link to="/contact" onClick={closeAll}>
                Contact
              </Link>
            </div>

            <div className="mbs-mobile-cta-wrap">
              <GooeyButton
                to="/project-planner"
                variant="lime"
                onClick={closeAll}
              >
                Start a project
              </GooeyButton>
            </div>

          </div>
        </div>
      </header>
    </>
  );
}
