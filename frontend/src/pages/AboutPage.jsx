import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import AboutHero from "../components/sections/AboutHero";
import OurStory from "../components/sections/OurStory";
import OurApproach from "../components/sections/OurApproach";
import OurTeam from "../components/sections/OurTeam";
import WhyFirevy from "../components/sections/WhyFirevy";
import Testimonials from "../components/sections/Testimonials";
import AboutCTA from "../components/sections/AboutCTA";
import StudioSlider from "../components/services/StudioSlider";
import "../styles/ServicesPage.css";
import "../styles/AboutPage.css";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Dedicated Firevy About Us page (/about) in the MadeByShape-inspired
 * editorial layout with GSAP SplitText + ScrollTrigger kinetic typography.
 */
export default function AboutPage() {
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    if (!pageRef.current) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return undefined;

    let ctx;
    let cancelled = false;
    const splits = [];
    const hoverCleanups = [];

    const runAnimations = () => {
      if (cancelled || !pageRef.current) return;

      ctx = gsap.context(() => {
        // 1. Hero kinetic entrance
        const heroTl = gsap.timeline({ defaults: { ease: "expo.out" } });

        const heroLabel = pageRef.current.querySelector(".ab-hero .ab-label");
        if (heroLabel) {
          heroTl.from(heroLabel, { y: 18, opacity: 0, duration: 0.6 }, 0);
        }

        const heroLines = gsap.utils.toArray(".ab-hero-line", pageRef.current);
        if (heroLines.length) {
          const titleSplit = SplitText.create(heroLines, {
            type: "words,chars",
            wordsClass: "ab-split-word",
          });
          splits.push(titleSplit);
          heroTl.from(
            titleSplit.chars,
            {
              yPercent: 115,
              rotateZ: 3,
              opacity: 0,
              duration: 0.95,
              stagger: { each: 0.014, from: "start" },
            },
            0.08
          );
        }

        const heroLead = pageRef.current.querySelector(".ab-hero-lead");
        if (heroLead) {
          const leadSplit = SplitText.create(heroLead, {
            type: "lines,words",
            mask: "lines",
            wordsClass: "ab-split-word",
          });
          splits.push(leadSplit);
          heroTl.from(
            leadSplit.lines,
            {
              yPercent: 110,
              opacity: 0,
              duration: 0.85,
              ease: "power4.out",
              stagger: 0.08,
            },
            0.32
          );
        }

        const heroBody = pageRef.current.querySelector(".ab-hero-body");
        if (heroBody) {
          heroTl.from(
            heroBody,
            { y: 18, opacity: 0, duration: 0.7, ease: "power3.out" },
            0.46
          );
        }

        // 2. Oversized display word ("Approach") — char cascade + horizontal scrub
        const giantWords = gsap.utils.toArray(".ab-giant-word", pageRef.current);
        giantWords.forEach((heading) => {
          const wordSplit = SplitText.create(heading, {
            type: "chars",
            mask: "chars",
          });
          splits.push(wordSplit);

          gsap.from(wordSplit.chars, {
            yPercent: 115,
            rotateZ: 4,
            opacity: 0,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.045,
            scrollTrigger: {
              trigger: heading,
              start: "top 86%",
              once: true,
            },
          });

          gsap.to(heading, {
            x: () => (window.innerWidth > 680 ? -28 : -10),
            ease: "none",
            scrollTrigger: {
              trigger: heading.closest(".ab-approach") || heading,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        });

        // 3. Section headings & narrative leads — masked line reveals
        const lineTargets = gsap.utils.toArray(
          ".ab-showcase-statement, .ab-story-heading, .ab-story-lead, .ab-approach-desc, .ab-section-title, .ab-testimonials-intro h2, .sp-slider-head h2",
          pageRef.current
        );
        lineTargets.forEach((el) => {
          const lineSplit = SplitText.create(el, {
            type: "lines,words",
            mask: "lines",
            wordsClass: "ab-split-word",
          });
          splits.push(lineSplit);

          gsap.from(lineSplit.lines, {
            yPercent: 110,
            opacity: 0,
            duration: 0.85,
            ease: "power4.out",
            stagger: 0.08,
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          });
        });

        // 4. Studio metrics count-in lift
        const storyMetrics = pageRef.current.querySelectorAll(
          ".ab-metric-item strong"
        );
        if (storyMetrics.length) {
          gsap.from(storyMetrics, {
            y: 24,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: {
              trigger: ".ab-metrics-row",
              start: "top 88%",
              once: true,
            },
          });
        }

        // 5. Interactive approach row titles — hover character wave
        const approachTriggers = gsap.utils.toArray(
          ".ab-approach-trigger",
          pageRef.current
        );
        approachTriggers.forEach((trigger) => {
          const titleEl = trigger.querySelector(".ab-approach-heading h3");
          if (!titleEl) return;
          const rowSplit = SplitText.create(titleEl, {
            type: "words,chars",
            wordsClass: "ab-split-word",
          });
          splits.push(rowSplit);

          const onEnter = () => {
            if (window.matchMedia("(pointer: coarse)").matches) return;
            gsap.fromTo(
              rowSplit.chars,
              { y: 0 },
              {
                y: -4,
                duration: 0.22,
                ease: "power2.out",
                stagger: { each: 0.012, yoyo: true, repeat: 1 },
                overwrite: "auto",
              }
            );
          };

          trigger.addEventListener("mouseenter", onEnter);
          hoverCleanups.push(() =>
            trigger.removeEventListener("mouseenter", onEnter)
          );
        });

        // 6. Closing CTA oversized headline — masked char cascade
        const closingLines = gsap.utils.toArray(
          ".ab-closing-line",
          pageRef.current
        );
        if (closingLines.length) {
          const closingSplit = SplitText.create(closingLines, {
            type: "words,chars",
            wordsClass: "ab-split-word",
          });
          splits.push(closingSplit);

          gsap.from(closingSplit.chars, {
            yPercent: 115,
            rotateZ: 3,
            opacity: 0,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.018,
            scrollTrigger: {
              trigger: ".ab-closing-title",
              start: "top 86%",
              once: true,
            },
          });
        }
      }, pageRef);

      ScrollTrigger.refresh();
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(runAnimations);
    } else {
      runAnimations();
    }

    return () => {
      cancelled = true;
      hoverCleanups.forEach((fn) => fn());
      splits.forEach((s) => s.revert());
      ctx?.revert();
    };
  }, []);

  return (
    <div className="about-page" ref={pageRef}>
      <AboutHero />
      <OurStory />
      <OurApproach />
      <OurTeam />
      <WhyFirevy />
      <Testimonials />
      <AboutCTA />
      <StudioSlider />
    </div>
  );
}
