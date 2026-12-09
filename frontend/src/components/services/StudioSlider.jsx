import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { studioPosts } from "../../data/servicesPage";

/**
 * "Latest from our studio" — horizontal carousel with previous/next controls.
 * Scrolls one card at a time and disables the controls at either end.
 */
export default function StudioSlider() {
  const trackRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const syncEdges = () => {
    const track = trackRef.current;
    if (!track) return;
    setAtStart(track.scrollLeft <= 4);
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 4);
  };

  useEffect(() => {
    syncEdges();
    const track = trackRef.current;
    if (!track) return undefined;
    track.addEventListener("scroll", syncEdges, { passive: true });
    window.addEventListener("resize", syncEdges);
    return () => {
      track.removeEventListener("scroll", syncEdges);
      window.removeEventListener("resize", syncEdges);
    };
  }, []);

  const slide = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector(".sp-post");
    const step = card ? card.getBoundingClientRect().width + 28 : 400;
    track.scrollBy({ left: step * direction, behavior: "smooth" });
  };

  return (
    <section className="sp-slider-section" aria-labelledby="sp-slider-heading">
      <div className="sp-shell sp-slider-layout">
        <div className="sp-slider-head">
          <h2 id="sp-slider-heading">Latest from our studio</h2>
          <div className="sp-slider-controls">
            <button
              type="button"
              className="sp-round-btn"
              onClick={() => slide(-1)}
              disabled={atStart}
              aria-label="Previous slide"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              className="sp-round-btn"
              onClick={() => slide(1)}
              disabled={atEnd}
              aria-label="Next slide"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="sp-slider-track" ref={trackRef}>
          {studioPosts.map((post) => (
            <Link
              className="sp-post"
              to={`/resources/${post.slug}`}
              key={post.title}
            >
              <div className={`sp-post-art sp-tone-${post.tone}`}>
                <span className="sp-post-art-grid" aria-hidden="true" />
                <span className="sp-post-art-type">{post.initials}</span>
                <span className="sp-post-art-tag">{post.tag}</span>
              </div>
              <div className="sp-post-meta">
                <span className="sp-dot" aria-hidden="true" />
                {post.read}
              </div>
              <h3 className="sp-post-title">{post.title}</h3>
              <p className="sp-post-excerpt">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
