import { onPage } from "./page-lifecycle.js";

onPage("[data-knots]", (root, { on }) => {
  const video = root.querySelector("[data-knot-video]");
  const speedGroup = root.querySelector("[data-knot-speed]");
  if (video && speedGroup) {
    const buttons = [...speedGroup.querySelectorAll("button[data-rate]")];
    const applyRate = (rate) => {
      video.playbackRate = rate;
      for (const button of buttons) {
        button.setAttribute("aria-pressed", String(Number(button.dataset.rate) === rate));
      }
    };
    const active = buttons.find((button) => button.getAttribute("aria-pressed") === "true");
    applyRate(active ? Number(active.dataset.rate) : 1);
    on(speedGroup, "click", (event) => {
      const button = event.target.closest("button[data-rate]");
      if (!button) return;
      applyRate(Number(button.dataset.rate));
    });
  }

  const filters = root.querySelector("[data-knot-filters]");
  const cards = [...root.querySelectorAll("[data-knot-card]")];
  if (filters && cards.length) {
    const buttons = [...filters.querySelectorAll("button[data-filter]")];
    const status = root.querySelector("[data-knot-filter-status]");
    filters.hidden = false;
    const applyFilter = (group) => {
      let visible = 0;
      for (const card of cards) {
        const show = group === "all" || card.dataset.knotGroup === group;
        card.hidden = !show;
        if (show) visible += 1;
      }
      for (const button of buttons) {
        button.setAttribute("aria-pressed", String(button.dataset.filter === group));
      }
      if (status) {
        status.textContent = `${visible} ${visible === 1 ? "knot" : "knots"} shown.`;
      }
    };
    on(filters, "click", (event) => {
      const button = event.target.closest("button[data-filter]");
      if (!button) return;
      applyFilter(button.dataset.filter);
    });
  }
});
