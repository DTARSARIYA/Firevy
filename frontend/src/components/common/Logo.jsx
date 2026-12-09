import React from "react";
import { Link } from "react-router";
import whiteLogo from "../../assets/firevy_logo_white.png";

export default function Logo({ theme = "light" }) {
  return (
    <Link
      to="/"
      aria-label="Firevy Home"
      className="firevy-logo-link"
    >
      <img
        src={whiteLogo}
        alt="Firevy"
        className={`firevy-logo-image ${
          theme === "dark" ? "is-dark-logo" : "is-light-logo"
        }`}
      />
    </Link>
  );
}
