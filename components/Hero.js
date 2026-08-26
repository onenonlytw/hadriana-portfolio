"use client";
import { useEffect, useRef, useState } from "react";

const BAR_HEIGHTS = [40, 65, 50, 80, 60, 95, 70];

export default function Hero() {
  const [value, setValue] = useState(0);
  const statRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const target = 1905;

    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    const el = statRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const duration = 1400;
            const startTime = performance.now();
            function tick(now) {
              const progress = Math.min((now - startTime) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setValue(Math.floor(eased * target));
              if (progress < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero__inner">
        <div className="hero__text">
          <p className="eyebrow">
            Programmer <span className="eyebrow__arrow">→</span> Data Analyst
          </p>
          <h1>
            I turn raw records into
            <br /> decisions someone <em>acts on</em>.
          </h1>
          <p className="hero__sub">
            Hadriana Nurul Pertiwi — a year of hands-on BI experience
            maintaining and extending the internal dashboard my unit's leadership uses to track 10,000+
            customer records, backed by a full-stack engineering background
            and a BNSP data science certification.
          </p>
          <div className="hero__actions">
            <a href="#featured" className="btn btn--primary">
              See the work
            </a>
            <a
              href="/CV_Hadriana-Nurul-Pertiwi.pdf"
              className="btn btn--ghost"
              download
            >
              Download CV
            </a>
          </div>
          <div className="hero__links">
            <a
              href="https://linkedin.com/in/hadriananp"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <span>·</span>
            <a
              href="https://github.com/onenonlytw"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="mockcard">
            <div className="mockcard__head">
              <span className="mockcard__title">
                REWANA — Revenue Overview
              </span>
              <span className="mockcard__badge">live</span>
            </div>
            <div className="mockcard__stat">
              <span className="mockcard__label">Realisasi Revenue</span>
              <span className="mockcard__value" ref={statRef}>
                {value.toLocaleString("id-ID")}
              </span>
            </div>
            <div className="mockcard__bars">
              {BAR_HEIGHTS.map((h, i) => (
                <span
                  key={i}
                  style={{
                    height: `${h}%`,
                    animationDelay: `${i * 0.08}s`,
                  }}
                />
              ))}
            </div>
            <div className="mockcard__foot">
              <span>KTI + KAL</span>
              <span>synced · 2s ago</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
