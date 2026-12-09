import React from "react";
import { ArrowUpRight } from "lucide-react";
import { industries } from "../../data/industries";

/**
 * Industries section listing domains where Firevy partners with teams.
 */
export default function Industries() {
  return (
    <section className="industries-section">
      <div className="container industries-wrap">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-line"></span> WHERE WE HELP
          </div>
          <h2>
            Different industries.
            <br />
            <span>Shared ambition.</span>
          </h2>
          <p>
            We adapt our approach to your world, your users and your goals.
          </p>
        </div>
        <div className="industry-list">
          {industries.map((name, index) => (
            <div key={name}>
              <span>0{index + 1}</span>
              {name}
              <ArrowUpRight size={16} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
