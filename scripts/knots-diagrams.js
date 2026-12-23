const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char],
  );

/** Draw a rope segment that sits cleanly over what was drawn before it. */
function strand(d, kind = "standing", { casing = true, cap = "round" } = {}) {
  const cls = kind === "working" ? "knot-strand knot-working" : "knot-strand knot-standing";
  const under = casing ? `<path class="knot-casing" stroke-linecap="${cap}" d="${d}"/>` : "";
  return `${under}<path class="${cls}" d="${d}"/>`;
}

/** Small filled terminal dot on the free working end so it stands out immediately. */
function tip(x, y, kind = "working") {
  const cls = kind === "working" ? "knot-tip knot-tip-working" : "knot-tip knot-tip-standing";
  return `<circle class="${cls}" cx="${x}" cy="${y}" r="4"/>`;
}

/** Open chevron arrowhead at (x, y) pointing along angleDeg (0 = +x, 90 = +y). */
function arrowHead(x, y, angleDeg, size = 7) {
  const rad = (angleDeg * Math.PI) / 180;
  const a1 = rad + Math.PI * 0.78;
  const a2 = rad - Math.PI * 0.78;
  const x1 = (x + Math.cos(a1) * size).toFixed(1);
  const y1 = (y + Math.sin(a1) * size).toFixed(1);
  const x2 = (x + Math.cos(a2) * size).toFixed(1);
  const y2 = (y + Math.sin(a2) * size).toFixed(1);
  return `<path class="knot-arrow-head" d="M${x1} ${y1}L${x} ${y}L${x2} ${y2}"/>`;
}

/** Motion / pull indicator arrow (dashed by default, optional solid for load). */
function arrow(d, tipX, tipY, angleDeg, { solid = false, backTip } = {}) {
  const cls = solid ? "knot-arrow knot-arrow-solid" : "knot-arrow";
  const back = backTip ? arrowHead(backTip[0], backTip[1], backTip[2]) : "";
  return `<path class="${cls}" d="${d}"/>${arrowHead(tipX, tipY, angleDeg)}${back}`;
}

/** Vertical steel post anchor. */
function steelPost(x = 98, w = 44) {
  return `<g class="knot-anchor" aria-hidden="true">
    <rect class="knot-anchor-body" x="${x}" y="12" width="${w}" height="156" rx="4"/>
    <line class="knot-anchor-detail" x1="${x + 9}" y1="18" x2="${x + 9}" y2="162"/>
    <line class="knot-anchor-detail" x1="${x + w - 7}" y1="18" x2="${x + w - 7}" y2="162"/>
  </g>`;
}

/** Vertical wooden stake / tree trunk anchor with subtle grain. */
function woodPost(x = 98, w = 44) {
  return `<g class="knot-anchor" aria-hidden="true">
    <rect class="knot-anchor-body" x="${x}" y="12" width="${w}" height="156" rx="5"/>
    <path class="knot-anchor-detail" d="M${x + 11} 20Q${x + 14} 90 ${x + 10} 160M${x + 25} 18Q${x + 22} 86 ${x + 26} 162M${x + 35} 24Q${x + 33} 94 ${x + 36} 158"/>
  </g>`;
}

/** Ground line + angled tent peg on the left. */
function tentPeg() {
  return `<g class="knot-anchor" aria-hidden="true">
    <line class="knot-ground" x1="12" y1="154" x2="228" y2="154"/>
    <path class="knot-anchor-body" d="M48 98L58 102L38 158L28 154Z"/>
    <path class="knot-anchor-detail" d="M46 105L58 110"/>
  </g>`;
}

/** Horizontal rail / bar at top. */
function topBar() {
  return `<g class="knot-anchor" aria-hidden="true">
    <rect class="knot-anchor-body" x="16" y="20" width="208" height="18" rx="4"/>
    <line class="knot-anchor-detail" x1="22" y1="26" x2="218" y2="26"/>
  </g>`;
}

/** Subtle diamond mesh context lines for the netting knot. */
function meshContext() {
  return `<g class="knot-mesh-bg" aria-hidden="true">
    <path d="M18 32L70 84M18 148L70 96M222 32L170 84M222 148L170 96"/>
  </g>`;
}

/** Gathered fabric corner shape. */
function tarpCorner({ folded = false } = {}) {
  if (folded) {
    return `<g class="knot-anchor" aria-hidden="true">
      <path class="knot-anchor-body" d="M138 16L224 16L224 106L156 102C142 102 126 94 114 82C104 72 108 58 124 44Z"/>
      <path class="knot-anchor-detail" d="M168 18L130 78M196 22L144 86M218 52L156 94"/>
    </g>`;
  }
  return `<g class="knot-anchor" aria-hidden="true">
    <path class="knot-anchor-body" d="M138 16L224 16L224 104L142 98L94 128C84 134 76 124 84 114L118 68Z"/>
    <path class="knot-anchor-detail" d="M168 18L102 114M196 22L120 104M218 54L140 94"/>
  </g>`;
}

/** Wooden swing plank centered horizontally. */
function swingPlank(y = 104) {
  return `<g class="knot-anchor" aria-hidden="true">
    <rect class="knot-anchor-body" x="34" y="${y}" width="172" height="24" rx="3"/>
    <line class="knot-anchor-detail" x1="42" y1="${y + 8}" x2="198" y2="${y + 8}"/>
    <line class="knot-anchor-detail" x1="42" y1="${y + 16}" x2="198" y2="${y + 16}"/>
  </g>`;
}

function svg(label, content) {
  return `<svg class="knot-svg" viewBox="0 0 240 180" role="img" aria-label="${escape(label)}">${content}</svg>`;
}

export const KNOT_DIAGRAMS = {
  "clove-hitch": [
    svg(
      "Clove Hitch step 1: wrap the working end behind the vertical post from left to right",
      [
        // Back pass behind post
        strand("M92 118C110 116 130 114 148 112", "standing", { casing: false }),
        steelPost(),
        // Standing entering lower-left
        strand("M26 146C52 132 76 120 98 118", "standing"),
        // Working end emerging right
        strand("M142 112C168 110 190 106 206 98", "working"),
        tip(206, 98),
        arrow("M158 134C182 132 198 122 204 110", 204, 110, -68),
      ].join(""),
    ),
    svg(
      "Clove Hitch step 2: cross the working end diagonally up-left across the front of the post",
      [
        strand("M92 120C112 118 130 116 148 114", "standing", { casing: false }),
        steelPost(),
        strand("M26 146C54 134 76 122 98 120", "standing"),
        // Diagonal crossing over front of post
        strand("M142 114C128 102 112 88 94 74C76 62 56 62 42 74", "working"),
        tip(42, 74),
        arrow("M134 86C116 74 96 60 72 54", 72, 54, -162),
      ].join(""),
    ),
    svg(
      "Clove Hitch step 3: wrap a second turn behind the post and tuck the working end under the diagonal crossing",
      [
        // Lower back pass + upper back pass
        strand("M92 120C112 118 130 116 148 114", "standing", { casing: false }),
        strand("M92 74C112 70 130 68 148 68", "working", { casing: false }),
        steelPost(),
        strand("M26 146C54 134 76 122 98 120", "standing"),
        // Second front turn going UNDER the diagonal crossing
        strand("M142 68C136 80 120 90 102 92C82 94 64 90 48 80", "working"),
        // Diagonal crossing drawn ON TOP with casing so tuck-under is unmistakable
        strand("M142 114C128 102 112 88 96 74", "working", { cap: "butt" }),
        tip(48, 80),
        arrow("M158 60C172 72 168 88 152 94", 152, 94, 154),
        arrow("M72 104C58 102 46 96 38 88", 38, 88, -135),
      ].join(""),
    ),
    svg(
      "Clove Hitch step 4: cinch both turns snug so the diagonal bridge locks the working tail",
      [
        strand("M94 114C112 112 130 110 146 108", "standing", { casing: false }),
        strand("M94 76C112 74 130 72 146 72", "working", { casing: false }),
        steelPost(),
        strand("M28 144C54 132 76 118 98 114", "standing"),
        // Tucked working leg under diagonal
        strand("M142 72C134 84 118 92 98 92C76 92 54 88 38 78", "working"),
        // Tight diagonal crossing on top
        strand("M142 108C128 96 112 86 96 76", "working", { cap: "butt" }),
        tip(38, 78),
        arrow("M60 144L34 156", 34, 156, 155, { solid: true }),
        arrow("M56 66L32 58", 32, 58, -162, { solid: true }),
      ].join(""),
    ),
  ],

  "netting-knot": [
    svg(
      "Netting Knot step 1: form a bight in the left olive mesh strand as the right red working strand approaches",
      [
        meshContext(),
        // Left olive bight (standing)
        strand("M36 52C74 58 116 62 116 90C116 118 74 122 36 128", "standing"),
        // Right red working strand approaching
        strand("M208 136C182 128 164 116 150 100", "working"),
        tip(150, 100),
        arrow("M148 118C132 108 116 100 96 92", 96, 92, -158),
      ].join(""),
    ),
    svg(
      "Netting Knot step 2: pass the working strand up through the bight and wrap behind both legs",
      [
        meshContext(),
        // Working strand passing behind lower leg up into the eye, then wrapping behind both legs
        strand("M196 138C154 132 112 120 96 96", "working", { casing: false }),
        strand("M92 78C86 52 72 44 64 62C56 80 58 114 66 134", "working", { casing: false }),
        // Standing bight drawn over the back-passes
        strand("M32 56C74 60 124 62 124 90C124 118 74 120 32 124", "standing"),
        // Working strand emerging inside eye and going over the top leg to wrap behind
        strand("M96 96C100 84 98 68 88 54", "working", { cap: "butt" }),
        // Emerging below bottom leg on front
        strand("M66 134C74 148 94 146 112 134", "working"),
        tip(112, 134),
        arrow("M68 42C52 46 44 68 46 92", 46, 92, 92),
      ].join(""),
    ),
    svg(
      "Netting Knot step 3: tuck the working end under its own standing part to lock the sheet bend",
      [
        meshContext(),
        // Working strand behind both legs on left
        strand("M82 54C66 56 64 122 82 128", "working", { casing: false }),
        // Standing bight
        strand("M30 58C76 62 130 64 130 90C130 116 76 118 30 122", "standing"),
        // Working tail tucking across front of bight and UNDER its own standing leg
        strand("M82 128C96 130 116 120 132 104C146 90 164 78 184 74", "working"),
        // Working standing leg passing OVER the tucked tail and entering the eye
        strand("M206 134C174 128 148 116 126 102C104 88 94 74 82 54", "working"),
        tip(184, 74),
        arrow("M142 74C160 66 176 62 192 60", 192, 60, -10),
      ].join(""),
    ),
    svg(
      "Netting Knot step 4: dress the finished sheet bend tight so the diamond mesh holds without jamming",
      [
        meshContext(),
        // Back collar behind bight
        strand("M92 68C78 72 78 108 92 112", "working", { casing: false }),
        // Tightened standing bight
        strand("M28 46C64 68 124 72 124 90C124 108 64 112 28 134", "standing"),
        // Tucked working tail (same side as standing tail)
        strand("M92 112C112 114 132 102 152 84C170 68 190 54 210 46", "working"),
        // Working leg crossing over tucked tail
        strand("M210 134C178 118 144 108 118 96C104 88 96 78 92 68", "working"),
        tip(210, 46),
        arrow("M46 36L24 28", 24, 28, -160, { solid: true }),
        arrow("M194 146L216 154", 216, 154, 20, { solid: true }),
      ].join(""),
    ),
  ],

  "tent-peg-hitch": [
    svg(
      "Tent Peg Hitch step 1: pass the guyline around the angled ground tent peg and back along the standing line",
      [
        // Back pass behind peg
        strand("M42 114C34 116 32 126 42 132", "working", { casing: false }),
        tentPeg(),
        // Standing guyline descending from tent at top-right
        strand("M220 34L44 114", "standing"),
        // Working end returning parallel along standing line
        strand("M42 132C66 124 94 112 122 100", "working"),
        tip(122, 100),
        arrow("M86 128L128 110", 128, 110, -24),
      ].join(""),
    ),
    svg(
      "Tent Peg Hitch step 2: form a lower captive guide turn near the peg",
      [
        strand("M42 114C34 116 32 126 42 132", "working", { casing: false }),
        // Back of lower guide turn behind standing line
        strand("M88 92C94 84 104 88 100 98", "working", { casing: false }),
        tentPeg(),
        strand("M220 34L44 114", "standing"),
        // Working end wrapping around standing line once
        strand("M42 132C64 126 80 112 88 92", "working"),
        strand("M100 98C116 96 134 88 152 80", "working"),
        tip(152, 80),
        arrow("M108 110C124 106 140 98 154 90", 154, 90, -28),
      ].join(""),
    ),
    svg(
      "Tent Peg Hitch step 3: wrap two snug friction coils around the standing line and add an outer locking half hitch",
      [
        strand("M42 114C34 116 32 126 42 132", "working", { casing: false }),
        // Coils behind standing line
        strand("M116 74L126 84M130 68L140 78M152 58L164 68", "working", { casing: false }),
        tentPeg(),
        strand("M220 34L44 114", "standing"),
        // Lower loop to friction coils
        strand("M42 132C76 124 98 104 116 74", "working"),
        // Front wraps of 2 friction coils
        strand("M112 88L124 72", "working"),
        strand("M126 82L138 66", "working"),
        // Outer locking half hitch above coils
        strand("M140 78C152 78 164 70 156 54C150 44 140 48 144 62L166 78", "working"),
        tip(166, 78),
        arrow("M158 40C170 46 176 58 174 70", 174, 70, 96),
      ].join(""),
    ),
    svg(
      "Tent Peg Hitch step 4: slide the finished friction hitch up the guyline to tighten or down to slacken",
      [
        strand("M42 114C34 116 32 126 42 132", "working", { casing: false }),
        strand("M118 74L128 84M130 68L140 78M146 60L156 70", "working", { casing: false }),
        tentPeg(),
        strand("M220 34L44 114", "standing"),
        strand("M42 132C78 122 100 100 118 74", "working"),
        strand("M114 86L126 70", "working"),
        strand("M126 80L138 64", "working"),
        strand("M142 74L154 58C164 64 168 74 176 80", "working"),
        tip(176, 80),
        // Bidirectional slide arrow parallel to guyline
        arrow("M114 54L168 29", 168, 29, -24, { backTip: [114, 54, 156] }),
      ].join(""),
    ),
  ],

  "stake-locking-hitch": [
    svg(
      "Stake-Locking Hitch step 1: pass the rope behind the wooden stake and form an overhand loop across the front",
      [
        // Rope horizontally behind wooden stake
        strand("M92 84L148 84", "standing", { casing: false }),
        woodPost(),
        // Standing coming forward on left
        strand("M98 84C72 86 58 106 72 122C84 134 106 128 122 114", "standing"),
        // Working crossing over in front to form loop
        strand(
          "M142 84C166 86 178 106 164 122C150 138 114 138 92 118C76 104 60 116 42 140",
          "working",
        ),
        tip(42, 140),
        arrow("M142 138C122 146 98 142 84 130", 84, 130, -142),
      ].join(""),
    ),
    svg(
      "Stake-Locking Hitch step 2: wrap the working end behind the stake and draw a standing bight forward through the loop",
      [
        strand("M92 82L148 82", "standing", { casing: false }),
        strand("M92 116L148 116", "working", { casing: false }),
        woodPost(),
        // Front loop collar
        strand("M98 82C76 86 76 112 104 114C132 116 154 106 142 82", "standing"),
        // Working end wrapping around back and coming across front on right
        strand("M142 116C166 116 184 106 190 88", "working"),
        // Standing bight drawn upward through front loop
        strand(
          "M58 156C66 130 82 114 108 100C124 92 130 74 116 64C102 54 96 72 104 92",
          "standing",
        ),
        tip(190, 88),
        arrow("M118 54L118 34", 118, 34, -90),
      ].join(""),
    ),
    svg(
      "Stake-Locking Hitch step 3: thread the working end through the top collar loop on the front of the stake",
      [
        strand("M92 84L148 84", "standing", { casing: false }),
        strand("M92 112L148 112", "working", { casing: false }),
        woodPost(),
        // Standing part descending cleanly from the stake
        strand("M68 164C76 138 88 120 104 108", "standing"),
        // Top collar loop (back half first)
        strand("M102 84C98 58 138 58 136 86", "standing"),
        // Working end threading cleanly through the top collar from right to left
        strand("M142 112C170 108 176 76 146 72C122 70 100 72 78 68", "working"),
        // Front side of collar drawn over the working end entry
        strand("M136 86C134 102 114 110 98 102", "standing", { cap: "butt" }),
        tip(78, 68),
        arrow("M148 56C128 52 106 54 88 56", 88, 56, 174),
      ].join(""),
    ),
    svg(
      "Stake-Locking Hitch step 4: cinch tight under downward load so the collar bites into the wood grain",
      [
        strand("M94 86L146 86", "standing", { casing: false }),
        strand("M94 108L146 108", "working", { casing: false }),
        woodPost(),
        // Locked horizontal wrap and collar
        strand("M98 108C116 112 134 110 142 106", "working"),
        strand("M98 86C116 82 134 84 142 88", "standing"),
        // Working tail locked under collar exiting left
        strand("M142 106C136 92 118 82 88 78L56 76", "working"),
        // Tight vertical collar crossing over and descending as loaded standing part
        strand("M104 82C110 98 112 122 106 164", "standing"),
        tip(56, 76),
        arrow("M86 128L86 160", 86, 160, 90, { solid: true }),
      ].join(""),
    ),
  ],

  bowline: [
    svg(
      "Bowline step 1: wrap around the tree trunk and form a small overhand loop on the standing line",
      [
        // Rope around back of trunk
        strand("M94 46L146 46", "working", { casing: false }),
        woodPost(98, 44),
        // Working end descending right side around trunk
        strand("M142 46C174 52 184 94 176 124C172 138 158 146 144 146", "working"),
        // Standing line coming from left with small overhand loop (standing underneath)
        strand("M22 128L70 124C90 122 98 102 82 94C66 86 58 108 72 128", "standing"),
        // Upper leg from trunk to loop
        strand("M98 46C64 52 54 88 70 106", "standing"),
        tip(144, 146),
        arrow("M142 134C122 130 104 122 92 112", 92, 112, -142),
      ].join(""),
    ),
    svg(
      "Bowline step 2: draw a bight of the working end up through the standing loop",
      [
        strand("M94 42L146 42", "working", { casing: false }),
        woodPost(98, 44),
        // Standing line with loop
        strand("M22 138L74 124", "standing"),
        strand("M98 42C66 50 56 84 74 106", "standing"),
        // Back half of standing loop
        strand("M74 106C94 100 106 114 96 128", "standing"),
        // Working end coming from trunk and pushing a bight up through the eye
        strand("M142 42C176 50 184 96 160 122C144 138 118 142 98 130", "working"),
        strand("M98 130C88 122 86 106 94 94C102 82 114 94 106 112", "working"),
        // Front edge of standing loop overlapping working bight
        strand("M96 128C84 136 68 130 74 124", "standing", { cap: "butt" }),
        tip(106, 112),
        arrow("M106 76L114 60", 114, 60, -64),
      ].join(""),
    ),
    svg(
      "Bowline step 3: capsize the loop to wrap the collar around the standing part and pass the working tail around it",
      [
        strand("M94 40L146 40", "working", { casing: false }),
        woodPost(98, 44),
        // Standing line straight from bottom-left up into collar
        strand("M24 148L84 114", "standing"),
        // Working end passing behind standing part
        strand("M80 94C64 94 56 110 68 122", "working", { casing: false }),
        // Main fixed loop legs going up around trunk
        strand("M98 40C66 48 64 78 82 96", "standing"),
        strand("M142 40C174 48 176 92 144 112C122 126 102 124 88 112", "working"),
        // Standing collar flipping around working bight
        strand("M84 114C96 104 108 108 102 124C94 138 74 134 68 122", "standing"),
        // Working tail coming around standing and heading back down through collar
        strand("M80 94C94 96 104 110 112 126", "working"),
        tip(112, 126),
        arrow("M120 114C126 128 122 142 112 150", 112, 150, 140),
      ].join(""),
    ),
    svg(
      "Bowline step 4: dressed fixed bowline loop holding cleanly around the trunk without slipping",
      [
        strand("M94 36L146 36", "working", { casing: false }),
        woodPost(98, 44),
        // Upper loop around trunk
        strand("M98 36C62 44 58 84 82 104", "standing"),
        strand("M142 36C178 44 180 88 150 110C132 122 110 124 96 114", "working"),
        // Working bight wrapping behind standing line
        strand("M70 114C66 100 78 92 92 98", "working", { casing: false }),
        // Standing line entering straight through collar
        strand("M24 156L82 116", "standing"),
        // Collar wrapping working bight
        strand("M82 104C102 98 112 114 98 128C86 138 68 130 70 114", "standing"),
        // Working tail tucked neatly back inside loop parallel to loop leg
        strand("M92 98C104 104 116 108 128 96", "working"),
        tip(128, 96),
        arrow("M52 152L26 168", 26, 168, 150, { solid: true }),
      ].join(""),
    ),
  ],

  "highwaymans-hitch": [
    svg(
      "Highwayman's Hitch step 1: pass a folded bight behind the vertical trunk so the loop emerges on the left",
      [
        // Upper and lower legs of initial bight behind trunk
        strand("M88 76L150 76", "standing", { casing: false }),
        strand("M88 104L150 104", "working", { casing: false }),
        woodPost(98, 44),
        // Initial closed bight loop emerging on left
        strand("M98 76C64 76 64 104 98 104", "standing"),
        // Standing leg trailing lower-right, working leg trailing upper-right
        strand("M142 76C172 78 194 98 206 146", "standing"),
        strand("M142 104C168 104 190 96 208 78", "working"),
        tip(208, 78),
        arrow("M70 90L42 90", 42, 90, 180),
      ].join(""),
    ),
    svg(
      "Highwayman's Hitch step 2: draw a bight from the standing leg across the front and through the initial bight",
      [
        strand("M90 74L150 74", "standing", { casing: false }),
        strand("M90 106L150 106", "working", { casing: false }),
        woodPost(98, 44),
        // Initial bight back side
        strand("M98 74C72 74 68 90 78 100", "standing"),
        // Standing leg coming across front and pushing a bight through the initial bight on left
        strand(
          "M142 74C168 78 176 112 158 134C134 146 92 132 62 114C44 102 44 82 64 84C82 86 96 96 106 114L118 158",
          "standing",
        ),
        // Front edge of initial bight crossing OVER the standing bight
        strand("M78 100C84 106 92 106 98 106", "standing", { cap: "butt" }),
        // Working end free on right
        strand("M142 106C170 106 194 96 208 74", "working"),
        tip(208, 74),
        arrow("M52 72L32 82", 32, 82, 152),
      ].join(""),
    ),
    svg(
      "Highwayman's Hitch step 3: pass a slipped bight of the working end through the standing bight and snug the standing leg",
      [
        strand("M90 74L150 74", "standing", { casing: false }),
        strand("M90 106L150 106", "working", { casing: false }),
        woodPost(98, 44),
        // Initial bight cinched on left
        strand("M98 74C74 74 74 106 98 106", "standing"),
        // Standing bight emerging through initial bight
        strand("M142 74C160 80 154 114 128 122C98 126 68 112 52 96C42 86 52 74 68 82", "standing"),
        // Slipped working bight passing across front and through standing bight
        strand(
          "M142 106C166 104 176 86 154 78C128 70 92 78 60 86C44 90 42 106 60 112C82 118 118 118 188 124",
          "working",
        ),
        // Standing leg pulling downward to lock
        strand("M68 82C76 92 84 122 86 160", "standing"),
        tip(188, 124),
        arrow("M158 64C128 58 92 64 68 72", 68, 72, 162),
      ].join(""),
    ),
    svg(
      "Highwayman's Hitch step 4: locked under load on the standing line, with instant one-tug spill on the working tail",
      [
        strand("M92 78L148 78", "standing", { casing: false }),
        strand("M92 102L148 102", "working", { casing: false }),
        woodPost(98, 44),
        // Tight collar around post
        strand("M98 78C76 78 76 102 98 102", "standing"),
        // Standing bight gripping slipped working bight
        strand(
          "M142 78C152 88 134 106 106 106C78 106 58 98 58 88C58 78 74 82 82 96L86 162",
          "standing",
        ),
        // Slipped working bight locked inside with free quick-release tail
        strand("M142 102C152 92 132 82 96 86C68 90 48 92 50 102C52 112 96 116 196 122", "working"),
        tip(196, 122),
        // Hold firm arrow on standing
        arrow("M68 128L68 162", 68, 162, 90, { solid: true }),
        // Instant spill arrow on working tail
        arrow("M164 136L208 138", 208, 138, 3),
      ].join(""),
    ),
  ],

  "truckers-hitch": [
    svg(
      "Trucker's Hitch step 1: twist an overhand loop midway along the vertical standing line",
      [
        // Bottom anchor bar
        `<g class="knot-anchor" aria-hidden="true"><rect class="knot-anchor-body" x="86" y="152" width="68" height="14" rx="7"/></g>`,
        // Standing line coming down from top, twisting into a loop
        strand("M116 14L116 54C116 74 148 74 148 56C148 38 116 42 116 66L116 116", "standing"),
        // Front crossing over itself
        strand("M116 54C116 68 130 74 142 66", "standing", { cap: "butt" }),
        arrow("M162 44C172 56 166 72 152 78", 152, 78, 152),
      ].join(""),
    ),
    svg(
      "Trucker's Hitch step 2: pull a bight from the upper standing line down through the twist to create a directional pulley loop",
      [
        `<g class="knot-anchor" aria-hidden="true"><rect class="knot-anchor-body" x="86" y="152" width="68" height="14" rx="7"/></g>`,
        // Upper standing line forming a pulled bight through the twist
        strand("M116 14L116 44C96 48 96 68 116 72", "standing"),
        // Pulled slip-loop eye hanging below the twist
        strand(
          "M116 44C138 50 144 82 128 102C112 118 96 104 106 82C110 72 116 64 116 56",
          "standing",
        ),
        // Twist collar locking the directional loop
        strand("M100 58C110 64 128 64 138 56", "standing", { cap: "butt" }),
        // Lower standing continuation
        strand("M116 72L116 122", "standing"),
        arrow("M86 78L86 108", 86, 108, 90),
      ].join(""),
    ),
    svg(
      "Trucker's Hitch step 3: wrap the working end around the lower tie-down anchor and thread it up through the inline pulley loop",
      [
        // Working end behind tie-down bar
        strand("M114 148C114 170 132 170 132 148", "working", { casing: false }),
        `<g class="knot-anchor" aria-hidden="true"><rect class="knot-anchor-body" x="86" y="152" width="68" height="14" rx="7"/></g>`,
        // Standing line with inline pulley loop
        strand("M116 14L116 52", "standing"),
        strand("M116 52C142 56 144 92 122 100C100 106 94 74 116 52", "standing"),
        // Line down to tie-down anchor
        strand("M114 96L114 152", "standing"),
        // Working end rising up from anchor and threading through pulley eye
        strand("M132 152C144 128 148 102 122 82C102 68 82 78 66 96", "working"),
        // Front side of pulley loop drawn OVER the rising working end
        strand("M100 84C106 98 120 104 132 96", "standing", { cap: "butt" }),
        tip(66, 96),
        arrow("M156 130C160 106 154 84 140 70", 140, 70, -135),
      ].join(""),
    ),
    svg(
      "Trucker's Hitch step 4: pull down on the working end for mechanical advantage and lock off below the loop",
      [
        strand("M114 148C114 170 132 170 132 148", "working", { casing: false }),
        `<g class="knot-anchor" aria-hidden="true"><rect class="knot-anchor-body" x="86" y="152" width="68" height="14" rx="7"/></g>`,
        // Tensioned standing line & pulley loop
        strand("M116 14L116 48", "standing"),
        strand("M116 48C140 52 140 84 120 92C100 96 96 66 116 48", "standing"),
        strand("M114 90L114 152", "standing"),
        // Working end coming up from anchor, through pulley, and hauling hard downward
        strand("M132 152L134 86C134 70 112 68 102 80L78 134", "working"),
        strand("M102 80C108 92 122 96 134 88", "standing", { cap: "butt" }),
        // Locking half-hitch tuck around loaded strands
        strand("M78 134C92 124 114 122 142 128", "working"),
        tip(142, 128),
        // Strong downward haul arrow
        arrow("M68 86L56 132", 56, 132, 104, { solid: true }),
      ].join(""),
    ),
  ],

  "fabric-corner-hitch": [
    svg(
      "Fabric Corner Hitch step 1: gather the tarp corner and lay the cord behind the gathered neck",
      [
        // Cord passing behind gathered tarp corner
        strand("M102 74L142 104", "working", { casing: false }),
        tarpCorner(),
        // Standing line trailing down-left
        strand("M30 148C56 122 80 94 102 74", "standing"),
        // Working end emerging right-bottom
        strand("M142 104C160 120 176 136 196 144", "working"),
        tip(196, 144),
        arrow("M158 140C178 146 194 134 194 116", 194, 116, -92),
      ].join(""),
    ),
    svg(
      "Fabric Corner Hitch step 2: sweep the working end across the front of the tarp to form an open cord loop",
      [
        strand("M102 74L142 104", "working", { casing: false }),
        tarpCorner(),
        strand("M30 148C56 122 80 94 102 74", "standing"),
        // Front rope bight loop laid across the face of the gathered fabric
        strand(
          "M142 104C168 124 150 156 114 146C86 138 78 106 102 90C118 80 134 88 144 106",
          "working",
        ),
        tip(144, 106),
        arrow("M96 146C76 138 68 118 76 100", 76, 100, -72),
      ].join(""),
    ),
    svg(
      "Fabric Corner Hitch step 3: fold the gathered fabric tip downward and tuck it cleanly through the rope loop",
      [
        strand("M108 68L148 96", "working", { casing: false }),
        // Upper tarp body
        tarpCorner({ folded: true }),
        // Back arc of rope loop
        strand("M148 96C166 114 146 144 114 134", "working"),
        // Folded fabric tip tucked through the cord loop
        `<path class="knot-anchor-body" d="M114 82C102 96 98 116 108 134C116 146 134 142 136 126C138 112 132 98 126 88Z"/>`,
        `<path class="knot-anchor-detail" d="M116 94C114 110 116 126 122 136"/>`,
        // Front arc of cord loop crossing OVER the folded fabric neck
        strand("M30 150C60 124 84 92 108 68", "standing"),
        strand("M114 134C88 124 88 94 114 86C136 80 152 94 166 116", "working", { cap: "butt" }),
        tip(166, 116),
        arrow("M94 90C84 108 88 128 102 142", 102, 142, 46),
      ].join(""),
    ),
    svg(
      "Fabric Corner Hitch step 4: pull the standing line taut so the cord collar grips the folded fabric tightly",
      [
        strand("M116 64L150 90", "working", { casing: false }),
        tarpCorner({ folded: true }),
        // Tightly gripped folded fabric bulb
        `<path class="knot-anchor-body" d="M112 80C98 94 96 114 108 128C120 140 138 134 140 118C142 104 134 92 126 84Z"/>`,
        `<path class="knot-anchor-detail" d="M116 92C114 108 118 120 124 128"/>`,
        // Taut standing line + tight gripping collar
        strand("M26 154L112 86", "standing"),
        strand("M150 90C146 110 124 116 104 104C94 98 96 84 112 86", "working"),
        strand("M112 86C128 84 146 92 162 110", "working", { cap: "butt" }),
        tip(162, 110),
        arrow("M56 146L28 166", 28, 166, 144, { solid: true }),
      ].join(""),
    ),
  ],

  "farrimond-friction-hitch": [
    svg(
      "Farrimond Friction Hitch step 1: pass the rope over the horizontal bar and form a bight loop on the standing part",
      [
        // Back pass behind horizontal bar
        strand("M108 14L108 42", "standing", { casing: false }),
        topBar(),
        // Standing line coming over front of bar and forming an open bight loop
        strand(
          "M108 18C108 26 108 44 108 58C108 72 80 76 80 96C80 116 108 116 108 134L108 166",
          "standing",
        ),
        // Working end coming down on right from over the bar
        strand("M108 18C136 18 152 30 152 54C152 72 152 84 166 96", "working"),
        tip(166, 96),
        arrow("M148 76C136 86 122 88 106 86", 106, 86, 176),
      ].join(""),
    ),
    svg(
      "Farrimond Friction Hitch step 2: wrap the working end twice around both legs of the standing bight",
      [
        strand("M108 14L108 42", "standing", { casing: false }),
        // Back passes of two friction coils behind the standing bight
        strand("M74 74L118 74M74 92L118 92", "working", { casing: false }),
        topBar(),
        // Standing line & bight loop
        strand("M108 18L108 58C80 62 76 112 108 122L108 166", "standing"),
        // Two front friction coils wrapping around both legs of the bight
        strand("M108 18C138 18 152 34 150 56C148 70 132 74 116 74", "working"),
        strand("M76 74C90 80 106 82 120 84", "working"),
        strand("M76 92C90 98 106 100 120 102C136 104 150 112 162 124", "working"),
        tip(162, 124),
        arrow("M134 116C122 126 104 128 90 122", 90, 122, -158),
      ].join(""),
    ),
    svg(
      "Farrimond Friction Hitch step 3: tuck a slipped bight of the working end through the lower eye of the standing bight",
      [
        strand("M108 14L108 42", "standing", { casing: false }),
        strand("M76 70L118 70M76 88L118 88", "working", { casing: false }),
        topBar(),
        // Standing line & lower open eye
        strand("M108 18L108 56C82 60 76 116 108 126L108 166", "standing"),
        // Upper working descent & two friction coils
        strand("M108 18C138 18 152 34 148 56C144 68 130 70 116 70", "working"),
        strand("M78 70C92 76 106 78 120 80", "working"),
        strand("M78 88C92 94 106 96 120 98", "working"),
        // Slipped bight tucking through lower eye from right to left, tail hanging right
        strand(
          "M120 98C134 102 134 116 116 118C96 120 66 118 62 110C58 102 88 104 114 112C136 118 158 132 178 142",
          "working",
        ),
        // Left edge of lower standing eye drawn over the slipped bight entry
        strand("M82 104C84 116 94 124 108 126", "standing", { cap: "butt" }),
        tip(178, 142),
        arrow("M64 126L46 114", 46, 114, -146),
      ].join(""),
    ),
    svg(
      "Farrimond Friction Hitch step 4: slides smoothly to adjust tension and spills instantly with one tug on the working tail",
      [
        strand("M108 14L108 42", "standing", { casing: false }),
        strand("M80 72L116 72M80 86L116 86", "working", { casing: false }),
        topBar(),
        strand("M108 18L108 58C86 64 84 114 108 122L108 166", "standing"),
        strand("M108 18C136 18 148 34 142 56C138 66 128 70 116 72", "working"),
        strand("M82 72C94 76 106 78 118 80", "working"),
        strand("M82 86C94 90 106 92 118 94", "working"),
        strand(
          "M118 94C128 100 124 112 108 114C86 116 62 114 60 106C58 98 86 102 112 110C136 118 162 130 186 140",
          "working",
        ),
        strand("M86 102C88 112 96 120 108 122", "standing", { cap: "butt" }),
        tip(186, 140),
        // Bidirectional slide arrow on left
        arrow("M52 62L52 104", 52, 104, 90, { backTip: [52, 62, -90] }),
        // Quick-release pull arrow on tail
        arrow("M160 144L196 156", 196, 156, 18),
      ].join(""),
    ),
  ],

  "swing-seat-hitch": [
    svg(
      "Swing Seat Hitch step 1: wrap two parallel turns horizontally around the wooden swing plank",
      [
        // Back vertical passes behind plank
        strand("M92 98L92 134M148 98L148 134", "standing", { casing: false }),
        swingPlank(104),
        // Standing end coming from top-left, wrapping around front of plank
        strand("M88 22L88 128C88 138 96 138 100 128L100 104", "standing"),
        // Connecting to second turn and exiting top-right as working end
        strand("M100 104C108 92 132 92 140 104L140 128C144 138 152 138 152 128L152 22", "working"),
        tip(152, 22),
        arrow("M118 80L148 80", 148, 80, 0),
      ].join(""),
    ),
    svg(
      "Swing Seat Hitch step 2: lift the outer wrap over the inner wrap on top of the plank",
      [
        strand("M92 98L92 134M148 98L148 134", "standing", { casing: false }),
        swingPlank(104),
        // Left wrap rising up
        strand("M86 24L86 128C86 138 98 138 100 124L102 96", "standing"),
        // Inner top crossing
        strand("M102 96C116 86 128 86 140 96", "standing"),
        // Outer wrap lifted OVER the inner wrap
        strand("M148 128L148 96C148 76 116 70 98 86C88 94 114 108 140 104L140 128", "working"),
        strand("M154 24L154 96", "working"),
        tip(154, 24),
        arrow("M150 64C132 52 108 56 96 72", 96, 72, 128),
      ].join(""),
    ),
    svg(
      "Swing Seat Hitch step 3: spread the interlocked turns outward to opposite faces of the plank",
      [
        // Back cradle sling behind plank
        strand("M68 100C86 138 154 138 172 100", "standing", { casing: false }),
        swingPlank(104),
        // Left side spread gripping left edge of plank
        strand("M104 22C94 56 76 80 62 104C54 118 68 136 92 128", "standing"),
        // Right side spread gripping right edge of plank
        strand("M136 22C146 56 164 80 178 104C186 118 172 136 148 128", "working"),
        // Front balanced cross-cradle spanning the plank face
        strand("M62 104C92 120 148 120 178 104", "working"),
        tip(136, 22),
        arrow("M82 90L54 90", 54, 90, 180),
        arrow("M158 90L186 90", 186, 90, 0),
      ].join(""),
    ),
    svg(
      "Swing Seat Hitch step 4: join both ends overhead above the center so the wooden seat hangs level",
      [
        // Back cradle lines behind plank
        strand("M68 102L68 132C94 138 146 138 172 132L172 102", "standing", { casing: false }),
        swingPlank(104),
        // Balanced overhead suspension lines converging at center knot
        strand("M120 16L120 44", "standing"),
        strand("M120 44L68 104L68 128", "standing"),
        strand("M120 44L172 104L172 128", "working"),
        // Front cradle strap holding plank level
        strand("M68 116L172 116", "working"),
        // Overhead joining knot collar
        strand("M110 44C110 34 130 34 130 44C130 54 110 54 110 44Z", "working"),
        tip(134, 48),
        arrow("M102 36L102 16", 102, 16, -90, { solid: true }),
      ].join(""),
    ),
  ],
};
