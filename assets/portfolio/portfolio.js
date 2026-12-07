(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  let preference;
  try {
    preference = localStorage.getItem("portfolio-theme");
  } catch {
    // A theme can still be chosen when browser storage is unavailable.
  }

  function applyTheme() {
    const dark = preference === "dark" || (preference !== "light" && systemTheme.matches);
    root.dataset.theme = dark ? "dark" : "light";
    const toggle = document.querySelector(".theme-toggle");
    if (toggle) toggle.setAttribute("aria-pressed", String(dark));
  }

  applyTheme();
  systemTheme.addEventListener("change", applyTheme);

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".theme-toggle");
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
