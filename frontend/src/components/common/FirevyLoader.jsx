import React, { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { FIREVY_LOADER_STICKERS } from "./FirevyLoaderStickers";
import "../../styles/FirevyLoader.css";

gsap.registerPlugin(CustomEase);
CustomEase.create("fvyCurtain", ".77,0,.175,1");

/**
 * Full-screen #000000 opening preloader modeled after wethinkelastic.com:
 * 1. Waits for initial document load on a solid black curtain (scroll locked).
 * 2. Flips rapidly through 11 custom Firevy SVG brand stickers at 5fps (0.05s fade, 0.15s hold).
 * 3. Exits with a 1.2s counter-parallax upward curtain wipe (loader -100%, outer +100%, active sticker -100%).
 */
export default function FirevyLoader() {
  const loaderRef = useRef(null);
  const outerRef = useRef(null);
  const stageRef = useRef(null);
  const [done, setDone] = useState(false);

  useLayoutEffect(() => {
    document.getElementById("fvy-boot-bg")?.remove();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      window.__loaderActive = false;
      window.__loaderDone = true;
      document.documentElement.style.overflowY = "";
      document.body.style.overflowY = "";
      window.__lenis?.start();
      window.dispatchEvent(new CustomEvent("firevy:loader-complete"));
      setDone(true);
      return undefined;
    }

    const loaderEl = loaderRef.current;
    const outerEl = outerRef.current;
    const stageEl = stageRef.current;
    if (!loaderEl || !outerEl || !stageEl) return undefined;

    window.__loaderActive = true;
    window.__loaderDone = false;
    document.documentElement.style.overflowY = "hidden";
    document.body.style.overflowY = "hidden";
    window.__lenis?.stop();

    const frames = gsap.utils.toArray(
      stageEl.querySelectorAll(".fvy-loader-frame")
    );

    const fadeDuration = 0.05;
    const holdDuration = 0.15;
    const stagger = fadeDuration + holdDuration; // 0.20s per frame
    const repeatDelay = stagger * (frames.length - 1) + holdDuration; // 2.15s total

    let ctx;
    let safetyTimer;
    let started = false;

    const unlockScroll = () => {
      window.__loaderActive = false;
      document.documentElement.style.overflowY = "";
      document.body.style.overflowY = "";
      window.__lenis?.start();
    };

    const completeLoader = () => {
      unlockScroll();
      if (!window.__loaderDone) {
        window.__loaderDone = true;
        window.dispatchEvent(new CustomEvent("firevy:loader-complete"));
      }
    };

    const startSequence = () => {
      if (started) return;
      started = true;
      window.clearTimeout(safetyTimer);
      window.removeEventListener("load", startSequence);

      ctx = gsap.context(() => {
        gsap.set(frames, { autoAlpha: 1 });

        const flipTl = gsap.timeline({});
        flipTl.from(frames, {
          duration: fadeDuration,
          opacity: 0,
          stagger: {
            each: stagger,
            repeat: -1,
            repeatDelay,
          },
        });
        flipTl.to(
          frames,
          {
            duration: fadeDuration,
            opacity: 0,
            stagger: {
              each: stagger,
              repeat: -1,
              repeatDelay,
            },
          },
          stagger
        );

        gsap.delayedCall(repeatDelay, () => {
          const exitTl = gsap.timeline({
            onComplete: () => {
              flipTl.pause();
              gsap.set(loaderEl, { visibility: "hidden" });
              completeLoader();
              setDone(true);
            },
          });

          exitTl.to(
            loaderEl,
            { yPercent: -100, duration: 1.2, ease: "fvyCurtain" },
            "wipe"
          );
          exitTl.to(
            outerEl,
            { yPercent: 100, duration: 1.2, ease: "fvyCurtain" },
            "wipe"
          );
          exitTl.to(
            frames,
            { yPercent: -100, duration: 1.2, ease: "fvyCurtain" },
            "wipe"
          );
        });
      }, loaderEl);
    };

    if (document.readyState === "complete") {
      startSequence();
    } else {
      window.addEventListener("load", startSequence, { once: true });
      safetyTimer = window.setTimeout(startSequence, 1000);
    }

    return () => {
      window.clearTimeout(safetyTimer);
      window.removeEventListener("load", startSequence);
      ctx?.revert();
      unlockScroll();
    };
  }, []);

  if (done) return null;

  return (
    <div
      id="fvy-loader"
      ref={loaderRef}
      className="fvy-loader"
      role="status"
      aria-label="Loading Firevy"
    >
      <div className="fvy-loader-outer" ref={outerRef}>
        <div className="fvy-loader-inner">
          <div className="fvy-loader-stage" ref={stageRef}>
            {FIREVY_LOADER_STICKERS.map((sticker) => (
              <div
                key={sticker.id}
                className="fvy-loader-frame"
                aria-hidden="true"
              >
                {sticker.render()}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
