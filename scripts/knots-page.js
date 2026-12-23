import { KNOTS, KNOT_GROUPS, SOURCE_VIDEO_URL } from "./knots-data.js";

const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char],
  );

const legendMarkup = `<ul class="knot-legend" aria-label="Diagram legend">
  <li><svg class="knot-legend-swatch" viewBox="0 0 36 14" aria-hidden="true" focusable="false"><path class="knot-strand knot-standing" d="M3 7H33"/></svg><span>Standing part</span></li>
  <li><svg class="knot-legend-swatch" viewBox="0 0 36 14" aria-hidden="true" focusable="false"><path class="knot-strand knot-working" d="M3 7H29"/><circle class="knot-tip knot-tip-working" cx="29" cy="7" r="3.5"/></svg><span>Working end</span></li>
  <li><svg class="knot-legend-swatch" viewBox="0 0 36 14" aria-hidden="true" focusable="false"><rect class="knot-anchor-body" x="4" y="2" width="28" height="10" rx="2"/></svg><span>Anchor</span></li>
  <li><svg class="knot-legend-swatch" viewBox="0 0 36 14" aria-hidden="true" focusable="false"><path class="knot-arrow" d="M3 7H30"/><path class="knot-arrow-head" d="M25 3L31 7L25 11"/></svg><span>Direction / pull</span></li>
</ul>`;

function knotCard(knot) {
  const labelBadge = knot.mislabeled
    ? `<p class="knot-card-note knot-card-correction">Video mislabeled &ldquo;${escape(knot.videoLabel)}&rdquo;</p>`
    : knot.videoLabel !== knot.name
      ? `<p class="knot-card-note">Video label: ${escape(knot.videoLabel)}</p>`
      : "";
  return `<article class="knot-card" data-knot-card data-knot-group="${escape(knot.group)}">
    <div class="knot-card-media">
      <img src="/knots/${escape(knot.slug)}.jpg" alt="${escape(knot.name)} tying demonstration frame" width="540" height="960" loading="lazy">
      <span class="knot-card-number" aria-hidden="true">${escape(knot.number)}</span>
      <span class="knot-card-time">${escape(knot.timestamp)}</span>
    </div>
    <div class="knot-card-body">
      <div class="knot-badges">
        <span class="knot-badge">${escape(knot.category)}</span>
        <span class="knot-badge knot-badge-muted">${escape(knot.releaseShort)}</span>
      </div>
      <h2><a class="knot-card-link" href="/knots/${escape(knot.slug)}"><span class="sr-only">Knot ${escape(knot.number)}: </span>${escape(knot.name)}</a></h2>
      ${labelBadge}
      <p class="knot-card-summary">${escape(knot.summary)}</p>
    </div>
  </article>`;
}

export const knotsIndexBody = `<section class="knots-index" data-knots aria-labelledby="knots-title">
  <header class="article-header knots-header">
    <p class="eyebrow">Field Guide · 10 Knots</p>
    <h1 id="knots-title">Knots</h1>
    <p class="article-deck">Ten practical hitches, loops, bends, and friction knots documented with slow-motion loops and step-by-step diagrams from the <a href="${SOURCE_VIDEO_URL}">source video on X ↗</a>.</p>
    <p class="knots-note">Note on #09: the original video accidentally repeats the &ldquo;Trucker&rsquo;s Hitch&rdquo; caption from #07 while tying a <a href="/knots/farrimond-friction-hitch">Farrimond Friction Hitch</a>; it is cataloged under its real name here.</p>
    <div class="knots-filters" role="group" aria-label="Filter knots by category" data-knot-filters hidden>
      ${KNOT_GROUPS.map(
        ({ id, label }, index) =>
          `<button type="button" class="knot-filter-pill" data-filter="${escape(id)}" aria-pressed="${index === 0 ? "true" : "false"}">${escape(label)}</button>`,
      ).join("")}
    </div>
    <p class="sr-only" role="status" data-knot-filter-status></p>
  </header>
  <div class="knots-grid" data-knots-grid>
    ${KNOTS.map(knotCard).join("\n")}
  </div>
</section>`;

export function knotDetailBody(knot, { prev, next } = {}) {
  const captionCallout = knot.mislabeled
    ? `<aside class="knot-correction" aria-label="Video caption correction">
        <span class="knot-correction-tag">Caption correction</span>
        <p>${escape(knot.mislabeledNote)}</p>
      </aside>`
    : knot.videoLabelNote
      ? `<p class="knot-video-note">${escape(knot.videoLabelNote)}</p>`
      : "";

  return `<article class="knot-detail" data-knots aria-labelledby="knot-title">
    <nav class="knot-breadcrumb" aria-label="Breadcrumb">
      <a href="/knots">← All knots</a>
    </nav>
    <header class="article-header knot-header">
      <div class="article-kicker">
        <span>${escape(knot.number)} / 10</span>
        <span>/</span>
        <span>${escape(knot.category)}</span>
        <span>/</span>
        <span>${escape(knot.timestamp)}</span>
      </div>
      <h1 id="knot-title">${escape(knot.name)}</h1>
      ${captionCallout}
      <dl class="knot-specs">
        <div><dt>Category</dt><dd>${escape(knot.category)}</dd></div>
        <div><dt>Release</dt><dd>${escape(knot.release)}</dd></div>
        <div><dt>Anchor</dt><dd>${escape(knot.anchor)}</dd></div>
        <div><dt>Video timestamp</dt><dd>${escape(knot.timestamp)}</dd></div>
      </dl>
    </header>
    <div class="knot-hero">
      <div class="knot-media">
        <div class="knot-video-frame">
          <video class="knot-video" controls loop muted playsinline preload="metadata" poster="/knots/${escape(knot.slug)}.jpg" width="540" height="960" data-knot-video aria-label="${escape(knot.name)} tying demonstration">
            <source src="/knots/${escape(knot.slug)}.mp4" type="video/mp4">
          </video>
        </div>
        <div class="knot-speed" role="group" aria-label="Playback speed" data-knot-speed>
          <span class="knot-speed-label" aria-hidden="true">Speed</span>
          <button type="button" class="knot-speed-btn" data-rate="0.25" aria-pressed="false">0.25×</button>
          <button type="button" class="knot-speed-btn" data-rate="0.5" aria-pressed="false">0.5×</button>
          <button type="button" class="knot-speed-btn" data-rate="1" aria-pressed="true">1×</button>
        </div>
      </div>
      <div class="knot-summary">
        <section class="knot-block" aria-labelledby="knot-overview-heading">
          <h2 id="knot-overview-heading">How it works</h2>
          <p>${escape(knot.overview)}</p>
        </section>
        <section class="knot-block" aria-labelledby="knot-uses-heading">
          <h2 id="knot-uses-heading">Best used for</h2>
          <ul class="knot-list">
            ${knot.uses.map((use) => `<li>${escape(use)}</li>`).join("")}
          </ul>
        </section>
        <aside class="knot-callout" aria-labelledby="knot-tips-heading">
          <h2 id="knot-tips-heading">Tips &amp; safety</h2>
          <ul class="knot-list">
            ${knot.tips.map((tip) => `<li>${escape(tip)}</li>`).join("")}
          </ul>
        </aside>
        <p class="knot-source">Clip segment ${escape(knot.timestamp)} from the <a href="${SOURCE_VIDEO_URL}">source video on X ↗</a>.</p>
      </div>
    </div>
    <section class="knot-steps" aria-labelledby="knot-steps-heading">
      <div class="knot-steps-head">
        <h2 id="knot-steps-heading">Step-by-step diagrams</h2>
        ${legendMarkup}
      </div>
      <ol class="knot-steps-grid" data-step-count="${knot.steps.length}">
        ${knot.steps
          .map(
            (step, index) => `<li class="knot-step-item">
              <figure class="knot-step">
                <div class="knot-diagram">${step.svg}</div>
                <figcaption class="knot-step-caption">
                  <span class="knot-step-num">${String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>${escape(step.title)}</h3>
                    <p>${escape(step.detail)}</p>
                  </div>
                </figcaption>
              </figure>
            </li>`,
          )
          .join("")}
      </ol>
    </section>
    <nav class="post-navigation knot-navigation" aria-label="More knots">
      ${
        prev
          ? `<a class="knot-nav-prev" href="/knots/${escape(prev.slug)}"><span class="post-direction">← ${escape(prev.number)} previous</span>${escape(prev.name)}</a>`
          : "<div></div>"
      }
      <a class="knot-nav-all" href="/knots"><span class="post-direction">field guide</span>All 10 knots</a>
      ${
        next
          ? `<a class="knot-nav-next" href="/knots/${escape(next.slug)}"><span class="post-direction">${escape(next.number)} next →</span>${escape(next.name)}</a>`
          : "<div></div>"
      }
    </nav>
  </article>`;
}
