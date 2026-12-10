
import React from "react";

export default function AdminPlaceholder({ title, description }) {
  return (
    <section className="admin-section">
      <h2>{title}</h2>
      <p className="admin-muted">{description}</p>

      <div style={{
        padding: "35px 10px",
        textAlign: "center",
        color: "#929292"
      }}>
        <p>We will build this management section in the next steps.</p>
      </div>
    </section>
  );
}
