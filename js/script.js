document.documentElement.classList.add("has-js");

const revealItems = document.querySelectorAll(".reveal");
const profileStages = document.querySelectorAll(".profile__stage");
const heroScene = document.querySelector(".hero__scene");
const artworkSlots = document.querySelectorAll(".character-artwork");
const parallaxTargets = document.querySelectorAll(
  ".character-artwork, .profile__sun"
);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const supportsIntersectionObserver = typeof window.IntersectionObserver === "function";
let scrollFrame = 0;

artworkSlots.forEach((slot) => {
  const imagePath = slot.dataset.imagePath;
  const imageAlt = slot.dataset.imageAlt;
  const placeholder = slot.querySelector(".character-artwork__placeholder");
  const status = placeholder && placeholder.querySelector(".character-artwork__status");

  if (!imagePath || !imageAlt || !status) {
    console.error("Character artwork slot is missing its image path, alt text, or fallback.", slot);
    return;
  }

  const image = document.createElement("img");
  image.className = "character-artwork__image";
  image.alt = imageAlt;
  image.loading = "lazy";
  image.decoding = "async";
  image.addEventListener(
    "load",
    () => {
      slot.classList.add("has-image");
    },
    { once: true }
  );
  image.addEventListener(
    "error",
    () => {
      status.textContent = "Local image unavailable · placeholder shown";
      image.remove();
    },
    { once: true }
  );

  slot.append(image);
  image.src = imagePath;
});

const updateParallax = () => {
  scrollFrame = 0;

  if (!reduceMotion && !supportsIntersectionObserver) {
    const overscan = window.innerHeight * 0.08;
    const viewportBottom = window.innerHeight + overscan;

    revealItems.forEach((item) => {
      const bounds = item.getBoundingClientRect();
      const isVisible = bounds.bottom >= -overscan && bounds.top <= viewportBottom;
      item.classList.toggle("is-visible", isVisible);
    });

    profileStages.forEach((stage) => {
      const bounds = stage.getBoundingClientRect();
      const isActive = bounds.bottom >= -overscan && bounds.top <= viewportBottom;
      stage.classList.toggle("is-active", isActive);
    });
  }

  if (heroScene) {
    const heroOffset = Math.min(window.scrollY * 0.12, 72);
    heroScene.style.transform = `translate3d(0, ${heroOffset}px, 0) scale(1.035)`;
  }

  const viewportCenter = window.innerHeight / 2;

  parallaxTargets.forEach((target) => {
    const stage = target.closest(".profile__stage");
    if (!stage || !stage.classList.contains("is-active")) return;

    const bounds = stage.getBoundingClientRect();
    const stageCenter = bounds.top + bounds.height / 2;
    const offset = Math.max(-18, Math.min(18, (viewportCenter - stageCenter) * 0.025));
    target.style.setProperty("--parallax-offset", `${offset.toFixed(2)}px`);
  });
};

const scheduleParallaxUpdate = () => {
  if (scrollFrame !== 0) return;
  scrollFrame = window.requestAnimationFrame(updateParallax);
};

if (reduceMotion) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
  profileStages.forEach((stage) => stage.classList.add("is-active"));
} else if (supportsIntersectionObserver) {
  const visibilityObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const isStage = entry.target.classList.contains("profile__stage");
        entry.target.classList.toggle(isStage ? "is-active" : "is-visible", entry.isIntersecting);
        if (isStage) scheduleParallaxUpdate();
      });
    },
    { rootMargin: "80px 0px 80px 0px", threshold: 0 }
  );

  revealItems.forEach((item) => visibilityObserver.observe(item));
  profileStages.forEach((stage) => visibilityObserver.observe(stage));
}

if (!reduceMotion) {
  window.addEventListener("scroll", scheduleParallaxUpdate, { passive: true });
  window.addEventListener("resize", scheduleParallaxUpdate, { passive: true });
  scheduleParallaxUpdate();
}
