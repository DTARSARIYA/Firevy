import React from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { expertiseGroups, servicesPageHero } from "../../data/servicesPage";
import { HeroDeviconBackdrop } from "./ServicesDevIcons";

/**
 * Clean MadeByShape-inspired Services hero: dot label, oversized indented
 * headline, jump links + lead/CTA split, and a minimal hairline stats strip.
 */
export default function ServicesHero() {
  return (
    <section className="sp-hero">
      <HeroDeviconBackdrop />
      <div className="sp-shell sp-hero-shell">
        <div className="sp-hero-label">
          <span className="sp-dot" aria-hidden="true" />
          {servicesPageHero.label}
        </div>

        <h1 className="sp-hero-title">
          {servicesPageHero.titleLines.map((line) => (
            <span className="sp-hero-line" key={line}>
              {line}
            </span>
          ))}
        </h1>

        <div className="sp-hero-split">
          <nav className="sp-jump-nav" aria-label="Service categories">
            {expertiseGroups.map((group) => (
              <a className="sp-jump-pill" href={`#${group.id}`} key={group.id}>
                {group.name}
              </a>
            ))}
            <a className="sp-jump-pill" href="#how-we-work">
              How we work
            </a>
            <a className="sp-jump-pill" href="#services-faq">
              FAQs
            </a>
          </nav>

          <div className="sp-hero-lead-col">
            <p className="sp-hero-lead">{servicesPageHero.lead}</p>
            <Link className="sp-cta-btn" to={servicesPageHero.ctaTo}>
              {servicesPageHero.ctaLabel}
              <span className="sp-cta-icon" aria-hidden="true">
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </div>
        </div>

        <div className="sp-hero-metrics" aria-label="Studio credentials">
          {servicesPageHero.bannerStats.map((stat) => (
            <div className="sp-hero-metric" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
