import React, { useLayoutEffect, useRef } from "react";
import { useParams } from "react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import ServicesHero from "../components/services/ServicesHero";
import ServicesExpertise from "../components/services/ServicesExpertise";
import ServicesProcess from "../components/services/ServicesProcess";
import ServiceDetail from "../components/services/ServiceDetail";
import StudioSlider from "../components/services/StudioSlider";
import ServiceCursor from "../components/common/ServiceCursor";
import { expertiseIndex } from "../data/servicesPage";
import "../styles/ServicesPage.css";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Dedicated services page (/services) with GSAP SplitText + ScrollTrigger
 * kinetic typography animations scoped exclusively to this page.
 */
export default function ServicesPage() {
  const { slug } = useParams();
  const pageRef = useRef(null);
  const service = slug ? expertiseIndex[slug] : null;

  useLayoutEffect(() => {
    if (slug || !pageRef.current) return undefined;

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
        // 1. Hero kinetic entrance (split each explicit line cleanly)
        const heroTl = gsap.timeline({ defaults: { ease: "expo.out" } });

        const heroLabel = pageRef.current.querySelector(".sp-hero .sp-hero-label");
        if (heroLabel) {
          heroTl.from(heroLabel, { y: 18, opacity: 0, duration: 0.6 }, 0);
        }

        const heroLines = gsap.utils.toArray(".sp-hero-line", pageRef.current);
        if (heroLines.length) {
          const titleSplit = SplitText.create(heroLines, {
            type: "words,chars",
            wordsClass: "sp-split-word",
          });
          splits.push(titleSplit);
          heroTl.from(
            titleSplit.chars,
            {
              yPercent: 115,
              rotateZ: 3,
              opacity: 0,
              duration: 0.95,
              stagger: { each: 0.016, from: "start" },
            },
            0.08
          );
        }

        const heroLead = pageRef.current.querySelector(".sp-hero-lead");
        if (heroLead) {
          const leadSplit = SplitText.create(heroLead, {
            type: "lines,words",
            mask: "lines",
            wordsClass: "sp-split-word",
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

        const heroMetrics = pageRef.current.querySelectorAll(".sp-hero-metric strong");
        if (heroMetrics.length) {
          heroTl.from(
            heroMetrics,
            {
              y: 26,
              opacity: 0,
              duration: 0.7,
              ease: "power3.out",
              stagger: 0.08,
            },
            0.45
          );
        }

        // 1b. Hero Devicon constellation entrance + subtle ambient float
        const heroDevTiles = gsap.utils.toArray(
          ".sp-hero-devicons .sp-dev-tile",
          pageRef.current
        );
        const heroDevGlyphs = gsap.utils.toArray(
          ".sp-hero-devicons .sp-dev-glyph",
          pageRef.current
        );
        if (heroDevGlyphs.length) {
          heroTl.from(
            heroDevGlyphs,
            {
              scale: 0.86,
              opacity: 0,
              duration: 1.1,
              ease: "power3.out",
              stagger: 0.1,
            },
            0.1
          );
        }
        if (heroDevTiles.length) {
          heroTl.from(
            heroDevTiles,
            {
              scale: 0.72,
              y: 18,
              opacity: 0,
              duration: 0.75,
              ease: "back.out(1.4)",
              stagger: { each: 0.045, from: "random" },
            },
            0.22
          );

          heroDevTiles.forEach((tile, idx) => {
            gsap.to(tile, {
              y: idx % 2 === 0 ? -7 : 7,
              rotation: idx % 2 === 0 ? "+=2.5" : "-=2.5",
              duration: 2.8 + (idx % 4) * 0.55,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
              delay: idx * 0.14,
            });
          });
        }

        // 2. Oversized display words ("Design", "Develop", "Support")
        const groupNames = gsap.utils.toArray(".sp-group-name", pageRef.current);
        groupNames.forEach((heading) => {
          const nameSplit = SplitText.create(heading, {
            type: "chars",
            mask: "chars",
          });
          splits.push(nameSplit);

          gsap.from(nameSplit.chars, {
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
              trigger: heading.closest(".sp-group") || heading,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });

          const groupStage = heading.closest(".sp-group-stage");
          const groupTiles = groupStage
            ? groupStage.querySelectorAll(".sp-dev-tile")
            : [];
          if (groupTiles.length) {
            gsap.from(groupTiles, {
              scale: 0.75,
              y: 20,
              opacity: 0,
              duration: 0.7,
              ease: "back.out(1.3)",
              stagger: 0.06,
              scrollTrigger: {
                trigger: groupStage,
                start: "top 86%",
                once: true,
              },
            });
          }
        });

        // 3. Section headings & group descriptions — masked line reveals
        const lineTargets = gsap.utils.toArray(
          ".sp-group-desc, .sp-section-heading, .sp-slider-head h2",
          pageRef.current
        );
        lineTargets.forEach((el) => {
          const lineSplit = SplitText.create(el, {
            type: "lines,words",
            mask: "lines",
            wordsClass: "sp-split-word",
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

        // 4. Service rows — kinetic stagger + hover character wave
        const serviceLists = gsap.utils.toArray(".sp-service-list", pageRef.current);
        serviceLists.forEach((list) => {
          const rows = list.querySelectorAll(".sp-service-row");
          gsap.from(rows, {
            y: 26,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
            stagger: 0.07,
            scrollTrigger: {
              trigger: list,
              start: "top 85%",
              once: true,
            },
          });
        });

        const serviceRows = gsap.utils.toArray(".sp-service-row", pageRef.current);
        serviceRows.forEach((row) => {
          const nameEl = row.querySelector(".sp-service-name");
          if (!nameEl) return;
          const rowSplit = SplitText.create(nameEl, {
            type: "words,chars",
            wordsClass: "sp-split-word",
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

          row.addEventListener("mouseenter", onEnter);
          hoverCleanups.push(() => row.removeEventListener("mouseenter", onEnter));
        });

        // 5. Closing CTA oversized headline — masked char cascade
        const closingLines = gsap.utils.toArray(".sp-closing-line", pageRef.current);
        if (closingLines.length) {
          const closingSplit = SplitText.create(closingLines, {
            type: "words,chars",
            wordsClass: "sp-split-word",
          });
          splits.push(closingSplit);

          gsap.from(closingSplit.chars, {
            yPercent: 115,
            rotateZ: 3,
            opacity: 0,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.02,
            scrollTrigger: {
              trigger: ".sp-closing-title",
              start: "top 85%",
              once: true,
            },
          });
        }

        const closingTiles = gsap.utils.toArray(
          ".sp-closing-devicons .sp-dev-tile",
          pageRef.current
        );
        if (closingTiles.length) {
          gsap.from(closingTiles, {
            scale: 0.75,
            y: 18,
            opacity: 0,
            duration: 0.75,
            ease: "back.out(1.4)",
            stagger: 0.07,
            scrollTrigger: {
              trigger: ".sp-closing-inner",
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
  }, [slug]);

  if (slug && service) {
    return <ServiceDetail service={service} />;
  }

  return (
    <div className="services-page" ref={pageRef}>
      <ServiceCursor />
      <ServicesHero />
      <ServicesExpertise />
      <ServicesProcess />
      <StudioSlider />
    </div>
  );
}
