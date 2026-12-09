import React from "react";
import { UserRound } from "lucide-react";
import { motion } from "framer-motion";
import { teamMembers } from "../../data/aboutData";

/**
 * Section 4: MadeByShape-style team portrait grid with grayscale-to-color
 * hover transitions and interactive bio rollover cards.
 */
export default function OurTeam() {
  return (
    <section className="ab-team" id="our-team">
      <div className="ab-shell">
        <div className="ab-rule" aria-hidden="true" />

        <div className="ab-team-head">
          <div>
            <div className="ab-label">
              <span className="ab-dot" aria-hidden="true" />
              Meet the team
            </div>
            <h2 className="ab-section-title">
              Thoughtful teams.
              <br />
              Practical outcomes.
            </h2>
            <p className="ab-team-desc">
              The designers, engineers, and problem-solvers working directly
              with clients—no production lines or gatekeepers.
            </p>
          </div>

          <div className="ab-team-note">
            <span className="ab-placeholder-pill">Leadership &amp; leads</span>
            <p>
              Teamwork is the only way we work—meet the co-founders and team
              leads driving delivery across Firevy.Co.
            </p>
          </div>
        </div>

        <div className="ab-team-grid">
          {teamMembers.map((member, index) => (
            <motion.article
              key={member.id}
              className="ab-team-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <div className="ab-portrait-wrap">
                {member.imageUrl ? (
                  <img
                    src={member.imageUrl}
                    alt={`${member.name} — ${member.role}`}
                    className="ab-portrait-img"
                    style={
                      member.objectPosition
                        ? { objectPosition: member.objectPosition }
                        : undefined
                    }
                    loading="lazy"
                  />
                ) : (
                  <div
                    className="ab-portrait-placeholder"
                    role="img"
                    aria-label="Team member photograph placeholder"
                  >
                    <div className="ab-portrait-top">
                      <span className="ab-portrait-index">
                        {member.initials}
                      </span>
                      <span className="ab-portrait-discipline">
                        {member.discipline}
                      </span>
                    </div>

                    <div className="ab-portrait-avatar">
                      <UserRound size={34} strokeWidth={1.5} />
                    </div>

                    <span className="ab-portrait-caption">
                      Photograph placeholder
                    </span>
                  </div>
                )}

                <div className="ab-portrait-rollover">
                  <p>{member.bio}</p>
                </div>
              </div>

              <div className="ab-team-meta">
                <div>
                  <h3>{member.name}</h3>
                  <span>{member.role}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
