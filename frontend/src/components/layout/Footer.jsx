
import React from "react";
import { Link } from "react-router";
import { Github, Instagram, Linkedin } from "lucide-react";
import footerLogo from "../../assets/firevy_logo_footer.png";
import { GooeyButton, InvertedCorner } from "../common/ShapePrimitives";

function XIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function BehanceIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M9.6 11.2c1.1-.5 1.7-1.4 1.7-2.6 0-2.3-1.7-3.4-4.3-3.4H1.5v13.6h5.8c2.8 0 4.6-1.3 4.6-3.9 0-1.8-.9-3.1-2.3-3.7ZM4 7.4h2.6c1.3 0 2.1.5 2.1 1.6 0 1-.7 1.6-2 1.6H4V7.4Zm2.9 9.2H4v-3.7h3c1.5 0 2.3.6 2.3 1.8 0 1.3-.9 1.9-2.4 1.9ZM19.9 6.7h-4.7v1.5h4.7V6.7Zm-2.3 2.5c-3 0-4.9 2.2-4.9 5.1 0 3.1 1.9 5 5 5 2.3 0 3.9-1.1 4.5-3h-2.4c-.3.7-1 1.1-2 1.1-1.4 0-2.3-.8-2.4-2.3h7c.1-3.4-1.6-5.9-4.8-5.9Zm-2.3 4c.2-1.2 1-2.1 2.3-2.1 1.3 0 2 .8 2.2 2.1h-4.5Z" />
    </svg>
  );
}

function GoogleG() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M23.74 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-8.97z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="mbs-footer-wrap" id="footer">
      <div className="mbs-footer-card">

        {/* SOCIAL LINKS */}
        <div className="mbs-footer-social-cutout" aria-label="Social links">
          <InvertedCorner
            position="tl"
            className="mbs-footer-social-corner-r"
          />
          <InvertedCorner
            position="tl"
            className="mbs-footer-social-corner-b"
          />

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="mbs-footer-social-btn"
            aria-label="LinkedIn"
          >
            <Linkedin size={16} />
          </a>

          <a
            href="https://x.com/"
            target="_blank"
            rel="noreferrer"
            className="mbs-footer-social-btn"
            aria-label="X"
          >
            <XIcon />
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="mbs-footer-social-btn"
            aria-label="GitHub"
          >
            <Github size={16} />
          </a>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="mbs-footer-social-btn"
            aria-label="Instagram"
          >
            <Instagram size={16} />
          </a>

          <a
            href="https://www.behance.net/"
            target="_blank"
            rel="noreferrer"
            className="mbs-footer-social-btn"
            aria-label="Behance"
          >
            <BehanceIcon />
          </a>
        </div>

        {/* BACK TO TOP */}
        <button
          type="button"
          className="mbs-footer-top-tab"
          onClick={scrollToTop}
        >
          <InvertedCorner
            position="tl"
            className="mbs-footer-top-corner-l"
          />
          <InvertedCorner
            position="tl"
            className="mbs-footer-top-corner-b"
          />
          <span>
            Whoa, I&rsquo;ve gone too far, send me back up 👆
          </span>
        </button>

        {/* MAIN FOOTER GRID */}
        <div className="mbs-footer-grid">

          {/* PROJECT CTA */}
          <div className="mbs-footer-lead">
            <h3>Do you like what you see?</h3>

            <GooeyButton to="/project-planner" variant="lime">
              Start a project
            </GooeyButton>

            <div>
              <Link
                to="/company/testimonials"
                className="mbs-google-badge mbs-footer-google"
              >
                <GoogleG />
                <strong>5.0</strong>

                <span
                  className="mbs-google-stars"
                  aria-label="5 out of 5 stars"
                >
                  ★★★★★
                </span>

                <span>from 69 reviews</span>
              </Link>
            </div>
          </div>

          {/* LEARN */}
          <div>
            <span className="mbs-footer-col-title">Learn</span>

            <div className="mbs-footer-links">
              <Link to="/about" className="mbs-link">
                About
              </Link>

              <Link
                to="/company/events-activities"
                className="mbs-link"
              >
                Culture
              </Link>

              <Link
                to="/company/testimonials"
                className="mbs-link"
              >
                Testimonials
              </Link>

              <Link to="/process" className="mbs-link">
                Processes
              </Link>

              <Link to="/faqs" className="mbs-link">
                FAQs
              </Link>

              <Link to="/resources" className="mbs-link">
                Blog
              </Link>
            </div>
          </div>

          {/* EXPLORE */}
          <div>
            <span className="mbs-footer-col-title">Explore</span>

            <div className="mbs-footer-links">
              <Link to="/" className="mbs-link">
                Home
              </Link>

              <Link to="/portfolio">
                <span className="mbs-link">Work</span>
                <span className="mbs-footer-new-badge">
                  NEW
                </span>
              </Link>

              <Link to="/services" className="mbs-link">
                Services
              </Link>

              <Link
                to="/company/our-team"
                className="mbs-link"
              >
                Team
              </Link>

              <Link
                 to="/company/careers"
                className="mbs-link"
              onClick={() => window.scrollTo(0, 0)}
              >
  Careers
  <span className="mbs-footer-new-badge">Hiring</span>
</Link>
              <Link to="/contact" className="mbs-link">
                Contact
              </Link>
            </div>
          </div>

          {/* CONTACT DETAILS */}
          <div>
            <span className="mbs-footer-col-title">
              Get in touch
            </span>

            <div className="mbs-footer-contact-list">
              <a
                href="tel:+917069370629"
                className="mbs-link"
              >
                +91 7069370629
                <br />
                +91 7069370623
              </a>

              <a
                href="mailto:contact@firevy.co"
                className="mbs-link"
              >
                contact@firevy.co
              </a>

              <p className="mbs-footer-address">
                Firevy.co
                <br />
                Surat, Gujarat
              </p>
            </div>
          </div>

        </div>

        {/* GIANT WORDMARK */}
        <div className="mbs-footer-giant">
          Crafting since 2022
        </div>

        {/* BOTTOM LEGAL BAR */}
        <div className="mbs-footer-bottom">

          <div className="mbs-footer-bottom-left">
            <Link
              to="/"
              aria-label="Firevy Home"
              className="firevy-logo-link"
            >
              <img
                src={footerLogo}
                alt="Firevy"
                className="firevy-logo-image"
              />
            </Link>
          </div>

          <div className="mbs-footer-bottom-right">
            <span>All Rights Reserved</span>
            <span>|</span>

            <Link
              to="/privacy-policy"
              className="mbs-link"
            >
              Privacy Policy
            </Link>
          </div>

        </div>
      </div>
    </footer>
  );
}
