document.documentElement.classList.add("js");

const revealTargets = Array.from(document.querySelectorAll(".reveal"));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const heroVisual = document.querySelector(".hero-visual");

if (!("IntersectionObserver" in window)) {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px 0px -12% 0px",
      threshold: 0.18,
    }
  );

  revealTargets.forEach((target) => observer.observe(target));
}

const updateHeroGlide = () => {
  if (reduceMotion.matches) {
    document.documentElement.style.removeProperty("--copy-scroll-shift");
    document.documentElement.style.removeProperty("--stage-scroll-shift");
    return;
  }

  const progress = Math.min(window.scrollY, 640);
  document.documentElement.style.setProperty(
    "--copy-scroll-shift",
    `${Math.round(progress * -0.03)}px`
  );
  document.documentElement.style.setProperty(
    "--stage-scroll-shift",
    `${Math.round(progress * -0.08)}px`
  );
};

let ticking = false;

window.addEventListener(
  "scroll",
  () => {
    if (ticking) {
      return;
    }

    ticking = true;
    window.requestAnimationFrame(() => {
      updateHeroGlide();
      ticking = false;
    });
  },
  { passive: true }
);

if (typeof reduceMotion.addEventListener === "function") {
  reduceMotion.addEventListener("change", updateHeroGlide);
} else if (typeof reduceMotion.addListener === "function") {
  reduceMotion.addListener(updateHeroGlide);
}

updateHeroGlide();

if (heroVisual) {
  heroVisual.addEventListener(
    "pointermove",
    (event) => {
      if (reduceMotion.matches) {
        return;
      }

      const rect = heroVisual.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      document.documentElement.style.setProperty(
        "--hero-tilt-x",
        `${(x * 4).toFixed(2)}deg`
      );
      document.documentElement.style.setProperty(
        "--hero-tilt-y",
        `${(y * -3).toFixed(2)}deg`
      );
    },
    { passive: true }
  );

  heroVisual.addEventListener("pointerleave", () => {
    document.documentElement.style.setProperty("--hero-tilt-x", "0deg");
    document.documentElement.style.setProperty("--hero-tilt-y", "0deg");
  });
}
