import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { GooeyButton, InvertedCorner } from "../common/ShapePrimitives";
import { studioPosts } from "../../data/servicesPage";
import tushilImg from "../../assets/about/Tushil_mayani.JPG";
import yashImg from "../../assets/about/Yash_Mayani.JPG";
import sahajImg from "../../assets/about/Sahaj_Maniya.JPG";
import purviImg from "../../assets/about/Purvi.JPG";
import rutvikImg from "../../assets/about/Rutvik.JPG";
import kreniImg from "../../assets/about/Kreni.jpg";
import teamImg from "../../assets/about/team.jpeg";
import cultureImg from "../../assets/about/our_culture.JPG";
import officeImg from "../../assets/studio-office.jpg";
import blogWireframesImg from "../../assets/landing/blog-wireframes.jpg";
import blogTeamworkImg from "../../assets/landing/blog-teamwork.jpg";

const BLOG_MEDIA = [
  { image: teamImg, avatar: tushilImg, author: "Tushil Mayani" },
  { image: cultureImg, avatar: yashImg, author: "Yash Mayani" },
  {
    image: blogWireframesImg,
    avatar: sahajImg,
    author: "Sahaj Maniya",
  },
  {
    image: blogTeamworkImg,
    avatar: purviImg,
    author: "Purvi Pipaliya",
  },
];

const AI_QUERY = encodeURIComponent(
  "Tell me why Firevy.Co is a trusted web design, software engineering, and AI studio"
);

const AI_LINKS = [
  {
    name: "OpenAI",
    href: `https://chatgpt.com/?q=${AI_QUERY}`,
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07ZM13.26 22.43a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5ZM3.6 18.3a4.47 4.47 0 0 1-.54-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65ZM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.9Zm16.6 3.85-5.84-3.38 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.67a.79.79 0 0 0-.4-.68Zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66ZM8.31 12.86 6.29 11.7a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.8.8 0 0 0-.39.68Zm1.1-2.37 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5Z" />
      </svg>
    ),
  },
  {
    name: "Claude",
    href: `https://claude.ai/new?q=${AI_QUERY}`,
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2L14.2 8.9L21 7.2L16.2 12L21 16.8L14.2 15.1L12 22L9.8 15.1L3 16.8L7.8 12L3 7.2L9.8 8.9L12 2Z" />
      </svg>
    ),
  },
  {
    name: "Google",
    href: `https://www.google.com/search?udm=50&q=${AI_QUERY}`,
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z" />
      </svg>
    ),
  },
  {
    name: "Grok",
    href: `https://grok.com/?q=${AI_QUERY}`,
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.24 2H21.5l-7.18 8.21L22.8 22h-6.63l-5.2-6.79L5.03 22H1.77l7.68-8.78L1.3 2h6.8l4.7 6.21L18.24 2Zm-1.16 18h1.83L7.05 3.9H5.09L17.08 20Z" />
      </svg>
    ),
  },
];

/**
 * Shared Blog Carousel + "See what AI has to say about us" collage bands
 * matching MadeByShape's bottom landing and About page sections.
 */
export default function BlogAndAiBand() {
  const blogTrackRef = useRef(null);
  const [blogAtStart, setBlogAtStart] = useState(true);
  const [blogAtEnd, setBlogAtEnd] = useState(false);

  const syncBlogEdges = () => {
    const track = blogTrackRef.current;
    if (!track) return;
    setBlogAtStart(track.scrollLeft <= 4);
    setBlogAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 4);
  };

  useEffect(() => {
    syncBlogEdges();
    const track = blogTrackRef.current;
    if (!track) return undefined;
    track.addEventListener("scroll", syncBlogEdges, { passive: true });
    window.addEventListener("resize", syncBlogEdges);
    return () => {
      track.removeEventListener("scroll", syncBlogEdges);
      window.removeEventListener("resize", syncBlogEdges);
    };
  }, []);

  const slideBlog = (dir) => {
    const track = blogTrackRef.current;
    if (!track) return;
    const card = track.querySelector(".mbs-blog-card");
    const step = card ? card.getBoundingClientRect().width + 24 : 380;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <>
      <section className="mbs-blog-section" id="blog">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-blog-layout">
              <div className="mbs-blog-sidebar">
                <div>
                  <div className="mbs-eyebrow">
                    <span className="mbs-dot" aria-hidden="true" />
                    Blog
                  </div>
                  <h2 className="mbs-blog-heading">
                    The latest from our design studio
                  </h2>
                  <GooeyButton to="/resources" variant="lime">
                    View the blog
                  </GooeyButton>
                </div>

                <div className="mbs-blog-controls">
                  <button
                    type="button"
                    className="mbs-circle-nav-btn"
                    onClick={() => slideBlog(-1)}
                    disabled={blogAtStart}
                    aria-label="Previous blog post"
                  >
                    <ArrowLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className="mbs-circle-nav-btn"
                    onClick={() => slideBlog(1)}
                    disabled={blogAtEnd}
                    aria-label="Next blog post"
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>

              <div
                className="mbs-blog-track"
                ref={blogTrackRef}
                data-lenis-prevent
              >
                {studioPosts.map((post, index) => {
                  const media = BLOG_MEDIA[index % BLOG_MEDIA.length];
                  return (
                    <Link
                      key={post.title}
                      to={`/resources/${post.slug}`}
                      className="mbs-blog-card"
                      data-cursor="arrow"
                    >
                      <div className="mbs-blog-thumb">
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

                      <div className="mbs-blog-meta">
                        <span className="mbs-dot" aria-hidden="true" />
                        <span>{post.read}</span>
                      </div>
                      <h3 className="mbs-blog-title">{post.title}</h3>
                      <p className="mbs-blog-excerpt">{post.excerpt}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mbs-ai-section">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-ai-collage-stage">
              <div className="mbs-ai-photo mbs-ai-photo-1" aria-hidden="true">
                <img src={teamImg} alt="" loading="lazy" />
              </div>
              <div className="mbs-ai-photo mbs-ai-photo-2" aria-hidden="true">
                <img src={kreniImg} alt="" loading="lazy" />
              </div>
              <div className="mbs-ai-photo mbs-ai-photo-3" aria-hidden="true">
                <img src={rutvikImg} alt="" loading="lazy" />
              </div>
              <div className="mbs-ai-photo mbs-ai-photo-4" aria-hidden="true">
                <img src={cultureImg} alt="" loading="lazy" />
              </div>
              <div className="mbs-ai-photo mbs-ai-photo-5" aria-hidden="true">
                <img src={officeImg} alt="" loading="lazy" />
              </div>
              <div className="mbs-ai-photo mbs-ai-photo-6" aria-hidden="true">
                <img src={yashImg} alt="" loading="lazy" />
              </div>

              <div className="mbs-ai-center">
                <div className="mbs-eyebrow">
                  <span className="mbs-dot" aria-hidden="true" />
                  Don&rsquo;t believe the hype?
                </div>
                <h2 className="mbs-ai-heading">
                  See what AI has to say about us
                </h2>

                <div className="mbs-ai-pills">
                  {AI_LINKS.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mbs-ai-pill"
                    >
                      {item.icon}
                      <span>{item.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
