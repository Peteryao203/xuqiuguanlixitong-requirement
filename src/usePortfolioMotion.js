import { useEffect } from "react";

export default function usePortfolioMotion() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    let cancelled = false;
    let cleanup = () => {};

    const initializeMotion = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger")
      ]);

      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

      const ctx = gsap.context(() => {
        gsap.set(".top-nav", { y: -28, autoAlpha: 0 });
        gsap.set(".hero-topline", { y: -34, autoAlpha: 0 });
        gsap.set(".title-lockup", { clipPath: "inset(0 100% 0 0)" });
        gsap.set(".title-lockup h1", { x: -82, scaleX: 0.82, transformOrigin: "left center" });
        gsap.set(".hero-subtitle", { y: 36, autoAlpha: 0, clipPath: "inset(0 0 100% 0)" });
        gsap.set(".hero-tags span", { y: 34, autoAlpha: 0, scaleX: 0.72, transformOrigin: "center center" });
        gsap.set(".hero-results > *", { y: 42, autoAlpha: 0 });
        gsap.set(".hero-rays", { autoAlpha: 0, scale: 1.08 });

        const opening = gsap.timeline({
          defaults: { ease: "power4.out" }
        });

        opening
          .to(".hero-rays", { autoAlpha: 0.78, scale: 1, duration: 2.2, ease: "power2.out" })
          .to(".top-nav", { y: 0, autoAlpha: 1, duration: 1.2 }, 0.18)
          .to(".hero-topline", { y: 0, autoAlpha: 1, duration: 1.25 }, 0.36)
          .to(".title-lockup", { clipPath: "inset(0 0% 0 0)", duration: 1.45 }, 0.72)
          .to(".title-lockup h1", { x: 0, scaleX: 1, duration: 1.45 }, 0.72)
          .to(".app-symbol", { rotate: 0, scale: 1, duration: 1.1, ease: "expo.out" }, 0.8)
          .to(".hero-subtitle", { y: 0, autoAlpha: 1, clipPath: "inset(0 0 0% 0)", duration: 1.25 }, 1.12)
          .to(".hero-tags span", { y: 0, autoAlpha: 1, scaleX: 1, duration: 1, stagger: 0.14 }, 1.42)
          .to(".hero-results > *", { y: 0, autoAlpha: 1, duration: 1.2, stagger: 0.12 }, 1.72);

        gsap.utils.toArray(".case-section").forEach((section) => {
          const headingLabel = section.querySelector(".section-head span");
          const headingTitle = section.querySelector(".section-head h2");
          const headingNote = section.querySelector(".section-head p");
          const cards = section.querySelectorAll(".page-spread");

          if (!headingLabel || !headingTitle || !headingNote) return;

          gsap.set([headingLabel, headingTitle, headingNote], { autoAlpha: 0 });
          gsap.set(headingLabel, { y: 64, scale: 2.4, transformOrigin: "left center" });
          gsap.set(headingTitle, { y: 82, scale: 1.28, clipPath: "inset(0 0 100% 0)", transformOrigin: "left bottom" });
          gsap.set(headingNote, { y: 44 });
          gsap.set(cards, { y: 96, autoAlpha: 0, clipPath: "inset(18% 0 0 0)" });

          const sectionTl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top 78%",
              end: "bottom top",
              toggleActions: "play none none none"
            },
            defaults: { ease: "power4.out" }
          });

          sectionTl
            .to(headingLabel, { y: 0, scale: 1, autoAlpha: 1, duration: 1.05 })
            .to(headingTitle, { y: 0, scale: 1, autoAlpha: 1, clipPath: "inset(0 0 0% 0)", duration: 1.2 }, 0.12)
            .to(headingNote, { y: 0, autoAlpha: 1, duration: 1 }, 0.34)
            .to(cards, { y: 0, autoAlpha: 1, clipPath: "inset(0% 0 0 0)", duration: 1.15, stagger: 0.18 }, 0.58);
        });

        gsap.utils.toArray(".page-frame").forEach((frame) => {
          if (!frame.isConnected) return;

          const image = frame.querySelector(":scope > img");

          gsap.fromTo(
            frame,
            { clipPath: "inset(0 0 18% 0)" },
            {
              clipPath: "inset(0 0 0% 0)",
              duration: 1.2,
              ease: "power3.out",
              scrollTrigger: {
                trigger: frame,
                start: "top 84%",
                end: "bottom top",
                toggleActions: "play none none none"
              }
            }
          );

          if (image) {
            gsap.fromTo(
              image,
              { yPercent: -3, scale: 1.055 },
              {
                yPercent: 3,
                scale: 1.015,
                ease: "none",
                scrollTrigger: {
                  trigger: frame,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8
                }
              }
            );
          }
        });

        gsap.utils.toArray(".background-card, .strategy-card, .conclusion-card, .process-step").forEach((card, index) => {
          if (!card.isConnected) return;

          gsap.fromTo(
            card,
            { y: 48, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 1,
              delay: (index % 6) * 0.08,
              ease: "power4.out",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                end: "bottom top",
                toggleActions: "play none none none"
              }
            }
          );
        });

        requestAnimationFrame(() => ScrollTrigger.refresh());
      });

      cleanup = () => {
        ctx.revert();
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    };

    initializeMotion();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);
}
