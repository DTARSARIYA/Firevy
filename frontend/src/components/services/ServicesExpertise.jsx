import React from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { expertiseGroups } from "../../data/servicesPage";
import { GroupDeviconBackdrop } from "./ServicesDevIcons";

/**
 * MadeByShape-inspired services body: oversized group heading, concise
 * editorial summary on the left, and detailed clickable service rows on the right.
 */
export default function ServicesExpertise() {
  return (
    <div className="sp-expertise">
      {expertiseGroups.map((group) => (
        <section className="sp-group" id={group.id} key={group.id}>
          <div className="sp-shell">
            <div className="sp-rule" aria-hidden="true" />

            <div className="sp-group-stage">
              <GroupDeviconBackdrop groupId={group.id} />
              <h2 className="sp-group-name">{group.name}</h2>
            </div>

            <div className="sp-group-body">
              <div className="sp-group-left">
                <h3 className="sp-group-desc">{group.desc}</h3>
                <p className="sp-group-caption">{group.imageCaption}</p>
              </div>

              <ul className="sp-service-list">
                {group.items.map((item, index) => (
                  <li key={item.slug}>
                    <Link
                      className="sp-service-row"
                      to={`/services/${item.slug}`}
                      data-cursor="arrow"
                    >
                      <span className="sp-service-row-left">
                        <span className="sp-service-num">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="sp-service-text">
                          <span className="sp-service-name">{item.title}</span>
                          {item.subtitle && (
                            <span className="sp-service-sub">
                              {item.subtitle}
                            </span>
                          )}
                        </span>
                      </span>
                      <span className="sp-service-pill" aria-hidden="true">
                        <ArrowUpRight size={14} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
