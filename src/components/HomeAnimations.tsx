"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function HomeAnimations() {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const ease = "power2.out";

      gsap
        .timeline({ defaults: { ease, duration: 0.8 } })
        .from(".gsap-header", { autoAlpha: 0, duration: 0.7, clearProps: "opacity,visibility" })
        .from(".gsap-hero-split", { autoAlpha: 0, duration: 0.9 }, "-=0.35")
        .from(".gsap-hero-title", { y: 24, autoAlpha: 0, duration: 0.9 }, "-=0.55")
        .from(
          ".gsap-hero-content > *",
          { y: 14, autoAlpha: 0, stagger: 0.12, duration: 0.7 },
          "-=0.5"
        );

      const reveal = (selector: string, vars: gsap.TweenVars, trigger?: string) => {
        const el = document.querySelector(trigger || selector);
        if (!el) return;
        gsap.from(selector, {
          ...vars,
          ease,
          duration: vars.duration ?? 0.8,
          scrollTrigger: {
            trigger: trigger || selector,
            start: "top 88%",
            once: true,
          },
        });
      };

      reveal(".gsap-fade-in", { y: 16, autoAlpha: 0, duration: 0.7 });
      reveal(".gsap-fade-up", { y: 20, autoAlpha: 0, duration: 0.8 }, ".listings-header");
      reveal(".gsap-card", { y: 28, autoAlpha: 0, stagger: 0.12, duration: 0.8 }, ".cards-container");
      reveal(".gsap-list-row", { y: 16, autoAlpha: 0, stagger: 0.08, duration: 0.6 }, ".property-list");

      const parallax = document.querySelector(".gsap-parallax-img");
      if (parallax) {
        gsap.to(".gsap-parallax-img", {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: ".footer-banner",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }

      reveal(".gsap-banner-text", { y: 20, autoAlpha: 0, duration: 0.9 }, ".footer-banner");
      reveal(".share-preview-header.gsap-fade-up", { y: 20, autoAlpha: 0, duration: 0.8 }, ".share-preview-section");
      reveal(".gsap-share-card", { y: 24, autoAlpha: 0, stagger: 0.12, duration: 0.8 }, ".share-preview-grid");
      reveal(".gsap-cta > *", { y: 18, autoAlpha: 0, stagger: 0.1, duration: 0.8 }, ".cta-section");
    });

    return () => ctx.revert();
  }, []);

  return null;
}
