import React from "react";
import { expertiseGroups } from "../../data/servicesPage";

const services = expertiseGroups.flatMap((group) => group.items);

function ServiceGroup() {
  return (
    <div className="sp-marquee-group">
      {services.map((service, index) => (
        <React.Fragment key={service.slug}>
          <span className="sp-marquee-word">{service.title}</span>
          {index < services.length - 1 && (
            <span className="sp-marquee-separator" aria-hidden="true" />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

export default function ServicesMarquee() {
  return (
    <section className="sp-marquee" aria-label="Our services">
      <div className="sp-marquee-window" aria-hidden="true">
        <div className="sp-marquee-track">
          <ServiceGroup />
          <ServiceGroup />
        </div>
      </div>
      <p className="sp-visually-hidden">
        {services.map((service) => service.title).join(", ")}
      </p>
    </section>
  );
}
