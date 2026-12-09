import React from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import SectionHead from "../common/SectionHead";
import ServiceCursor from "../common/ServiceCursor";
import { services } from "../../data/services";

/**
 * Services overview section showcasing core engineering capabilities.
 */
export default function Services() {
  return (
    <section className="section services-section" id="services">
      <ServiceCursor />
      <div className="container">
        <SectionHead
          eyebrow="WHAT WE DO"
          title={
            <>
              Technology with a<br />
              <span>clear purpose.</span>
            </>
          }
          desc="The right mix of strategy, design and engineering to take your next idea from possibility to reality."
        />
        <div className="service-grid">
          {services.map(({ slug, icon: Icon, n, title, desc, tags }) => (
            <article className="service-card" key={n}>
              <div className="service-top">
                <span className="service-icon">
                  <Icon size={22} />
                </span>
                <span className="service-number">{n}</span>
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
              <div className="tag-list">
                {tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <Link
                className="card-arrow"
                to={`/services/${slug}`}
                aria-label={"Explore " + title}
              >
                <ArrowUpRight size={19} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
