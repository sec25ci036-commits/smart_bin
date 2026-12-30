
import { useEffect, useRef, useState } from "react";
import "./SiteEffects.css";

export default function SiteEffects() {
  const cursorRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  // Premium loading screen
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 1300);

    return () => window.clearTimeout(timer);
  }, []);

  // Custom glowing cursor
  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    const moveCursor = (event) => {
      if (!cursorRef.current) return;

      cursorRef.current.style.transform =
        `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    };

    window.addEventListener("pointermove", moveCursor, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", moveCursor);
    };
  }, []);

  // Scroll progress and back-to-top visibility
  useEffect(() => {
    let frame = null;

    const updateScroll = () => {
      if (frame !== null) return;

      frame = window.requestAnimationFrame(() => {
        const scrollHeight =
          document.documentElement.scrollHeight -
          window.innerHeight;

        const percentage = scrollHeight > 0
          ? (window.scrollY / scrollHeight) * 100
          : 0;

        setProgress(percentage);
        setShowTop(window.scrollY > 400);

        frame = null;
      });
    };

    window.addEventListener("scroll", updateScroll, {
      passive: true,
    });

    updateScroll();

    return () => {
      window.removeEventListener("scroll", updateScroll);

      if (frame !== null) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <>
      {loading && (
        <div className="sb-loader">
          <div className="sb-loader-content">
            <span className="sb-loader-icon">✳</span>

            <h2>
              Smart Bin<span>.</span>
            </h2>

            <p>SMARTER WASTE MANAGEMENT</p>

            <div className="sb-loader-line">
              <span />
            </div>
          </div>
        </div>
      )}

      <div
        className="sb-scroll-progress"
        style={{ width: `${progress}%` }}
      />

      <div
        ref={cursorRef}
        className="sb-custom-cursor"
        aria-hidden="true"
      />

      {showTop && (
        <button
          type="button"
          className="sb-back-top"
          aria-label="Back to top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
        >
          ↑
        </button>
      )}
    </>
  );
}
