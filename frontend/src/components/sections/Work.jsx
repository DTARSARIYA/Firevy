import React from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import SectionHead from "../common/SectionHead";
import { projects } from "../../data/projects";

/**
 * Selected work showcase featuring representative product concepts.
 */
export default function Work() {
  return (
    <section className="section work-section" id="work">
      <div className="container">
        <div className="work-heading">
          <SectionHead
            eyebrow="SELECTED WORK"
            title={
              <>
                Good ideas deserve
                <br />
                <span>great execution.</span>
              </>
            }
            desc="A glimpse into the kinds of digital challenges we love solving."
          />
        </div>

        <div className="project-grid">
          {projects.map((project, index) => (
            <article
              className={"project-card project-" + project.color}
              key={project.initials}
            >
              <div className="project-art">
                <div className="art-window">
                  <div className="window-bar">
                    <i />
                    <i />
                    <i />
                    <span>{project.client}</span>
                  </div>
                  <div className="art-content">
                    <div className="art-sidebar"></div>
                    <div className="art-main">
                      <div className="art-label">{project.category}</div>
                      <div className="art-title">{project.initials}</div>
                      <div className="art-lines">
                        <i />
                        <i />
                        <i />
                      </div>
                      <div className="art-blocks">
                        <b />
                        <b />
                        <b />
                      </div>
                    </div>
                  </div>
                </div>
                <span className="project-index">0{index + 1}</span>
              </div>

              <div className="project-info">
                <div>
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <Link
                  to={`/work/${project.slug}`}
                  className="round-arrow"
                  aria-label={"Explore " + project.category}
                >
                  <ArrowUpRight />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="work-note">
          <span>Have a challenge in mind?</span>
          <Link to="/contact">
            Let's make something useful <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
