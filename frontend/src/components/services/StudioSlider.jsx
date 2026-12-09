import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { studioPosts } from "../../data/servicesPage";
import { InvertedCorner } from "../common/ShapePrimitives";
import teamImg from "../../assets/about/team.jpeg";
import cultureImg from "../../assets/about/our_culture.JPG";
import tushilImg from "../../assets/about/Tushil_mayani.JPG";
import yashImg from "../../assets/about/Yash_Mayani.JPG";
import sahajImg from "../../assets/about/Sahaj_Maniya.JPG";
import purviImg from "../../assets/about/Purvi.JPG";

const SLIDER_MEDIA = [
  { image: teamImg, avatar: tushilImg, author: "Tushil Mayani" },
  { image: cultureImg, avatar: yashImg, author: "Yash Mayani" },
  {
    image: "/images/portfolio/data-analytics-website.png",
    avatar: sahajImg,
    author: "Sahaj Maniya",
  },
  {
    image: "/images/portfolio/team-collaboration-app.png",
    avatar: purviImg,
    author: "Purvi Pipaliya",
  },
];

/**
 * "Latest from our studio" — horizontal carousel with previous/next controls
 * and MadeByShape bottom-left sliding author avatar cutouts on hover.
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

        <div className="sp-slider-track" ref={trackRef} data-lenis-prevent>
          {studioPosts.map((post, idx) => {
            const media = SLIDER_MEDIA[idx % SLIDER_MEDIA.length];
            return (
              <Link
                className="sp-post mbs-blog-card"
                to={`/resources/${post.slug}`}
                key={post.title}
                data-cursor="arrow"
              >
                <div className="mbs-blog-thumb" style={{ marginBottom: 18 }}>
                  <img
                    src={media.image}
                    alt={post.title}
                    loading="lazy"
                    className="mbs-blog-cover"
                  />
                  <div className="mbs-blog-author-drawer">
                    <InvertedCorner
                      position="tl"
                      className="mbs-blog-corner-t"
                    />
                    <InvertedCorner
                      position="tl"
                      className="mbs-blog-corner-r"
                    />
                    <img
                      src={media.avatar}
                      alt={media.author}
                      className="mbs-blog-author-avatar"
                    />
                  </div>
                </div>
                <div className="sp-post-meta">
                  <span className="sp-dot" aria-hidden="true" />
                  {post.read}
                </div>
                <h3 className="sp-post-title">{post.title}</h3>
                <p className="sp-post-excerpt">{post.excerpt}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
