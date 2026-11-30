"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollObserver() {
  const pathname = usePathname();

  useEffect(() => {
    // Select all elements to animate on scroll
    const revealSelector = [
      ".reveal-on-scroll",
      ".reveal-up",
      ".reveal-left",
      ".reveal-right",
      ".reveal-scale",
      ".milestone-card",
      ".branch-card",
      ".matriarch-card",
      ".stat-item",
      ".about-magazine-block",
      ".anthem-showcase-box",
      ".oriki-video-showcase",
      ".oriki-audio-console",
      ".oriki-reader-suite",
      ".oriki-lexicon-box",
      ".contact-info-card",
      ".contact-form-card",
      ".contact-map-suite",
      ".tree-poster-card",
      ".portrait-gold-frame",
      ".story-column",
      ".visual-column",
      ".narrative-section",
      ".progenitor-showcase",
      ".roots-section",
    ].join(", ");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -40px 0px", // Trigger when 40px before entering viewport
        threshold: 0.1,
      }
    );

    // Allow DOM to render then attach observer
    const timer = setTimeout(() => {
      const targets = document.querySelectorAll(revealSelector);
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        // If element is already above the fold on initial load, show immediately
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add("is-revealed");
        } else {
          el.classList.remove("is-revealed");
          observer.observe(el);
        }
      });
    }, 120);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
