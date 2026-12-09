import React from "react";
import { ArrowUpRight } from "lucide-react";
import SectionHead from "../common/SectionHead";
import { processSteps } from "../../data/process";

/**
 * Delivery process section outlining the four stages from discovery to launch.
 */
export default function Process() {
  return (
    <section className="section process-section" id="process">
      <div className="container">
        <SectionHead
          eyebrow="HOW WE WORK"
          title={
            <>
              A clear path from
              <br />
              <span>idea to impact.</span>
            </>
          }
          desc="A collaborative process that keeps the important things in focus at every step."
        />
        <div className="process-grid">
          {processSteps.map(({ n, title, desc }) => (
            <div className="process-item" key={n}>
              <div className="process-number">
                {n}
                <span>
                  <ArrowUpRight size={16} />
                </span>
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
