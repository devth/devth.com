import { KNOT_DIAGRAMS } from "./knots-diagrams.js";

export const SOURCE_VIDEO_URL = "https://x.com/knowl_edge01/status/2135687489981653298";

export const KNOT_GROUPS = [
  { id: "all", label: "All" },
  { id: "anchors", label: "Anchors & posts" },
  { id: "tension", label: "Adjustable & tension" },
  { id: "loops", label: "Loops & slings" },
  { id: "bends", label: "Bends & tarps" },
];

export const KNOTS = [
  {
    number: "01",
    slug: "clove-hitch",
    name: "Clove Hitch",
    videoLabel: "Clove Hitch",
    timestamp: "0:00–0:07",
    group: "anchors",
    category: "Binding Hitch",
    release: "Adjustable (can jam under heavy load)",
    releaseShort: "Adjustable",
    anchor: "Vertical post / rail",
    summary:
      "Fast binding hitch tied around a post or rail with two crossing wraps that lock under steady tension.",
    overview:
      "Tied around a vertical stainless-steel post using the working-end method: wrap the working end behind the post, cross diagonally over the standing part on the front, wrap a second turn around the post above the crossing, tuck the working end under that diagonal crossing turn, and cinch tight.",
    uses: [
      "Starting and ending timber lashings cleanly",
      "Securing boat fenders or temporary lines to posts and rails",
      "Quick midline anchor that adjusts before locking tight",
    ],
    tips: [
      "Requires constant tension on the standing part to stay gripped.",
      "Can slip in slick synthetic rope or on smooth metal posts—back it up with two half hitches for critical loads.",
    ],
    steps: [
      {
        title: "First wrap behind the post",
        detail:
          "Hold the standing part on the left and pass the working end behind the post so it emerges cleanly on the right.",
        svg: KNOT_DIAGRAMS["clove-hitch"][0],
      },
      {
        title: "Cross diagonally over the front",
        detail:
          "Bring the working end diagonally up and left across the front of the post, crossing over the standing turn.",
        svg: KNOT_DIAGRAMS["clove-hitch"][1],
      },
      {
        title: "Second turn and tuck under",
        detail:
          "Wrap a second turn behind the post, return across the front, and tuck the working end underneath the diagonal crossing.",
        svg: KNOT_DIAGRAMS["clove-hitch"][2],
      },
      {
        title: "Cinch tight",
        detail:
          "Pull both ends opposite each other so the diagonal bridge pins the tucked tail firmly against the post.",
        svg: KNOT_DIAGRAMS["clove-hitch"][3],
      },
    ],
  },
  {
    number: "02",
    slug: "netting-knot",
    name: "Netting Knot (Sheet Bend)",
    videoLabel: "Jiyu Braided Net",
    videoLabelNote:
      'Shown on screen as "Jiyu Braided Net" (phonetic for Chinese 结网/织网, woven/braided net).',
    timestamp: "0:07–0:16",
    group: "bends",
    category: "Bend / Mesh Join",
    release: "Non-jamming",
    releaseShort: "Non-jamming",
    anchor: "Two cords (diamond mesh)",
    summary:
      "Classic non-jamming sheet bend that locks intersecting cords into a diamond mesh or joins unequal ropes.",
    overview:
      "Demonstrated on olive and red paracord diamond mesh: form a bight in the left (olive) mesh strand, pass the right (red) working strand up through the bight, wrap behind both legs of the bight, and tuck under its own standing part to lock the intersection cleanly.",
    uses: [
      "Weaving or repairing cargo nets, hammocks, and fishing nets",
      "Joining two ropes of equal or unequal diameter reliably",
      "Extending guylines or utility cords without jamming after load",
    ],
    tips: [
      "Keep both loose ends on the same side of the finished knot (standard Sheet Bend) for maximum holding power.",
      "For very slick synthetic cord, make a second turn around the bight (Double Sheet Bend).",
    ],
    steps: [
      {
        title: "Form a bight in the left strand",
        detail:
          "Shape a clean U-shaped bight in the left mesh strand and bring the right working strand up toward its eye.",
        svg: KNOT_DIAGRAMS["netting-knot"][0],
      },
      {
        title: "Up through and behind both legs",
        detail:
          "Pass the working strand up through the eye of the bight, then wrap it completely around the back of both legs.",
        svg: KNOT_DIAGRAMS["netting-knot"][1],
      },
      {
        title: "Tuck under its own standing leg",
        detail:
          "Bring the working end across the front and tuck it underneath its own standing part, keeping both tails on the same side.",
        svg: KNOT_DIAGRAMS["netting-knot"][2],
      },
      {
        title: "Dress the mesh intersection",
        detail:
          "Pull all four mesh legs snug so the bend locks squarely at the diamond corner without jamming.",
        svg: KNOT_DIAGRAMS["netting-knot"][3],
      },
    ],
  },
  {
    number: "03",
    slug: "tent-peg-hitch",
    name: "Tent Peg Adjustable Guyline Hitch",
    videoLabel: "Tent Peg Knot",
    videoLabelNote: 'Shown on screen as "Tent Peg Knot".',
    timestamp: "0:16–0:25",
    group: "tension",
    category: "Adjustable Loop / Friction Hitch",
    release: "Slide-adjustable",
    releaseShort: "Slide-adjustable",
    anchor: "Ground tent stake / peg",
    summary:
      "Slide-adjustable guyline hitch that lets you retighten tent or tarp lines on the peg without untying.",
    overview:
      "Passes the guyline around the ground tent peg and back alongside the standing part, adds a captive guide turn near the lower section, then ties an adjustable sliding grip hitch (taut-line / midshipman's-style coils plus a locking half hitch) higher on the standing line so sliding the knot tunes line tension.",
    uses: [
      "Pitching tents, tarps, canopies, and guyed shelters",
      "Retightening guylines quickly as cord stretches or absorbs moisture",
      "Securing loads where periodic slack adjustment is needed",
    ],
    tips: [
      "Dress the internal friction coils snugly against the standing line so they bite immediately under tension.",
      "In slippery cordage, add an extra internal turn (Midshipman's Hitch) before the outer locking half hitch.",
    ],
    steps: [
      {
        title: "Route around the tent peg",
        detail:
          "Lead the guyline from the shelter down around the angled tent peg and bring the working end back up beside the standing line.",
        svg: KNOT_DIAGRAMS["tent-peg-hitch"][0],
      },
      {
        title: "Add a captive lower turn",
        detail:
          "Wrap a neat lower guide turn around the standing line near the peg to keep the loop aligned.",
        svg: KNOT_DIAGRAMS["tent-peg-hitch"][1],
      },
      {
        title: "Tie friction coils and locking hitch",
        detail:
          "Higher on the standing line, wrap two snug friction coils toward the loop, then finish above them with an outer locking half hitch.",
        svg: KNOT_DIAGRAMS["tent-peg-hitch"][2],
      },
      {
        title: "Slide to tune tension",
        detail:
          "Slide the dressed grip hitch up the guyline to take out slack; pull tension locks the coils firmly in place.",
        svg: KNOT_DIAGRAMS["tent-peg-hitch"][3],
      },
    ],
  },
  {
    number: "04",
    slug: "stake-locking-hitch",
    name: "Stake-Locking Hitch",
    videoLabel: "Stake-locking Knot",
    videoLabelNote: 'Shown on screen as "Stake-locking Knot".',
    timestamp: "0:25–0:31",
    group: "anchors",
    category: "Post / Stake Hitch",
    release: "Jam-locking under load",
    releaseShort: "Jam-locking",
    anchor: "Vertical wooden post / stake",
    summary:
      "Jam-locking post hitch whose threaded top collar bites into wooden stakes under downward pull.",
    overview:
      "Holds the rope horizontally behind the wooden post, forms an overhand loop in front, wraps the working end around the back of the post and across the front behind the standing part, pulls the standing part through the loop, and threads the working end through the top collar before cinching tight under downward load.",
    uses: [
      "Anchoring a line to a vertical wooden stake, tree, or fence post",
      "Holding heavy downward tension without sliding down the post",
      "Camp rigging where a stout timber post serves as a fixed anchor",
    ],
    tips: [
      "Tighten firmly onto the bark or wood grain so the collar bites before applying full load.",
      "Leave a generous tail so the working end cannot work back out during cyclic slack.",
    ],
    steps: [
      {
        title: "Wrap behind and form front loop",
        detail:
          "Lay the rope horizontally behind the stake and cross the two legs in front to form an open overhand loop.",
        svg: KNOT_DIAGRAMS["stake-locking-hitch"][0],
      },
      {
        title: "Wrap back and draw standing bight",
        detail:
          "Carry the working end around the back of the stake while drawing a bight of the standing part upward through the front loop.",
        svg: KNOT_DIAGRAMS["stake-locking-hitch"][1],
      },
      {
        title: "Thread working end through top collar",
        detail:
          "Pass the working end cleanly through the top collar loop formed on the front face of the stake.",
        svg: KNOT_DIAGRAMS["stake-locking-hitch"][2],
      },
      {
        title: "Cinch under downward load",
        detail:
          "Pull downward on the standing line to lock the threaded collar tightly into the wooden stake.",
        svg: KNOT_DIAGRAMS["stake-locking-hitch"][3],
      },
    ],
  },
  {
    number: "05",
    slug: "bowline",
    name: "Bowline",
    videoLabel: "Bowline Rescue Knot",
    videoLabelNote: 'Shown on screen as "Bowline Rescue Knot".',
    timestamp: "0:31–0:37",
    group: "loops",
    category: "Fixed Loop",
    release: 'Easy to untie after heavy load ("break the back")',
    releaseShort: "Non-jamming",
    anchor: "Vertical tree trunk / rescue anchor",
    summary:
      "Classic fixed loop tied with the fast slip-loop capsize method that never slips or jams under heavy load.",
    overview:
      "Demonstrated around a tree trunk using the fast snap/slip-loop method: form a loop in the standing line, pull a bight of the working end through, capsize and flip the loop to wrap the collar around the standing part, and dress it cleanly into a classic non-slip bowline.",
    uses: [
      "Hauling loops and mooring lines around pilings or tree trunks",
      "Tying fixed anchor loops that must untie easily after extreme load",
      "General utility and rescue rigging (always backed up with a stopper)",
    ],
    tips: [
      "Classic bowlines can shake loose under cyclic slack—always add a double overhand stopper knot on the working tail for safety-critical or rescue loads.",
      'To untie after heavy loading, push the collar ("break the back") forward toward the loop to spill the tension effortlessly.',
    ],
    steps: [
      {
        title: "Wrap trunk and form standing loop",
        detail:
          "Pass the rope around the tree trunk and form a small overhand loop on the standing part.",
        svg: KNOT_DIAGRAMS.bowline[0],
      },
      {
        title: "Pull working bight through",
        detail:
          "Draw a bight of the working end up through the standing loop to set up the fast slip-loop capsize.",
        svg: KNOT_DIAGRAMS.bowline[1],
      },
      {
        title: "Capsize the collar around standing",
        detail:
          "Pull the standing line so the loop flips into a collar wrapping around the working bight, then tuck the tail back through.",
        svg: KNOT_DIAGRAMS.bowline[2],
      },
      {
        title: "Dress the fixed bowline",
        detail:
          "Snug the collar and bight together so the loop holds a fixed circumference under heavy load.",
        svg: KNOT_DIAGRAMS.bowline[3],
      },
    ],
  },
  {
    number: "06",
    slug: "highwaymans-hitch",
    name: "Highwayman's Hitch",
    videoLabel: "Magic Quick-release Knot",
    videoLabelNote: 'Shown on screen as "Magic Quick-release Knot".',
    timestamp: "0:37–0:43",
    group: "anchors",
    category: "Quick-Release Hitch",
    release: "Instant spill with one tug on the working end",
    releaseShort: "Quick-release",
    anchor: "Vertical tree trunk / hitching rail",
    summary:
      "Quick-release mooring hitch that holds firm on the standing line and spills completely off the post with one pull on the tail.",
    overview:
      "Passes a folded bight behind the trunk, draws a bight from the standing leg forward through that initial bight, then passes a slipped bight of the working end through the second loop and pulls the standing part down to lock. Loading the standing line holds tight; one tug on the free tail releases the entire hitch cleanly.",
    uses: [
      "Temporary tethering and quick-release boat mooring",
      "Camp gear lines and utility drops retrieved from a distance",
      "Situations where instant untying under light load is essential",
    ],
    tips: [
      "Never use for climbing, overhead loads, or unattended critical anchors—an accidental snag on the working tail releases the knot completely.",
      "Always pull ONLY the standing part when loading and verify which leg is the release tail.",
    ],
    steps: [
      {
        title: "Pass a bight behind the trunk",
        detail:
          "Fold a bight of rope and pass it horizontally behind the tree trunk so the closed loop emerges on the left.",
        svg: KNOT_DIAGRAMS["highwaymans-hitch"][0],
      },
      {
        title: "Draw standing bight through",
        detail:
          "Pull a bight from the standing leg across the front of the trunk and push it forward through the initial bight.",
        svg: KNOT_DIAGRAMS["highwaymans-hitch"][1],
      },
      {
        title: "Lock with slipped working bight",
        detail:
          "Pass a slipped bight of the working end through the standing bight, then pull the standing line downward to snug the lock.",
        svg: KNOT_DIAGRAMS["highwaymans-hitch"][2],
      },
      {
        title: "Load standing, tug tail to spill",
        detail:
          "Downward pull on the standing line holds firm; one crisp tug on the free working tail spills the entire hitch off the trunk.",
        svg: KNOT_DIAGRAMS["highwaymans-hitch"][3],
      },
    ],
  },
  {
    number: "07",
    slug: "truckers-hitch",
    name: "Trucker's Hitch",
    videoLabel: "Trucker's Hitch",
    timestamp: "0:43–0:50",
    group: "tension",
    category: "Mechanical Advantage / Pulley Hitch",
    release: "Quick-release (with slipped half hitches)",
    releaseShort: "Quick-release",
    anchor: "Inline standing line to tie-down point",
    summary:
      "High-tension tie-down system using an inline directional slip-loop as a 2:1 / 3:1 rope pulley.",
    overview:
      "Twists a loop in the upper standing part, pulls a bight from above through the twist to create a directional inline slip-loop, threads the working end up from the lower anchor point through that loop, and hauls down hard to multiply line tension before locking off.",
    uses: [
      "Securing cargo in truck beds, trailers, and roof racks",
      "Pulling taut tarp ridgelines and shelter guylines",
      "Any tie-down requiring high mechanical tension without hardware",
    ],
    tips: [
      "Lock off the tensioned working end below the pulley loop with two half hitches (slip the last one for fast release).",
      "Avoid extreme shock loads on thin cord—high pulley friction can heat or abrade synthetic rope fibers.",
    ],
    steps: [
      {
        title: "Twist an inline loop",
        detail:
          "Midway along the standing line, twist a single overhand loop ready to receive a bight from above.",
        svg: KNOT_DIAGRAMS["truckers-hitch"][0],
      },
      {
        title: "Pull upper bight through twist",
        detail:
          "Draw a bight from the upper standing part down through the twist to create a directional pulley eye.",
        svg: KNOT_DIAGRAMS["truckers-hitch"][1],
      },
      {
        title: "Route from anchor through pulley",
        detail:
          "Pass the working end around the lower tie-down point, bring it back up, and thread it through the inline slip-loop.",
        svg: KNOT_DIAGRAMS["truckers-hitch"][2],
      },
      {
        title: "Haul down and lock off",
        detail:
          "Pull down firmly on the working end for mechanical advantage, then secure the tension with two half hitches.",
        svg: KNOT_DIAGRAMS["truckers-hitch"][3],
      },
    ],
  },
  {
    number: "08",
    slug: "fabric-corner-hitch",
    name: "Fabric Corner Hitch (Grommet-Free Tarp Knot)",
    videoLabel: "Fabric Corner Knot",
    videoLabelNote: 'Shown on screen as "Fabric Corner Knot".',
    timestamp: "0:50–0:56",
    group: "bends",
    category: "Sheet Bend on Fabric / Tarp Hitch",
    release: "Easy untie when slack",
    releaseShort: "Easy untie",
    anchor: "Gathered corner of a tarp or canvas sheet",
    summary:
      "Toggle-free tarp attachment that bends a folded fabric corner directly through a cord loop without grommets or pebbles.",
    overview:
      "Gathers the corner of the tarp, lays the cord behind the gathered neck, forms a cord loop on the front face, bends the gathered fabric tip downward and tucks the folded fabric through the rope loop—creating a toggle-free sheet bend around the fabric itself—then pulls the standing line taut so the collar grips tightly.",
    uses: [
      "Attaching guylines to grommetless tarps, canvas, or drop cloths",
      "Rescuing a tarp with a torn-out brass grommet in the field",
      "Rigging emergency windbreaks and rain shelters without hardware",
    ],
    tips: [
      "Works best on woven tarps, canvas, or ripstop nylon.",
      "On very thin or slick polyethylene plastic sheeting, wrap a smooth pebble or button inside the gathered corner first to prevent tearing in high wind.",
    ],
    steps: [
      {
        title: "Gather corner and lay cord behind",
        detail:
          "Bunch the fabric corner into a narrow neck and lay the cord horizontally behind it.",
        svg: KNOT_DIAGRAMS["fabric-corner-hitch"][0],
      },
      {
        title: "Form an open cord loop in front",
        detail:
          "Bring the working end across the front of the gathered tarp to lay an open rope loop against the fabric.",
        svg: KNOT_DIAGRAMS["fabric-corner-hitch"][1],
      },
      {
        title: "Fold fabric tip through the loop",
        detail:
          "Bend the gathered fabric tip downward and tuck the folded corner cleanly through the rope loop.",
        svg: KNOT_DIAGRAMS["fabric-corner-hitch"][2],
      },
      {
        title: "Pull standing line taut",
        detail:
          "Draw the standing line tight so the cord collar cinches down and locks the folded fabric bulb securely.",
        svg: KNOT_DIAGRAMS["fabric-corner-hitch"][3],
      },
    ],
  },
  {
    number: "09",
    slug: "farrimond-friction-hitch",
    name: "Farrimond Friction Hitch",
    videoLabel: "Trucker's Hitch",
    mislabeled: true,
    mislabeledNote:
      'Caption correction: The original video accidentally reused the "Trucker\'s Hitch" caption from knot #07 here while demonstrating a Farrimond Friction Hitch.',
    timestamp: "0:56–1:03",
    group: "tension",
    category: "Quick-Release Friction Hitch",
    release: "Slide-adjustable + instant quick-release tail",
    releaseShort: "Slide + quick-release",
    anchor: "Horizontal bar / rail / ridgeline",
    summary:
      "Slide-adjustable friction hitch invented by Chris Farrimond that grips under load and releases instantly with one tug on the tail.",
    overview:
      "Passes the rope over a horizontal bar, forms a bight loop on the standing part, wraps the working end twice around both legs of the standing bight to build friction coils, then tucks a slipped bight of the working end through the lower eye and dresses it snug. It slides smoothly to tune tension, locks under load, and spills immediately when you pull the working tail.",
    uses: [
      "Adjustable tarp guylines and hammock ridgelines",
      "Clothesline tensioning and camp utility lines",
      "Anywhere you want Taut-Line adjustability combined with one-pull quick release",
    ],
    tips: [
      "Invented by Chris Farrimond in 2008 as a quick-release alternative to the Taut-Line Hitch.",
      "Keep the slipped bight clearly exposed so it cannot pull through accidentally, and verify both coils wrap neatly in the same direction so they grip under tension.",
    ],
    steps: [
      {
        title: "Over rail and form standing bight",
        detail:
          "Pass the rope over the horizontal rail and pinch an open bight loop in the standing line below.",
        svg: KNOT_DIAGRAMS["farrimond-friction-hitch"][0],
      },
      {
        title: "Wrap twice around both legs",
        detail:
          "Bring the working end down and wrap two clean, parallel friction coils around both legs of the standing bight.",
        svg: KNOT_DIAGRAMS["farrimond-friction-hitch"][1],
      },
      {
        title: "Tuck a slipped bight through the eye",
        detail:
          "Pass a slipped bight of the working end through the open bottom eye of the standing bight, leaving the free tail outside.",
        svg: KNOT_DIAGRAMS["farrimond-friction-hitch"][2],
      },
      {
        title: "Slide to adjust, tug tail to release",
        detail:
          "Slide the dressed coils along the standing line to adjust tension; one pull on the working tail spills the entire hitch.",
        svg: KNOT_DIAGRAMS["farrimond-friction-hitch"][3],
      },
    ],
  },
  {
    number: "10",
    slug: "swing-seat-hitch",
    name: "Swing Seat Hitch (Scaffold / Barrel Sling)",
    videoLabel: "Swing Knot",
    videoLabelNote: 'Shown on screen as "Swing Knot".',
    timestamp: "1:03–1:12",
    group: "loops",
    category: "Sling / Plank Hitch",
    release: "Fixed cradle",
    releaseShort: "Fixed cradle",
    anchor: "Wooden swing board / plank / cylindrical object",
    summary:
      "Balanced scaffold and barrel sling cradle that grips both edges of a wooden plank so it hangs level without tilting.",
    overview:
      "Opens with a brief preview of the finished cradle holding the wooden seat level, then shows the tie: wrap two parallel turns around the wooden plank horizontally, lift the outer wrap over the inner wrap, spread the interlocked turns outward to opposite faces of the plank, and tie both ends together overhead above center.",
    uses: [
      "Tree swings and improvised bosun's chairs",
      "Suspending scaffolding planks level without drilling holes",
      "Hoisting buckets, pots, or timber beams horizontally",
    ],
    tips: [
      "Center the two spread wraps evenly on opposite plank faces and test under body weight close to the ground before swinging.",
      "Tie the overhead join with a reliable non-slip knot such as a Bowline or Figure-Eight Follow-Through.",
    ],
    steps: [
      {
        title: "Wrap two turns around the plank",
        detail:
          "Make two parallel horizontal turns around the wooden swing seat with both ends trailing upward.",
        svg: KNOT_DIAGRAMS["swing-seat-hitch"][0],
      },
      {
        title: "Lift outer wrap over inner wrap",
        detail:
          "Lift the outer wrap up and pass it over the inner wrap on top of the plank so the two turns interlock.",
        svg: KNOT_DIAGRAMS["swing-seat-hitch"][1],
      },
      {
        title: "Spread turns to opposite faces",
        detail:
          "Spread the interlocked turns outward to opposite edges of the plank to build a wide, balanced cradle.",
        svg: KNOT_DIAGRAMS["swing-seat-hitch"][2],
      },
      {
        title: "Join both ends overhead",
        detail:
          "Bring both ends straight up above the center of the plank and secure them with a non-slip overhead knot.",
        svg: KNOT_DIAGRAMS["swing-seat-hitch"][3],
      },
    ],
  },
];
