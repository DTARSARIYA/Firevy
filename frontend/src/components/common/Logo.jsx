import React from "react";
import { Link } from "react-router";
import headerLogo from "../../assets/firevy_logo_header.png";
import darkHeaderLogo from "../../assets/firevy_logo_dark_header.png";

export default function Logo({ theme = "light" }) {
  return (
    <Link
      to="/"
      aria-label="Firevy Home"
      className="firevy-logo-link"
    >
      <img
        src={theme === "dark" ? darkHeaderLogo : headerLogo}
        alt="Firevy"
        className={`firevy-logo-image ${
          theme === "dark" ? "is-dark-logo" : "is-light-logo"
        }`}
      />
    </Link>
  );
}
