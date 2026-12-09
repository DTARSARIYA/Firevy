import React from "react";

/**
 * Reusable section heading with eyebrow label, title, and optional description.
 */
export default function SectionHead({ eyebrow, title, desc, light = false }) {
  return (
    <div className={"section-head " + (light ? "light" : "")}>
      <div className="eyebrow">
        <span className="eyebrow-line"></span>
        {eyebrow}
      </div>
      <h2>{title}</h2>
      {desc && <p>{desc}</p>}
    </div>
  );
}
