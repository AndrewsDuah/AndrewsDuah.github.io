(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let preference;
  try {
    preference = localStorage.getItem("portfolio-theme");
  } catch {
    // A theme can still be chosen when browser storage is unavailable.
  }

  const redrawers = [];

  function applyTheme() {
    const dark = preference === "dark" || (preference !== "light" && systemTheme.matches);
    root.dataset.theme = dark ? "dark" : "light";
    const toggle = document.querySelector(".theme-toggle");
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(dark));
      toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    }
    for (const redraw of redrawers) redraw(false);
  }

  applyTheme();
  systemTheme.addEventListener("change", applyTheme);
  if ("IntersectionObserver" in window && !reducedMotion.matches) root.classList.add("js-reveal");

  // Small deterministic PRNG so the event display looks the same on every visit.
  function rng(seed) {
    return () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
  }

  // Draws a collider "event display": detector layers and curved charged-particle tracks
  // bending in a solenoidal field, emanating from a single interaction vertex.
  function eventDisplay(canvas, seed) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let frame;

    function build(width, height) {
      const random = rng(seed);
      const vx = width * (width > 860 ? 0.8 : 0.72);
      const vy = height * 0.48;
      const reach = Math.max(width, height) * 0.75;
      const tracks = [];
      for (let i = 0; i < 26; i++) {
        const angle = random() * Math.PI * 2;
        const curvature = (random() - 0.5) * (random() < 0.3 ? 0.012 : 0.004);
        const length = reach * (0.35 + random() * 0.65);
        tracks.push({ angle, curvature, length, color: Math.floor(random() * 4), width: 0.8 + random() * 1.4 });
      }
      const jets = [];
      for (let i = 0; i < 3; i++) jets.push({ angle: random() * Math.PI * 2, spread: 0.12 + random() * 0.1 });
      return { vx, vy, tracks, jets, reach };
    }

    function draw(progress, scene, width, height) {
      const styles = getComputedStyle(root);
      const colors = styles.getPropertyValue("--track-colors").replace(/"/g, "").split(",");
      const line = styles.getPropertyValue("--control-line").trim();
      ctx.clearRect(0, 0, width, height);
      const { vx, vy } = scene;

      // Detector layers (tracker, calorimeter, muon system).
      ctx.lineWidth = 1;
      ctx.strokeStyle = line;
      const radii = [0.08, 0.14, 0.2, 0.34, 0.5, 0.66];
      radii.forEach((r, index) => {
        ctx.globalAlpha = index < 3 ? 0.55 : 0.35;
        ctx.setLineDash(index >= 4 ? [4, 6] : []);
        ctx.beginPath();
        ctx.arc(vx, vy, scene.reach * r, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Calorimeter energy deposits along jet directions.
      for (const jet of scene.jets) {
        ctx.globalAlpha = 0.14 * progress;
        ctx.fillStyle = colors[1];
        ctx.beginPath();
        ctx.moveTo(vx, vy);
        ctx.arc(vx, vy, scene.reach * 0.34 * progress, jet.angle - jet.spread, jet.angle + jet.spread);
        ctx.closePath();
        ctx.fill();
      }

      // Tracks: arcs of circles (helix projected on the transverse plane).
      for (const track of scene.tracks) {
        const length = track.length * progress;
        const steps = 60;
        ctx.globalAlpha = 0.75;
        ctx.strokeStyle = colors[track.color] || colors[0];
        ctx.lineWidth = track.width;
        ctx.beginPath();
        let x = vx;
        let y = vy;
        let heading = track.angle;
        ctx.moveTo(x, y);
        for (let s = 0; s < steps; s++) {
          const ds = length / steps;
          heading += track.curvature * ds;
          x += Math.cos(heading) * ds;
          y += Math.sin(heading) * ds;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
        if (progress >= 1) {
          ctx.fillStyle = ctx.strokeStyle;
          ctx.beginPath();
          ctx.arc(x, y, track.width + 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Interaction vertex.
      ctx.globalAlpha = 1;
      ctx.fillStyle = colors[3] || colors[0];
      ctx.beginPath();
      ctx.arc(vx, vy, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    function render(animate) {
      cancelAnimationFrame(frame);
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * ratio);
      canvas.height = Math.round(rect.height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const scene = build(rect.width, rect.height);
      if (!animate || reducedMotion.matches) {
        draw(1, scene, rect.width, rect.height);
        return;
      }
      const start = performance.now();
      const duration = 1800;
      function step(now) {
        const t = Math.min(1, Math.max(0, now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        draw(eased, scene, rect.width, rect.height);
        if (t < 1) frame = requestAnimationFrame(step);
      }
      frame = requestAnimationFrame(step);
    }

    redrawers.push(render);
    render(true);
    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => render(false), 150);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".theme-toggle");
    if (toggle) {
      toggle.hidden = false;
      applyTheme();
      toggle.addEventListener("click", () => {
        preference = root.dataset.theme === "dark" ? "light" : "dark";
        try {
          localStorage.setItem("portfolio-theme", preference);
        } catch {
          // Keep the selected theme for this page.
        }
        applyTheme();
      });
    }

    document.querySelectorAll("canvas.tracks").forEach((canvas, index) => eventDisplay(canvas, 20260708 + index * 97 + location.pathname.length));

    // Reading progress bar and back-to-top button.
    const progress = document.querySelector(".scroll-progress");
    const backToTop = document.querySelector(".back-to-top");
    let ticking = false;
    function updateScroll() {
      ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      if (backToTop) backToTop.hidden = window.scrollY < 600;
    }
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateScroll);
        }
      },
      { passive: true }
    );
    updateScroll();
    if (backToTop) {
      backToTop.addEventListener("click", (event) => {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
        document.querySelector(".wordmark")?.focus({ preventScroll: true });
      });
    }

    // Copy-to-clipboard buttons (contact page).
    for (const button of document.querySelectorAll("[data-copy]")) {
      button.hidden = false;
      const label = button.textContent;
      button.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(button.dataset.copy);
          button.textContent = "Copied ✓";
        } catch {
          button.textContent = "Press Ctrl+C to copy";
        }
        setTimeout(() => (button.textContent = label), 2000);
      });
    }

    // Reveal content as it scrolls into view.
    if (root.classList.contains("js-reveal")) {
      const targets = document.querySelectorAll(
        ".stats, .section-heading, .interest-card, .feature-card, .timeline li, .project-spotlight, .cta, .research-card, .project-card, .presentation-card, .work-card, .detail-aside, .research-detail"
      );
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const target = entry.target;
              target.classList.add("is-visible");
              observer.unobserve(target);
              // Hand control back to the element's own hover transitions once revealed.
              setTimeout(() => {
                target.classList.remove("reveal", "is-visible");
                target.style.transitionDelay = "";
              }, 1000);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      targets.forEach((target, index) => {
        target.classList.add("reveal");
        target.style.transitionDelay = `${(index % 4) * 70}ms`;
        observer.observe(target);
      });
    }

    const filters = document.querySelector(".presentation-filters");
    if (!filters) return;
    const buttons = [...filters.querySelectorAll("button")];
    const cards = [...document.querySelectorAll(".presentation-card")].map((card) => ({
      card,
      venues: [...card.querySelectorAll("[data-kind]")],
    }));
    const status = document.querySelector("#presentation-status");
    filters.hidden = false;

    for (const button of buttons) {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        let count = 0;
        for (const { card, venues } of cards) {
          for (const venue of venues) {
            venue.hidden = filter !== "all" && !venue.dataset.kind.split(" ").includes(filter);
          }
          card.hidden = venues.every((venue) => venue.hidden);
          count += venues.filter((venue) => !venue.hidden).length;
        }
        for (const option of buttons) {
          option.setAttribute("aria-pressed", String(option === button));
        }
        status.textContent = `${count} conference ${count === 1 ? "appearance" : "appearances"} shown.`;
      });
    }
  });
})();
