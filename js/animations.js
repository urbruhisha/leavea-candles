gsap.registerPlugin(ScrollTrigger);

/* =========================
   MOTION PREFERENCES
========================= */

const motion = gsap.matchMedia();

motion.add("(prefers-reduced-motion: no-preference)", () => {
  /* =========================
           HERO ANIMATION
        ========================= */

  if (document.querySelector(".hero")) {
    const heroTL = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },
    });

    heroTL

      .from(".hero-heading h1", {
        yPercent: 110,
        duration: 1.2,
      })

      .from(
        ".hero-info > *",
        {
          y: 25,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
        },
        "-=0.65",
      );
  }
  /* =========================
   CATEGORY ANIMATION
========================= */

  if (document.querySelector(".category-card")) {
    gsap.from(".category-card > *", {
      y: 25,
      opacity: 0,
      duration: 0.7,
      stagger: 0.06,
      ease: "power3.out",

      scrollTrigger: {
        trigger: ".category-card",
        start: "top 85%",
        once: true,
      },
    });
  }
  /* =========================
   FEATURED COLLECTION
========================= */

  if (document.querySelector(".featured")) {
    gsap.from(".featured-header > *", {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",

      scrollTrigger: {
        trigger: ".featured-header",
        start: "top 85%",
        once: true,
      },
    });

    ScrollTrigger.batch("#featured-products .product-card", {
      start: "top 90%",
      once: true,

      onEnter: (cards) => {
        gsap.from(cards, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      },
    });
  }
  /* =========================
   HOW TO ORDER ANIMATION
========================= */

  if (document.querySelector(".how-to-order")) {
    gsap.from(".how-to-order .order-heading > *", {
      y: 25,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",

      scrollTrigger: {
        trigger: ".how-to-order",
        start: "top 85%",
        once: true,
      },
    });

    ScrollTrigger.batch(".order-grid > *", {
      start: "top 85%",
      once: true,

      onEnter: (steps) => {
        gsap.from(steps, {
          y: 35,
          opacity: 0,
          duration: 0.8,
          stagger: 0.18,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      },
    });
  }
  /* =========================
   BEHIND THE FLAME
========================= */

  if (document.querySelector(".behind-flame")) {
    const flameTL = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },

      scrollTrigger: {
        trigger: ".behind-flame",
        start: "top 80%",
        once: true,
      },
    });

    flameTL

      .from(".flame-image", {
        clipPath: "inset(0 0 100% 0)",
        duration: 1.2,
      })

      .from(
        ".flame-content > *",
        {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
        },
        "-=0.8",
      );
  }
  /* =========================
   FOOTER ANIMATION
========================= */

  if (document.querySelector(".footer-wordmark")) {
    gsap.from(".footer-wordmark", {
      y: 40,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",

      scrollTrigger: {
        trigger: ".footer-wordmark",
        start: "top 95%",
        once: true,
      },

      clearProps: "transform,opacity",
    });
  }
  /* =========================
   COLLECTION PAGE ANIMATION
========================= */

  if (document.querySelector(".collection-page")) {
    const collectionTL = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },
    });

    collectionTL

      .from(".collection-heading > *", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
      })

      .from(
        ".collection-toolbar",
        {
          y: 20,
          opacity: 0,
          duration: 0.7,
        },
        "-=0.4",
      )

      .from(
        ".collection-meta",
        {
          opacity: 0,
          duration: 0.5,
        },
        "-=0.3",
      );

    ScrollTrigger.batch("#collection-products .product-card", {
      start: "top 95%",
      once: true,

      onEnter: (cards) => {
        gsap.from(cards, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      },
    });
  }
});
