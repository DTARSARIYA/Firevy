import React from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SectionHead from "../common/SectionHead";

/**
 * About section highlighting Firevy's approach and core engineering values.
 */
export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="about-blue-panel">
            <div className="about-big-type">
              Think
              <br />
              beyond<span>.</span>
            </div>
            <div className="about-orbit">
              <div></div>
              <div></div>
              <div></div>
            </div>
            <span className="about-side-label">FIREVY / OUR APPROACH</span>
          </div>
          <div className="about-stamp">
            <span>BUILT AROUND</span>
            <b>
              YOUR
              <br />
              VISION
            </b>
            <ArrowUpRight size={20} />
          </div>
        </div>

        <div className="about-copy">
          <SectionHead
            eyebrow="A LITTLE ABOUT US"
            title={
              <>
                Technology should
                <br />
                <span>work for people.</span>
              </>
            }
            desc="At Firevy, we believe the best digital solutions start with understanding people and the problems they need to solve."
          />
          <p className="about-body">
            We bring together creative thinking and dependable engineering to
            help businesses create better digital experiences. No unnecessary
            complexity. No technology for technology's sake. Just focused
            collaboration and work that makes a difference.
          </p>
          <Link className="text-link" to="/contact">
            Get to know our approach <ArrowRight size={17} />
          </Link>
          <div className="about-values">
            <div>
              <b>01</b>
              <span>Curiosity first</span>
            </div>
            <div>
              <b>02</b>
              <span>Clarity always</span>
            </div>
            <div>
              <b>03</b>
              <span>Progress together</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
