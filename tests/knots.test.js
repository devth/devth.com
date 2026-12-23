import { execFileSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { describe, it, expect } from "vite-plus/test";
import { parseHTML } from "linkedom";
import { KNOTS, SOURCE_VIDEO_URL } from "../scripts/knots-data.js";

const read = (path) => readFileSync(join("dist", path), "utf8");
const documentFor = (path) => parseHTML(read(path)).document;

describe("knots field guide contract", () => {
  it("documents all 10 verified knots in order with unique slugs and assets", () => {
    expect(KNOTS).toHaveLength(10);
    expect(KNOTS.map((knot) => knot.slug)).toEqual([
      "clove-hitch",
      "netting-knot",
      "tent-peg-hitch",
      "stake-locking-hitch",
      "bowline",
      "highwaymans-hitch",
      "truckers-hitch",
      "fabric-corner-hitch",
      "farrimond-friction-hitch",
      "swing-seat-hitch",
    ]);
    for (const knot of KNOTS) {
      expect(existsSync(join("dist/knots", `${knot.slug}.mp4`)), knot.slug + ".mp4").toBe(true);
      expect(existsSync(join("dist/knots", `${knot.slug}.jpg`)), knot.slug + ".jpg").toBe(true);
    }
  });

  it("renders the /knots index page with all 10 cards, posters, progressive filters, and source credit", () => {
    const doc = documentFor("knots/index.html");
    expect(doc.querySelector("h1").textContent).toBe("Knots");
    expect(doc.querySelector('meta[name="robots"]')).toBeNull();
    expect(doc.querySelector('link[rel="canonical"]').href).toBe("https://devth.com/knots");
    expect(doc.querySelector(`a[href="${SOURCE_VIDEO_URL}"]`)).not.toBeNull();
    expect(doc.body.textContent).toContain("Farrimond Friction Hitch");

    const filters = doc.querySelector("[data-knot-filters]");
    expect(filters).not.toBeNull();
    expect(filters.hasAttribute("hidden")).toBe(true);

    const cards = [...doc.querySelectorAll("[data-knot-card]")];
    expect(cards).toHaveLength(10);
    for (const [index, knot] of KNOTS.entries()) {
      const card = cards[index];
      expect(card.hasAttribute("hidden")).toBe(false);
      const link = card.querySelector("a.knot-card-link");
      expect(link.getAttribute("href")).toBe(`/knots/${knot.slug}`);
      expect(link.textContent).toContain(knot.name);
      const img = card.querySelector("img");
      expect(img.getAttribute("src")).toBe(`/knots/${knot.slug}.jpg`);
      expect(img.getAttribute("alt")).toBeTruthy();
    }
    expect(doc.body.innerHTML).not.toMatch(/NaN|undefined/);
  });

  it("renders every /knots/<slug> page with video, speed controls, SVG diagrams, and navigation", () => {
    for (const [index, knot] of KNOTS.entries()) {
      const path = `knots/${knot.slug}/index.html`;
      const doc = documentFor(path);
      expect(doc.querySelector("h1").textContent, knot.slug).toBe(knot.name);
      expect(doc.querySelector('meta[name="robots"]'), knot.slug).toBeNull();
      expect(doc.querySelector('link[rel="canonical"]').href, knot.slug).toBe(
        `https://devth.com/knots/${knot.slug}`,
      );
      expect(doc.querySelector('.knot-breadcrumb a[href="/knots"]'), knot.slug).not.toBeNull();

      // Video and poster
      const video = doc.querySelector("video[data-knot-video]");
      expect(video, knot.slug).not.toBeNull();
      expect(video.hasAttribute("controls"), knot.slug).toBe(true);
      expect(video.hasAttribute("loop"), knot.slug).toBe(true);
      expect(video.hasAttribute("muted"), knot.slug).toBe(true);
      expect(video.hasAttribute("playsinline"), knot.slug).toBe(true);
      expect(video.getAttribute("preload"), knot.slug).toBe("metadata");
      expect(video.getAttribute("poster"), knot.slug).toBe(`/knots/${knot.slug}.jpg`);
      const source = video.querySelector("source");
      expect(source.getAttribute("src"), knot.slug).toBe(`/knots/${knot.slug}.mp4`);
      expect(source.getAttribute("type"), knot.slug).toBe("video/mp4");

      // Speed toolbar
      const speedButtons = [...doc.querySelectorAll("[data-knot-speed] button[data-rate]")];
      expect(
        speedButtons.map((button) => [
          button.dataset.rate,
          button.textContent.trim(),
          button.getAttribute("aria-pressed"),
        ]),
        knot.slug,
      ).toEqual([
        ["0.25", "0.25×", "false"],
        ["0.5", "0.5×", "false"],
        ["1", "1×", "true"],
      ]);

      // Step-by-step SVG diagrams
      const diagrams = [...doc.querySelectorAll(".knot-diagram > svg")];
      expect(diagrams.length, knot.slug).toBeGreaterThanOrEqual(3);
      expect(diagrams.length, knot.slug).toBeLessThanOrEqual(4);
      for (const svg of diagrams) {
        expect(svg.getAttribute("viewBox"), knot.slug).toBe("0 0 240 180");
        expect(svg.getAttribute("role"), knot.slug).toBe("img");
        expect(svg.getAttribute("aria-label"), knot.slug).toBeTruthy();
        expect(svg.querySelectorAll(".knot-strand").length, knot.slug).toBeGreaterThanOrEqual(1);
        expect(svg.querySelectorAll(".knot-casing").length, knot.slug).toBeGreaterThanOrEqual(1);
      }

      // Legend and prev/next nav
      expect(doc.querySelectorAll(".knot-legend li"), knot.slug).toHaveLength(4);
      const prev = KNOTS[index - 1];
      const next = KNOTS[index + 1];
      if (prev) {
        expect(doc.querySelector(`.knot-navigation a[href="/knots/${prev.slug}"]`)).not.toBeNull();
      }
      if (next) {
        expect(doc.querySelector(`.knot-navigation a[href="/knots/${next.slug}"]`)).not.toBeNull();
      }
      expect(doc.querySelector('.knot-navigation a[href="/knots"]')).not.toBeNull();

      // Distinct hit counter
      const counter = doc.querySelector(".hit-counter img");
      expect(new URL(counter.src).searchParams.get("page"), knot.slug).toBe(`/knots/${knot.slug}`);

      // Stylesheet & module script
      expect(
        [...doc.querySelectorAll('link[rel="stylesheet"]')].some((link) =>
          /\/knots.*\.css$/.test(link.getAttribute("href")),
        ),
        knot.slug,
      ).toBe(true);
      expect(doc.body.innerHTML, knot.slug).not.toMatch(/NaN|undefined/);
    }

    // #9 caption correction callout
    const farrimond = documentFor("knots/farrimond-friction-hitch/index.html");
    const correction = farrimond.querySelector(".knot-correction");
    expect(correction).not.toBeNull();
    expect(correction.textContent).toContain("Trucker's Hitch");
    expect(correction.textContent).toContain("Farrimond Friction Hitch");
  });

  it("integrates /knots and all 10 knot pages into footer, sitemap, search, and counter pages", () => {
    const home = documentFor("index.html");
    expect(home.querySelector('.site-footer a[href="/knots"]').textContent).toBe("Knots");
    expect(home.querySelector('.site-header a[href="/knots"]')).toBeNull();

    const sitemap = read("sitemap.xml");
    expect(sitemap).toContain("https://devth.com/knots</loc>");
    for (const knot of KNOTS) {
      expect(sitemap).toContain(`https://devth.com/knots/${knot.slug}</loc>`);
    }

    const search = JSON.parse(read("search.json"));
    expect(search.some((entry) => entry.path === "/knots" && entry.title === "Knots")).toBe(true);
    for (const knot of KNOTS) {
      expect(
        search.some((entry) => entry.path === `/knots/${knot.slug}` && entry.title === knot.name),
        knot.slug,
      ).toBe(true);
    }

    execFileSync("node", ["scripts/counter-pages.js"]);
    const counterPages = JSON.parse(readFileSync("counter/.generated-pages.json", "utf8"));
    expect(counterPages).toContain("/knots");
    for (const knot of KNOTS) {
      expect(counterPages).toContain(`/knots/${knot.slug}`);
    }
  });

  it("maintains unique IDs, valid heading order, and accessible SVGs across all 11 knot pages", () => {
    const paths = ["knots/index.html", ...KNOTS.map((knot) => `knots/${knot.slug}/index.html`)];
    for (const path of paths) {
      const doc = documentFor(path);
      const ids = [...doc.querySelectorAll("[id]")].map((node) => node.id);
      expect(new Set(ids).size, path + " duplicate IDs").toBe(ids.length);

      // Verify heading outline never skips a level (e.g. h1 -> h3)
      const levels = [...doc.querySelectorAll("main h1, main h2, main h3, main h4")].map((node) =>
        Number(node.tagName[1]),
      );
      expect(levels[0], path).toBe(1);
      for (let i = 1; i < levels.length; i += 1) {
        expect(levels[i] - levels[i - 1], path).toBeLessThanOrEqual(1);
      }

      for (const svg of doc.querySelectorAll("main svg")) {
        const hidden = svg.getAttribute("aria-hidden") === "true";
        const labeled =
          svg.getAttribute("role") === "img" && Boolean(svg.getAttribute("aria-label"));
        expect(hidden || labeled, path + " svg a11y").toBe(true);
      }
    }
  });

  it("initializes playback speed controls and category filters cleanly across client-side navigation", async () => {
    const originalDocument = globalThis.document;
    try {
      const indexDoc = documentFor("knots/index.html");
      globalThis.document = indexDoc;
      const { mountPage, unmountPage } = await import("../src/page-lifecycle.js");
      await import("../src/knots.js");

      // Index filter progressive enhancement
      const filters = indexDoc.querySelector("[data-knot-filters]");
      expect(filters.hidden).toBe(false);
      const loopsBtn = filters.querySelector('button[data-filter="loops"]');
      loopsBtn.click();
      expect(loopsBtn.getAttribute("aria-pressed")).toBe("true");
      const visibleCards = [...indexDoc.querySelectorAll("[data-knot-card]")].filter(
        (card) => !card.hidden,
      );
      expect(visibleCards).toHaveLength(2);
      expect(indexDoc.querySelector("[data-knot-filter-status]").textContent).toBe(
        "2 knots shown.",
      );

      // Simulate client-side navigation to a knot detail page
      unmountPage();
      const detailDoc = documentFor("knots/clove-hitch/index.html");
      globalThis.document = detailDoc;
      const video = detailDoc.querySelector("[data-knot-video]");
      video.playbackRate = 1;
      mountPage();

      const slowBtn = detailDoc.querySelector('[data-knot-speed] button[data-rate="0.25"]');
      const halfBtn = detailDoc.querySelector('[data-knot-speed] button[data-rate="0.5"]');
      const normalBtn = detailDoc.querySelector('[data-knot-speed] button[data-rate="1"]');
      expect(video.playbackRate).toBe(1);
      expect(normalBtn.getAttribute("aria-pressed")).toBe("true");

      slowBtn.click();
      expect(video.playbackRate).toBe(0.25);
      expect(slowBtn.getAttribute("aria-pressed")).toBe("true");
      expect(normalBtn.getAttribute("aria-pressed")).toBe("false");

      halfBtn.click();
      expect(video.playbackRate).toBe(0.5);
      expect(halfBtn.getAttribute("aria-pressed")).toBe("true");
      expect(slowBtn.getAttribute("aria-pressed")).toBe("false");

      unmountPage();
    } finally {
      globalThis.document = originalDocument;
    }
  });
});
