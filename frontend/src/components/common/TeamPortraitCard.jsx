import React, { useState } from "react";
import { Linkedin, Plus, X } from "lucide-react";
import { InvertedCorner } from "../common/ShapePrimitives";

/**
 * MadeByShape 1:1 team portrait card:
 * 3:4 rounded-3xl frame, top-right lime LinkedIn & bio toggle buttons,
 * bottom-left inverted-corner cutout holding Name & Role, and hover/click bio rollover.
 */
export default function TeamPortraitCard({ member, staggered = false }) {
  const [bioOpen, setBioOpen] = useState(false);

  return (
    <article
      className={`mbs-team-card ${staggered ? "is-staggered" : ""} ${
        bioOpen ? "is-bio-open" : ""
      }`}
    >
      <div className="mbs-team-frame">
        <img
          src={member.imageUrl}
          alt={`${member.name} — ${member.role}`}
          className="mbs-team-img"
          style={
            member.objectPosition
              ? { objectPosition: member.objectPosition }
              : undefined
          }
          loading="lazy"
        />

        <div className="mbs-team-actions">
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="mbs-team-circle-btn"
            aria-label={`${member.name} on LinkedIn`}
          >
            <Linkedin size={14} />
          </a>
          <button
            type="button"
            className="mbs-team-circle-btn"
            onClick={() => setBioOpen((prev) => !prev)}
            aria-label={bioOpen ? `Hide bio for ${member.name}` : `Read bio for ${member.name}`}
            aria-expanded={bioOpen}
          >
            {bioOpen ? <X size={14} /> : <Plus size={14} />}
          </button>
        </div>

        <div className="mbs-team-bio-overlay">
          <span className="mbs-team-discipline">{member.discipline}</span>
          <p>{member.bio}</p>
        </div>

        <div className="mbs-team-cutout">
          <InvertedCorner position="tl" className="mbs-blog-corner-t" />
          <InvertedCorner position="tl" className="mbs-blog-corner-r" />
          <strong>{member.name}</strong>
          <span>{member.role}</span>
        </div>
      </div>
    </article>
  );
}
