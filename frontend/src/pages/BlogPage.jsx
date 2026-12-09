
import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { ArrowLeft, Check, Link2 } from "lucide-react";
import { motion } from "framer-motion";

import {
  GooeyButton,
  InvertedCorner,
} from "../components/common/ShapePrimitives";

import {
  BLOG_CATEGORIES,
  blogPostMap,
  blogPosts,
} from "../data/blogData";

import "../styles/BlogPage.css";

const INITIAL_GRID_COUNT = 6;
const LOAD_MORE_STEP = 6;

/* =========================================
   BLOG CARD
========================================= */

function BlogCard({ post, index, basePath = "/resources" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: Math.min((index % 3) * 0.06, 0.18),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link
        to={`${basePath}/${post.slug}`}
        className="mbs-archive-card"
        data-cursor="arrow"
      >
        <div className="mbs-archive-thumb">
          <img
            src={post.coverImage}
            alt={post.title}
            loading="lazy"
          />

          <span className="mbs-blog-author-avatar">
            <img
              src={post.author.avatar}
              alt={post.author.name}
            />
          </span>

          <div className="mbs-archive-drawer" aria-hidden="true">
            <InvertedCorner
              position="tl"
              className="mbs-drawer-corner-l"
            />

            <InvertedCorner
              position="tl"
              className="mbs-drawer-corner-b"
            />

            <span className="mbs-tag-pill">
              {post.category}
            </span>
          </div>
        </div>

        <div className="mbs-archive-meta">
          <span className="mbs-dot" aria-hidden="true" />
          <span>{post.readTime}</span>
          <span aria-hidden="true">&middot;</span>
          <span>{post.date}</span>
        </div>

        <h2 className="mbs-archive-title">
          {post.title}
        </h2>

        <p className="mbs-archive-excerpt">
          {post.excerpt}
        </p>

        <span className="mbs-archive-author-line">
          By {post.author.name}
        </span>
      </Link>
    </motion.div>
  );
}

/* =========================================
   NEWSLETTER
========================================= */

function NewsletterBand() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    setSubscribed(true);
    setEmail("");
  };

  return (
    <section
      className="mbs-blog-newsletter-wrap"
      aria-label="Blog newsletter"
    >
      <div className="mbs-container">
        <div className="mbs-pad">
          <div className="mbs-blog-newsletter-card">
            <div className="mbs-blog-newsletter-grid">
              <div>
                <div className="mbs-eyebrow is-light">
                  <span className="mbs-dot" aria-hidden="true" />
                  Stay in the loop
                </div>

                <h2 className="mbs-blog-newsletter-heading">
                  Get fresh design &amp; engineering thinking,
                  straight to your inbox.
                </h2>

                <p className="mbs-blog-newsletter-sub">
                  Practical articles on web design, React architecture,
                  branding, and applied AI—sent monthly without noise.
                </p>
              </div>

              <div>
                {subscribed ? (
                  <div
                    className="mbs-newsletter-success"
                    role="status"
                  >
                    <Check size={18} />

                    <span>
                      You&rsquo;re subscribed. Look out for our next
                      studio dispatch.
                    </span>
                  </div>
                ) : (
                  <form
                    className="mbs-newsletter-form"
                    onSubmit={handleSubmit}
                  >
                    <div className="mbs-newsletter-input-row">
                      <label
                        htmlFor="mbs-blog-email"
                        className="mbs-sr-only"
                      >
                        Email address
                      </label>

                      <input
                        id="mbs-blog-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mbs-newsletter-input"
                      />

                      <button
                        type="submit"
                        className="mbs-goo-btn mbs-goo-lime"
                      >
                        <span className="mbs-goo-pill">
                          Subscribe
                        </span>

                        <span
                          className="mbs-goo-circle"
                          aria-hidden="true"
                        >
                          <span className="mbs-goo-icons">
                            <Check size={15} />
                            <Check size={15} />
                          </span>
                        </span>
                      </button>
                    </div>

                    <p className="mbs-newsletter-note">
                      Join 2,400+ founders, product leads, and designers.
                      Unsubscribe anytime.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================
   BLOG ARTICLE DETAIL PAGE
========================================= */

function BlogArticleView({ post, basePath = "/resources" }) {
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;

      if (total <= 0) {
        setProgress(0);
        return;
      }

      const pct = Math.min(
        100,
        Math.max(0, (window.scrollY / total) * 100)
      );

      setProgress(pct);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [post.slug]);

  const relatedPosts = useMemo(() => {
    const sameCategory = blogPosts.filter(
      (item) =>
        item.slug !== post.slug &&
        item.category === post.category
    );

    const others = blogPosts.filter(
      (item) =>
        item.slug !== post.slug &&
        item.category !== post.category
    );

    return [...sameCategory, ...others].slice(0, 3);
  }, [post.slug, post.category]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(
        window.location.href
      );

      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="mbs-blogpage">
      <div className="mbs-read-progress" aria-hidden="true">
        <div
          className="mbs-read-progress-bar"
          style={{ width: `${progress}%` }}
        />
      </div>

      <article>
        <header className="mbs-article-hero">
          <div className="mbs-container">
            <div className="mbs-pad">
              <div className="mbs-article-topbar">
                <Link to={basePath} className="mbs-back-pill">
                  <ArrowLeft size={15} />
                  Back to Blog
                </Link>

                <div className="mbs-article-meta-pills">
                  <span className="mbs-blog-pill-lime">
                    {post.category}
                  </span>

                  <span>{post.readTime}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{post.date}</span>
                </div>
              </div>

              <motion.h1
                className="mbs-article-title"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {post.title}
              </motion.h1>

              <p className="mbs-article-excerpt">
                {post.excerpt}
              </p>

              <div className="mbs-article-author-bar">
                <div className="mbs-blog-byline">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                  />

                  <div className="mbs-blog-byline-text">
                    <strong>{post.author.name}</strong>
                    <span>{post.author.role}</span>
                  </div>
                </div>

                <div className="mbs-article-tags">
                  {post.tags.map((tag) => (
                    <span className="mbs-tag-pill" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="mbs-article-cover-wrap">
          <div className="mbs-container">
            <div className="mbs-pad">
              <div className="mbs-article-cover">
                <img
                  src={post.coverImage}
                  alt={post.title}
                />
              </div>
            </div>
          </div>
        </div>

        <section className="mbs-article-body-section">
          <div className="mbs-container">
            <div className="mbs-pad">
              <div className="mbs-article-layout">
                <aside className="mbs-article-sidebar">
                  {post.sections.length > 0 && (
                    <div className="mbs-sidebar-card">
                      <span className="mbs-sidebar-label">
                        In this article
                      </span>

                      <ul className="mbs-toc-list">
                        {post.sections.map((section) => (
                          <li key={section.id}>
                            <a href={`#${section.id}`}>
                              {section.heading}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {post.keyTakeaways?.length > 0 && (
                    <div className="mbs-sidebar-card">
                      <span className="mbs-sidebar-label">
                        Key takeaways
                      </span>

                      <ul className="mbs-takeaways-list">
                        {post.keyTakeaways.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <button
                    type="button"
                    className="mbs-share-btn"
                    onClick={handleCopyLink}
                  >
                    {copied ? (
                      <Check size={15} />
                    ) : (
                      <Link2 size={15} />
                    )}

                    {copied ? "Link copied" : "Copy article link"}
                  </button>
                </aside>

                <div className="mbs-article-prose">
                  <p className="mbs-article-intro">
                    {post.intro}
                  </p>

                  {post.sections.map((section) => (
                    <section
                      key={section.id}
                      id={section.id}
                      className="mbs-article-section"
                    >
                      <h2>{section.heading}</h2>

                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}

                      {section.quote && (
                        <blockquote className="mbs-article-quote">
                          &ldquo;{section.quote}&rdquo;
                        </blockquote>
                      )}

                      {section.checklist && (
                        <ul className="mbs-article-checklist">
                          {section.checklist.map((item) => (
                            <li key={item}>
                              <span
                                className="mbs-article-checklist-dot"
                                aria-hidden="true"
                              />

                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  ))}

                  <div className="mbs-article-author-box">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                    />

                    <div>
                      <h3>{post.author.name}</h3>

                      <span className="mbs-article-author-role">
                        {post.author.role}
                      </span>

                      <p>{post.author.bio}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </article>

      <section className="mbs-related-section">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-related-head">
              <div>
                <div className="mbs-eyebrow">
                  <span className="mbs-dot" aria-hidden="true" />
                  Keep reading
                </div>

                <h2 className="mbs-related-heading">
                  More from the studio blog
                </h2>
              </div>

              <GooeyButton to={basePath} variant="lime">
                All articles
              </GooeyButton>
            </div>

            <div className="mbs-blog-archive-grid">
              {relatedPosts.map((related, idx) => (
                <BlogCard
                  key={related.slug}
                  post={related}
                  index={idx}
                  basePath={basePath}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <NewsletterBand />
    </div>
  );
}

/* =========================================
   BLOG ARCHIVE PAGE
   CATEGORY-WISE CONTENT
========================================= */

function BlogArchiveView({ basePath = "/resources" }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const [visibleCount, setVisibleCount] = useState(
    INITIAL_GRID_COUNT
  );

  // Get selected category from URL
  const requestedCategory = searchParams.get("category") || "All";

  const activeCategory = BLOG_CATEGORIES.includes(requestedCategory)
    ? requestedCategory
    : "All";

  // Reset visible cards when category changes
  useEffect(() => {
    setVisibleCount(INITIAL_GRID_COUNT);
  }, [activeCategory]);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts = {};

    BLOG_CATEGORIES.forEach((category) => {
      counts[category] =
        category === "All"
          ? blogPosts.length
          : blogPosts.filter(
              (post) => post.category === category
            ).length;
    });

    return counts;
  }, []);

  // Filter posts according to category
  const filteredPosts = useMemo(() => {
    if (activeCategory === "All") {
      return blogPosts;
    }

    return blogPosts.filter(
      (post) => post.category === activeCategory
    );
  }, [activeCategory]);

  // Show selected number of cards
  const visiblePosts = filteredPosts.slice(0, visibleCount);

  const hasMore = visibleCount < filteredPosts.length;

  // Handle category selection
  const handleSelectCategory = (category) => {
    setVisibleCount(INITIAL_GRID_COUNT);

    if (category === "All") {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams(
        { category },
        { replace: true }
      );
    }
  };

  const resetFilters = () => {
    handleSelectCategory("All");
  };

  return (
    <main className="mbs-blogpage" id="blog-top">

      {/* CATEGORY NAVIGATION */}

      <div className="mbs-container">
        <div className="mbs-pad">
          <div className="mbs-blog-toolbar mbs-editorial-toolbar">

            <div className="mbs-blog-label">
              <span aria-hidden="true">•</span>
              The Blog
            </div>

            <div
              className="mbs-blog-filters mbs-editorial-filters"
              role="tablist"
              aria-label="Blog categories"
            >
              {BLOG_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectCategory(category)}
                    className={`mbs-editorial-category ${
                      isActive ? "is-active" : ""
                    }`}
                  >
                    <span className="mbs-editorial-category-name">
                      {category === "All"
                        ? "explore all"
                        : category.toLowerCase()}
                    </span>

                    <span className="mbs-editorial-count">
                      {String(
                        categoryCounts[category]
                      ).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>

          </div>
        </div>
      </div>

      {/* CATEGORY CONTENT */}

      <section className="mbs-blog-archive-section">
        <div className="mbs-container">
          <div className="mbs-pad">

            {/* Show category heading only after selection */}

            {activeCategory !== "All" && (
              <div className="mbs-category-heading">
                <span className="mbs-eyebrow">
                  <span className="mbs-dot" aria-hidden="true" />
                  Explore articles
                </span>

                <h1>{activeCategory}</h1>
              </div>
            )}

            {/* Category-wise blog cards */}

            {filteredPosts.length > 0 ? (
              <>
                <div className="mbs-blog-archive-grid">
                  {visiblePosts.map((post, index) => (
                    <BlogCard
                      key={post.slug}
                      post={post}
                      index={index}
                      basePath={basePath}
                    />
                  ))}
                </div>

                {/* Load more */}

                <div className="mbs-blog-loadmore">
                  <span className="mbs-blog-loadmore-status">
                    Showing {visiblePosts.length} of{" "}
                    {filteredPosts.length} articles
                  </span>

                  {hasMore && (
                    <GooeyButton
                      variant="dark"
                      onClick={() =>
                        setVisibleCount(
                          (previous) =>
                            previous + LOAD_MORE_STEP
                        )
                      }
                    >
                      Load more articles
                    </GooeyButton>
                  )}
                </div>
              </>
            ) : (
              <div className="mbs-blog-empty">
                <h3>No articles found</h3>

                <p>
                  There are no articles in this category yet.
                </p>

                <GooeyButton
                  variant="lime"
                  onClick={resetFilters}
                >
                  View all articles
                </GooeyButton>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* NEWSLETTER */}

      <NewsletterBand />

    </main>
  );
}

/* =========================================
   MAIN BLOG PAGE
========================================= */

export default function BlogPage({ basePath = "/resources" }) {
  const { slug } = useParams();

  const activePost =
    slug && slug !== "blog"
      ? blogPostMap[slug]
      : null;

  if (activePost) {
    return (
      <BlogArticleView
        post={activePost}
        basePath={basePath}
      />
    );
  }

  return (
    <BlogArchiveView basePath={basePath} />
  );
}
