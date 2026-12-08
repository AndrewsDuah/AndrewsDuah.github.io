// Formula Lab: fill in the missing piece of an introductory physics formula.
(() => {
  const ROUND_LENGTH = 10;
  const POINTS = [10, 5, 2, 0]; // by number of wrong attempts before the right answer
  const STORAGE_KEY = "formula-lab-best";

  const i = (s) => `<i>${s}</i>`;
  const sub = (s) => `<sub>${s}</sub>`;
  const sup = (s) => `<sup>${s}</sup>`;
  const sq = sup("2");
  const half = "½";

  // q: formula with {} for the blank; a: answer; d: three wrong options; n: name; e: explanation.
  const BANK = [
    // Mechanics
    {
      t: "Mechanics",
      n: "Newton’s second law",
      q: `${i("F")}<sub>net</sub> = {}`,
      a: i("ma"),
      d: [i("mv"), `${i("m")}/${i("a")}`, `${half}${i("mv")}${sq}`],
      e: "The net force on an object equals its mass times its acceleration.",
    },
    {
      t: "Mechanics",
      n: "Velocity under constant acceleration",
      q: `${i("v")} = ${i("v")}${sub("0")} + {}`,
      a: i("at"),
      d: [`${half}${i("at")}${sq}`, `${i("a")}/${i("t")}`, `${i("v")}${sub("0")}${i("t")}`],
      e: "Velocity changes linearly with time when acceleration is constant.",
    },
    {
      t: "Mechanics",
      n: "Position under constant acceleration",
      q: `${i("x")} = ${i("x")}${sub("0")} + ${i("v")}${sub("0")}${i("t")} + {}`,
      a: `${half}${i("at")}${sq}`,
      d: [i("at"), `2${i("at")}${sq}`, `${half}${i("a")}${sq}${i("t")}`],
      e: "Displacement grows quadratically in time under constant acceleration.",
    },
    {
      t: "Mechanics",
      n: "Timeless kinematic equation",
      q: `${i("v")}${sq} = ${i("v")}${sub("0")}${sq} + {}`,
      a: `2${i("a")}Δ${i("x")}`,
      d: [`${i("a")}Δ${i("x")}`, `2${i("a")}Δ${i("t")}`, `${half}${i("a")}Δ${i("x")}`],
      e: "Relates speeds and displacement without needing the elapsed time.",
    },
    {
      t: "Mechanics",
      n: "Newton’s law of universal gravitation",
      q: `${i("F")}${sub("g")} = {}`,
      a: `${i("G")}${i("m")}${sub("1")}${i("m")}${sub("2")}/${i("r")}${sq}`,
      d: [
        `${i("G")}${i("m")}${sub("1")}${i("m")}${sub("2")}/${i("r")}`,
        `${i("G")}${i("m")}${sub("1")}${i("m")}${sub("2")}${i("r")}${sq}`,
        `${i("G")}${i("m")}${sub("1")}/${i("r")}`,
      ],
      e: "Gravity between two masses falls off as the inverse square of their separation.",
    },
    {
      t: "Mechanics",
      n: "Hooke’s law",
      q: `${i("F")}${sub("s")} = {}`,
      a: `−${i("kx")}`,
      d: [`−${half}${i("kx")}${sq}`, `−${i("k")}/${i("x")}`, `−${i("mx")}`],
      e: "A spring pulls back in proportion to how far it is stretched.",
    },
    {
      t: "Mechanics",
      n: "Centripetal acceleration",
      q: `${i("a")}${sub("c")} = {}`,
      a: `${i("v")}${sq}/${i("r")}`,
      d: [`${i("v")}/${i("r")}`, i("vr"), `${i("v")}${sq}${i("r")}`],
      e: "Moving in a circle at speed v requires acceleration v²/r toward the center.",
    },
    {
      t: "Mechanics",
      n: "Kinetic friction",
      q: `${i("f")}${sub("k")} = {}`,
      a: `μ${sub("k")}${i("N")}`,
      d: [`μ${sub("k")}/${i("N")}`, `${i("N")}/μ${sub("k")}`, `μ${sub("k")}${i("v")}`],
      e: "Sliding friction is proportional to the normal force.",
    },
    {
      t: "Mechanics",
      n: "Torque",
      q: `τ = {}`,
      a: `${i("rF")} sin θ`,
      d: [`${i("rF")} cos θ`, `${i("F")}/${i("r")}`, `${i("mr")}${sq}`],
      e: "Only the force component perpendicular to the lever arm produces torque.",
    },
    {
      t: "Mechanics",
      n: "Period of a simple pendulum",
      q: `${i("T")} = {}`,
      a: `2π√(${i("L")}/${i("g")})`,
      d: [`2π√(${i("g")}/${i("L")})`, `π√(${i("L")}/${i("g")})`, `2π${i("L")}/${i("g")}`],
      e: "For small swings the period depends only on length and g, not on mass.",
    },
    {
      t: "Mechanics",
      n: "Period of a mass on a spring",
      q: `${i("T")} = {}`,
      a: `2π√(${i("m")}/${i("k")})`,
      d: [`2π√(${i("k")}/${i("m")})`, `2π${i("m")}/${i("k")}`, `√(${i("m")}/${i("k")})`],
      e: "Heavier masses and softer springs oscillate more slowly.",
    },

    // Energy & momentum
    {
      t: "Energy & momentum",
      n: "Kinetic energy",
      q: `${i("K")} = {}`,
      a: `${half}${i("mv")}${sq}`,
      d: [`${i("mv")}${sq}`, `${half}${i("mv")}`, i("mgh")],
      e: "Energy of motion grows with the square of speed.",
    },
    {
      t: "Energy & momentum",
      n: "Gravitational potential energy near Earth",
      q: `${i("U")}${sub("g")} = {}`,
      a: i("mgh"),
      d: [`${half}${i("mgh")}`, `${i("mg")}/${i("h")}`, `${i("mh")}${sq}`],
      e: "Lifting mass m through height h stores energy mgh.",
    },
    {
      t: "Energy & momentum",
      n: "Elastic potential energy",
      q: `${i("U")}${sub("s")} = {}`,
      a: `${half}${i("kx")}${sq}`,
      d: [i("kx"), `${half}${i("kx")}`, `${i("kx")}${sq}`],
      e: "Energy stored in a spring grows with the square of its stretch.",
    },
    {
      t: "Energy & momentum",
      n: "Linear momentum",
      q: `${i("p")} = {}`,
      a: i("mv"),
      d: [i("ma"), `${half}${i("mv")}${sq}`, `${i("m")}/${i("v")}`],
      e: "Momentum is mass times velocity, and it is conserved in isolated systems.",
    },
    {
      t: "Energy & momentum",
      n: "Impulse–momentum theorem",
      q: `${i("J")} = Δ${i("p")} = {}`,
      a: `${i("F")}Δ${i("t")}`,
      d: [`${i("F")}/Δ${i("t")}`, `${i("m")}Δ${i("t")}`, `${i("F")}Δ${i("x")}`],
      e: "A force acting over a time interval changes momentum.",
    },
    {
      t: "Energy & momentum",
      n: "Work done by a constant force",
      q: `${i("W")} = {}`,
      a: `${i("Fd")} cos θ`,
      d: [`${i("Fd")} sin θ`, `${i("F")}/${i("d")}`, `${half}${i("Fd")}`],
      e: "Only the force component along the displacement does work.",
    },
    {
      t: "Energy & momentum",
      n: "Average power",
      q: `${i("P")} = {}`,
      a: `${i("W")}/Δ${i("t")}`,
      d: [`${i("W")}Δ${i("t")}`, `Δ${i("t")}/${i("W")}`, `${i("F")}/${i("v")}`],
      e: "Power is the rate at which work is done.",
    },
    {
      t: "Energy & momentum",
      n: "Angular momentum",
      q: `${i("L")} = {}`,
      a: `${i("I")}ω`,
      d: [`${half}${i("I")}ω${sq}`, `${i("I")}/ω`, `${i("m")}ω`],
      e: "The rotational analogue of p = mv.",
    },
    {
      t: "Energy & momentum",
      n: "Rotational kinetic energy",
      q: `${i("K")}${sub("rot")} = {}`,
      a: `${half}${i("I")}ω${sq}`,
      d: [`${i("I")}ω`, `${half}${i("I")}ω`, `${i("I")}ω${sq}`],
      e: "The rotational analogue of ½mv².",
    },

    // Electricity & magnetism
    {
      t: "Electricity & magnetism",
      n: "Coulomb’s law",
      q: `${i("F")}${sub("e")} = {}`,
      a: `${i("k")}${i("q")}${sub("1")}${i("q")}${sub("2")}/${i("r")}${sq}`,
      d: [
        `${i("k")}${i("q")}${sub("1")}${i("q")}${sub("2")}/${i("r")}`,
        `${i("k")}${i("q")}${sub("1")}${i("q")}${sub("2")}${i("r")}${sq}`,
        `${i("k")}${i("q")}${sub("1")}/${i("r")}`,
      ],
      e: "Like gravity, the electric force between point charges is inverse-square.",
    },
    {
      t: "Electricity & magnetism",
      n: "Ohm’s law",
      q: `${i("V")} = {}`,
      a: i("IR"),
      d: [`${i("I")}/${i("R")}`, `${i("R")}/${i("I")}`, `${i("I")}${sq}${i("R")}`],
      e: "Voltage across a resistor is proportional to the current through it.",
    },
    {
      t: "Electricity & magnetism",
      n: "Electric power",
      q: `${i("P")} = {}`,
      a: i("IV"),
      d: [`${i("V")}/${i("I")}`, `${i("I")}/${i("V")}`, `${i("V")}${sq}${i("R")}`],
      e: "Power delivered is current times voltage (also I²R or V²/R for a resistor).",
    },
    {
      t: "Electricity & magnetism",
      n: "Capacitance",
      q: `${i("C")} = {}`,
      a: `${i("Q")}/${i("V")}`,
      d: [i("QV"), `${i("V")}/${i("Q")}`, `${half}${i("QV")}`],
      e: "Capacitance is charge stored per volt.",
    },
    {
      t: "Electricity & magnetism",
      n: "Magnetic force on a moving charge",
      q: `${i("F")}${sub("B")} = {}`,
      a: `${i("qvB")} sin θ`,
      d: [`${i("qvB")} cos θ`, `${i("qB")}/${i("v")}`, i("qE")],
      e: "The magnetic force is perpendicular to both velocity and field — the reason charged tracks curve in a detector.",
    },
    {
      t: "Electricity & magnetism",
      n: "Electric field of a point charge",
      q: `${i("E")} = {}`,
      a: `${i("kq")}/${i("r")}${sq}`,
      d: [`${i("kq")}/${i("r")}`, `${i("kq")}${sq}/${i("r")}`, `${i("kq")}${i("r")}${sq}`],
      e: "Field strength falls off as 1/r² from a point charge.",
    },
    {
      t: "Electricity & magnetism",
      n: "Resistors in series",
      q: `${i("R")}${sub("eq")} = {}`,
      a: `${i("R")}${sub("1")} + ${i("R")}${sub("2")}`,
      d: [
        `${i("R")}${sub("1")}${i("R")}${sub("2")}`,
        `(${i("R")}${sub("1")} + ${i("R")}${sub("2")})/2`,
        `1/${i("R")}${sub("1")} + 1/${i("R")}${sub("2")}`,
      ],
      e: "In series the same current flows through each resistor, so resistances add.",
    },
    {
      t: "Electricity & magnetism",
      n: "Energy stored in a capacitor",
      q: `${i("U")}${sub("C")} = {}`,
      a: `${half}${i("CV")}${sq}`,
      d: [i("CV"), `${half}${i("CV")}`, `${i("C")}${sq}${i("V")}`],
      e: "Charging a capacitor stores energy in its electric field.",
    },
    {
      t: "Electricity & magnetism",
      n: "RC time constant",
      q: `τ${sub("RC")} = {}`,
      a: i("RC"),
      d: [`${i("R")}/${i("C")}`, `${i("C")}/${i("R")}`, `1/(${i("RC")})`],
      e: "After one time constant a charging capacitor reaches about 63% of its final voltage.",
    },
    {
      t: "Electricity & magnetism",
      n: "Magnetic field of a long straight wire",
      q: `${i("B")} = {}`,
      a: `μ${sub("0")}${i("I")}/(2π${i("r")})`,
      d: [`μ${sub("0")}${i("I")}/(4π${i("r")}${sq})`, `μ${sub("0")}${i("Ir")}/(2π)`, `2πμ${sub("0")}${i("I")}/${i("r")}`],
      e: "Ampère’s law gives a field that circles the wire and falls off as 1/r.",
    },
    {
      t: "Electricity & magnetism",
      n: "Faraday’s law of induction",
      q: `ℰ = {}`,
      a: `−${i("N")} dΦ${sub("B")}/d${i("t")}`,
      d: [`${i("N")}Φ${sub("B")}${i("t")}`, `−dΦ${sub("B")}/d${i("x")}`, `−${i("N")}Φ${sub("B")}/${i("B")}`],
      e: "A changing magnetic flux induces an emf; the minus sign is Lenz’s law.",
    },

    // Waves & optics
    {
      t: "Waves & optics",
      n: "Wave speed",
      q: `${i("v")} = {}`,
      a: `${i("f")}λ`,
      d: [`${i("f")}/λ`, `λ/${i("f")}`, `2π${i("f")}λ`],
      e: "A wave advances one wavelength every period.",
    },
    {
      t: "Waves & optics",
      n: "Frequency and period",
      q: `${i("f")} = {}`,
      a: `1/${i("T")}`,
      d: [i("T"), `2π${i("T")}`, `${i("T")}${sq}`],
      e: "Frequency counts cycles per second; the period is seconds per cycle.",
    },
    {
      t: "Waves & optics",
      n: "Snell’s law",
      q: `${i("n")}${sub("1")} sin θ${sub("1")} = {}`,
      a: `${i("n")}${sub("2")} sin θ${sub("2")}`,
      d: [`${i("n")}${sub("2")} cos θ${sub("2")}`, `sin θ${sub("2")}/${i("n")}${sub("2")}`, `${i("n")}${sub("1")} sin θ${sub("2")}`],
      e: "Light bends toward the normal when it slows down in a denser medium.",
    },
    {
      t: "Waves & optics",
      n: "Thin lens equation",
      q: `1/${i("f")} = {}`,
      a: `1/${i("d")}${sub("o")} + 1/${i("d")}${sub("i")}`,
      d: [`${i("d")}${sub("o")} + ${i("d")}${sub("i")}`, `1/(${i("d")}${sub("o")}${i("d")}${sub("i")})`, `${i("d")}${sub("o")}/${i("d")}${sub("i")}`],
      e: "Relates focal length to object and image distances.",
    },
    {
      t: "Waves & optics",
      n: "Index of refraction",
      q: `${i("n")} = {}`,
      a: `${i("c")}/${i("v")}`,
      d: [`${i("v")}/${i("c")}`, i("cv"), `${i("c")}${sq}/${i("v")}`],
      e: "How much slower light travels in a medium than in vacuum.",
    },
    {
      t: "Waves & optics",
      n: "Double-slit bright fringes",
      q: `${i("d")} sin θ = {}`,
      a: `${i("m")}λ`,
      d: [`λ/${i("m")}`, `${i("m")}λ${sq}`, `${i("m")}/λ`],
      e: "Bright fringes appear where path lengths differ by a whole number of wavelengths.",
    },

    // Thermodynamics
    {
      t: "Thermodynamics",
      n: "Ideal gas law",
      q: `${i("PV")} = {}`,
      a: i("nRT"),
      d: [`${i("nR")}/${i("T")}`, `${i("RT")}/${i("n")}`, `${i("nRT")}${sq}`],
      e: "Pressure, volume, and temperature of an ideal gas are linked by the gas constant.",
    },
    {
      t: "Thermodynamics",
      n: "Heat and temperature change",
      q: `${i("Q")} = {}`,
      a: `${i("mc")}Δ${i("T")}`,
      d: [`${i("mc")}/Δ${i("T")}`, `${i("c")}Δ${i("T")}/${i("m")}`, `${i("mc")}Δ${i("T")}${sq}`],
      e: "Heat needed depends on mass, specific heat, and temperature change.",
    },
    {
      t: "Thermodynamics",
      n: "First law of thermodynamics (W done by the system)",
      q: `Δ${i("U")} = {}`,
      a: `${i("Q")} − ${i("W")}`,
      d: [i("QW"), `${i("Q")}/${i("W")}`, `${i("W")} − ${i("Q")}`],
      e: "Energy conservation: heat added minus work done by the system.",
    },
    {
      t: "Thermodynamics",
      n: "Carnot efficiency",
      q: `${i("e")}${sub("max")} = {}`,
      a: `1 − ${i("T")}${sub("C")}/${i("T")}${sub("H")}`,
      d: [
        `1 − ${i("T")}${sub("H")}/${i("T")}${sub("C")}`,
        `${i("T")}${sub("C")}/${i("T")}${sub("H")}`,
        `1 + ${i("T")}${sub("C")}/${i("T")}${sub("H")}`,
      ],
      e: "No heat engine operating between two temperatures can beat this efficiency.",
    },
    {
      t: "Thermodynamics",
      n: "Stefan–Boltzmann law",
      q: `${i("P")}${sub("rad")} = {}`,
      a: `εσ${i("A")}${i("T")}${sup("4")}`,
      d: [`εσ${i("A")}${i("T")}${sq}`, `εσ${i("A")}/${i("T")}${sup("4")}`, `εσ${i("AT")}`],
      e: "Radiated power climbs steeply with temperature — double T, sixteen times the power.",
    },
    {
      t: "Thermodynamics",
      n: "Linear thermal expansion",
      q: `Δ${i("L")} = {}`,
      a: `α${i("L")}${sub("0")}Δ${i("T")}`,
      d: [`α${i("L")}${sub("0")}/Δ${i("T")}`, `αΔ${i("T")}/${i("L")}${sub("0")}`, `α${i("L")}${sub("0")}${sq}Δ${i("T")}`],
      e: "Most solids grow slightly longer in proportion to their temperature rise.",
    },

    // Modern physics
    {
      t: "Modern physics",
      n: "Mass–energy equivalence",
      q: `${i("E")}${sub("0")} = {}`,
      a: `${i("mc")}${sq}`,
      d: [i("mc"), `${half}${i("mc")}${sq}`, `${i("m")}${sq}${i("c")}`],
      e: "Rest mass is a form of energy — the reason colliders can create new particles.",
    },
    {
      t: "Modern physics",
      n: "Photon energy",
      q: `${i("E")}${sub("γ")} = {}`,
      a: i("hf"),
      d: [`${i("h")}/${i("f")}`, `${i("hf")}${sq}`, `${i("h")}λ`],
      e: "Light comes in quanta whose energy is proportional to frequency.",
    },
    {
      t: "Modern physics",
      n: "de Broglie wavelength",
      q: `λ = {}`,
      a: `${i("h")}/${i("p")}`,
      d: [i("hp"), `${i("p")}/${i("h")}`, `${i("h")}/${i("E")}`],
      e: "Every particle has a wavelength inversely proportional to its momentum.",
    },
    {
      t: "Modern physics",
      n: "Photoelectric effect",
      q: `${i("K")}${sub("max")} = {}`,
      a: `${i("hf")} − φ`,
      d: [`${i("hf")} + φ`, `φ − ${i("hf")}`, `${i("hf")}φ`],
      e: "A photon must supply the work function φ before an electron can escape.",
    },
    {
      t: "Modern physics",
      n: "Radioactive decay",
      q: `${i("N")}(${i("t")}) = {}`,
      a: `${i("N")}${sub("0")}${i("e")}<sup>−λ${i("t")}</sup>`,
      d: [`${i("N")}${sub("0")}${i("e")}<sup>λ${i("t")}</sup>`, `${i("N")}${sub("0")}λ${i("t")}`, `${i("N")}${sub("0")}(1 − λ${i("t")})`],
      e: "Unstable nuclei decay exponentially at a rate set by λ.",
    },
    {
      t: "Modern physics",
      n: "Half-life",
      q: `${i("t")}${sub("½")} = {}`,
      a: "ln 2 / λ",
      d: ["λ ln 2", "1/λ", "2/λ"],
      e: "The time for half of a sample to decay.",
    },
    {
      t: "Modern physics",
      n: "Bohr energy levels of hydrogen",
      q: `${i("E")}${sub(i("n"))} = {}`,
      a: `−13.6 eV / ${i("n")}${sq}`,
      d: [`−13.6 eV / ${i("n")}`, `−13.6 eV · ${i("n")}${sq}`, `+13.6 eV / ${i("n")}${sq}`],
      e: "Bound electron energies are negative and crowd together as n grows.",
    },
    {
      t: "Modern physics",
      n: "Lorentz factor",
      q: `γ = {}`,
      a: `1/√(1 − ${i("v")}${sq}/${i("c")}${sq})`,
      d: [`√(1 − ${i("v")}${sq}/${i("c")}${sq})`, `1/(1 − ${i("v")}/${i("c")})`, `1/√(1 + ${i("v")}${sq}/${i("c")}${sq})`],
      e: "Time dilation and length contraction both scale with γ.",
    },
    {
      t: "Modern physics",
      n: "Heisenberg uncertainty principle",
      q: `Δ${i("x")} Δ${i("p")} ≥ {}`,
      a: "ℏ/2",
      d: ["2ℏ", `${i("h")}/2`, `ℏ${sq}`],
      e: "Position and momentum cannot both be known with arbitrary precision.",
    },
  ];

  const TOPICS = ["All topics", ...new Set(BANK.map((item) => item.t))];
  const PRAISE = [
    "Nailed it!",
    "Exactly right!",
    "Spot on!",
    "Textbook perfect.",
    "Newton would approve.",
    "Correct — nice work!",
    "Right on the money!",
    "Beautiful.",
  ];
  const RETRY = ["Not quite — try again.", "Close, but no. Give it another shot.", "Check the units and try again.", "Hmm, not that one. Try again."];

  const shuffle = (list) => {
    const copy = [...list];
    for (let k = copy.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      [copy[k], copy[j]] = [copy[j], copy[k]];
    }
    return copy;
  };
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function loadBest() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  }
  function saveBest(best) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(best));
    } catch {
      // Best scores are a nicety; ignore storage failures.
    }
  }

  function init() {
    const app = document.querySelector("#formula-lab");
    if (!app) return;
    app.hidden = false;
    document.querySelector(".game-noscript")?.remove();

    const state = { topic: TOPICS[0], questions: [], index: 0, score: 0, streak: 0, bestStreak: 0, results: [] };
    let current;

    function renderStart() {
      const best = loadBest();
      app.innerHTML = `
        <div class="game-card game-start">
          <div class="game-start-head">
            <span class="game-icon" aria-hidden="true">⚛</span>
            <div>
              <h2>Formula Lab</h2>
              <p>Ten introductory physics formulas, each with a missing piece. Pick the term that completes it.</p>
            </div>
          </div>
          <ul class="game-rules">
            <li><strong>10 points</strong> for a first-try answer, 5 on the second, 2 on the third.</li>
            <li><strong>Streak bonus:</strong> +2 for every consecutive first-try answer after the first.</li>
            <li>Stuck? A <strong>hint</strong> reveals the law’s name, at the cost of half the points.</li>
            <li>Keyboard: <kbd>1</kbd>–<kbd>4</kbd> to answer, <kbd>H</kbd> for a hint, <kbd>Enter</kbd> to continue.</li>
          </ul>
          <fieldset class="topic-picker">
            <legend>Choose a topic</legend>
            <div class="topic-options">
              ${TOPICS.map((topic) => {
                const count = topic === TOPICS[0] ? BANK.length : BANK.filter((item) => item.t === topic).length;
                return `<button type="button" class="topic-chip" aria-pressed="${topic === state.topic}" data-topic="${topic}">${topic}<span>${count}</span></button>`;
              }).join("")}
            </div>
          </fieldset>
          <div class="game-start-foot">
            <button type="button" class="button button-primary game-begin">Start round <span aria-hidden="true">→</span></button>
            <p class="game-best">${best[state.topic] ? `Your best in ${state.topic}: <strong>${best[state.topic]}</strong> pts` : "No best score yet for this topic."}</p>
          </div>
        </div>`;
      app.querySelectorAll(".topic-chip").forEach((chip) =>
        chip.addEventListener("click", () => {
          state.topic = chip.dataset.topic;
          renderStart();
          app.querySelector(`[data-topic="${CSS.escape(state.topic)}"]`)?.focus();
        })
      );
      app.querySelector(".game-begin").addEventListener("click", startRound);
    }

    function startRound() {
      const pool = state.topic === TOPICS[0] ? BANK : BANK.filter((item) => item.t === state.topic);
      state.questions = shuffle(pool).slice(0, ROUND_LENGTH);
      Object.assign(state, { index: 0, score: 0, streak: 0, bestStreak: 0, results: [] });
      renderQuestion();
    }

    function renderQuestion() {
      const item = state.questions[state.index];
      current = { item, wrong: 0, hint: false, done: false, options: shuffle([item.a, ...item.d]) };
      const total = state.questions.length;
      const formula = item.q.replace("{}", '<span class="blank" aria-label="blank">?</span>');
      app.innerHTML = `
        <div class="game-card game-play">
          <div class="game-hud">
            <span class="hud-item">Question <strong>${state.index + 1}</strong> / ${total}</span>
            <span class="hud-item hud-streak${state.streak > 1 ? " is-hot" : ""}" title="Consecutive first-try answers">🔥 <strong>${state.streak}</strong></span>
            <span class="hud-item">Score <strong class="hud-score">${state.score}</strong></span>
          </div>
          <ol class="game-progress" aria-hidden="true">
            ${state.questions.map((_, k) => `<li class="${k < state.index ? state.results[k].class : k === state.index ? "is-current" : ""}"></li>`).join("")}
          </ol>
          <p class="tag game-topic">${item.t}</p>
          <div class="formula-display" aria-live="off"><span class="formula">${formula}</span></div>
          <p class="game-hint" hidden></p>
          <div class="game-options" role="group" aria-label="Answer choices">
            ${current.options.map((option, k) => `<button type="button" class="game-option" data-index="${k}"><kbd>${k + 1}</kbd><span class="formula">${option}</span></button>`).join("")}
          </div>
          <div class="game-feedback" role="status" aria-live="polite"></div>
          <div class="game-controls">
            <button type="button" class="button button-secondary game-hint-btn">Hint <span class="muted-note">(½ points)</span></button>
            <button type="button" class="button button-primary game-next" hidden>${state.index + 1 === total ? "See results" : "Next formula"} <span aria-hidden="true">→</span></button>
          </div>
          <canvas class="game-confetti" aria-hidden="true"></canvas>
        </div>`;
      app.querySelectorAll(".game-option").forEach((button) => button.addEventListener("click", () => choose(button)));
      app.querySelector(".game-hint-btn").addEventListener("click", showHint);
      app.querySelector(".game-next").addEventListener("click", next);
      app.querySelector(".game-option").focus({ preventScroll: true });
    }

    function showHint() {
      if (current.done || current.hint) return;
      current.hint = true;
      const hint = app.querySelector(".game-hint");
      hint.innerHTML = `Hint: <strong>${current.item.n}</strong>`;
      hint.hidden = false;
      app.querySelector(".game-hint-btn").disabled = true;
    }

    function choose(button) {
      if (current.done || button.disabled) return;
      const option = current.options[Number(button.dataset.index)];
      const feedback = app.querySelector(".game-feedback");
      if (option !== current.item.a) {
        current.wrong += 1;
        button.disabled = true;
        button.classList.add("is-wrong");
        if (!reduced()) {
          button.classList.remove("shake");
          void button.offsetWidth;
          button.classList.add("shake");
        }
        feedback.className = "game-feedback is-wrong";
        feedback.textContent = pick(RETRY);
        if (current.wrong >= 2) showHint();
        return;
      }

      current.done = true;
      const base = POINTS[Math.min(current.wrong, POINTS.length - 1)];
      let points = current.hint ? Math.floor(base / 2) : base;
      let bonus = 0;
      if (current.wrong === 0) {
        state.streak += 1;
        state.bestStreak = Math.max(state.bestStreak, state.streak);
        if (state.streak > 1) bonus = 2;
      } else {
        state.streak = 0;
      }
      points += bonus;
      state.score += points;
      state.results.push({
        item: current.item,
        wrong: current.wrong,
        hint: current.hint,
        points,
        class: current.wrong === 0 ? "is-right" : "is-retry",
      });

      button.classList.add("is-right");
      app.querySelectorAll(".game-option").forEach((other) => {
        if (other !== button) other.disabled = true;
      });
      const blank = app.querySelector(".blank");
      blank.innerHTML = current.item.a;
      blank.classList.add("is-filled");
      app.querySelector(".formula-display").classList.add("is-solved");
      app.querySelector(".hud-score").textContent = state.score;
      const streak = app.querySelector(".hud-streak");
      streak.querySelector("strong").textContent = state.streak;
      streak.classList.toggle("is-hot", state.streak > 1);

      const message = current.wrong === 0 ? pick(PRAISE) : "Got it!";
      feedback.className = "game-feedback is-right";
      feedback.innerHTML = `
        <p class="feedback-title">${message} <span class="points-pop">+${points}${bonus ? ` <small>(streak +${bonus})</small>` : ""}</span></p>
        <p><strong>${current.item.n}.</strong> ${current.item.e}</p>`;
      app.querySelector(".game-hint-btn").hidden = true;
      const nextButton = app.querySelector(".game-next");
      nextButton.hidden = false;
      nextButton.focus({ preventScroll: true });
      if (current.wrong === 0) burst(button);
    }

    function next() {
      state.index += 1;
      if (state.index < state.questions.length) renderQuestion();
      else renderResults();
      // Keep the card in view on small screens when its content is replaced.
      if (app.getBoundingClientRect().top < 70) {
        window.scrollTo({ top: window.scrollY + app.getBoundingClientRect().top - 90, behavior: reduced() ? "auto" : "smooth" });
      }
    }

    function rank(firstTry, total) {
      const ratio = firstTry / total;
      if (ratio === 1) return { title: "Flawless — PhD-ready!", emoji: "🏆" };
      if (ratio >= 0.8) return { title: "Physics whiz", emoji: "🚀" };
      if (ratio >= 0.6) return { title: "Solid foundations", emoji: "🔭" };
      if (ratio >= 0.4) return { title: "Getting there", emoji: "📐" };
      return { title: "Time to hit the textbook", emoji: "📚" };
    }

    function renderResults() {
      const total = state.questions.length;
      const firstTry = state.results.filter((result) => result.wrong === 0).length;
      const { title, emoji } = rank(firstTry, total);
      const best = loadBest();
      const previous = best[state.topic] || 0;
      const isRecord = state.score > previous;
      if (isRecord) {
        best[state.topic] = state.score;
        saveBest(best);
      }
      app.innerHTML = `
        <div class="game-card game-results">
          <canvas class="game-confetti" aria-hidden="true"></canvas>
          <div class="results-head">
            <span class="results-emoji" aria-hidden="true">${emoji}</span>
            <p class="tag">${state.topic}</p>
            <h2>${title}</h2>
            ${isRecord ? `<p class="record-badge">New personal best!</p>` : `<p class="game-best">Personal best: <strong>${previous}</strong> pts</p>`}
          </div>
          <dl class="results-stats">
            <div><dt>${state.score}</dt><dd>points</dd></div>
            <div><dt>${firstTry}/${total}</dt><dd>first try</dd></div>
            <div><dt>${state.bestStreak}</dt><dd>best streak</dd></div>
          </dl>
          <h3>Review</h3>
          <ol class="results-review">
            ${state.results
              .map(
                (result) => `
              <li class="${result.class}">
                <span class="review-mark" aria-label="${result.wrong === 0 ? "First try" : `${result.wrong + 1} tries`}">${result.wrong === 0 ? "✓" : result.wrong + 1}</span>
                <span class="formula">${result.item.q.replace("{}", `<span class="review-answer">${result.item.a}</span>`)}</span>
                <span class="review-name">${result.item.n}${result.hint ? " · hint used" : ""}</span>
                <span class="review-points">+${result.points}</span>
              </li>`
              )
              .join("")}
          </ol>
          <div class="game-controls">
            <button type="button" class="button button-primary game-again">Play again <span aria-hidden="true">↻</span></button>
            <button type="button" class="button button-secondary game-topics">Change topic</button>
          </div>
        </div>`;
      app.querySelector(".game-again").addEventListener("click", startRound);
      app.querySelector(".game-topics").addEventListener("click", renderStart);
      app.querySelector(".game-again").focus({ preventScroll: true });
      if (firstTry / total >= 0.6) burst(app.querySelector(".results-emoji"), 90);
    }

    // Lightweight confetti burst from an element.
    function burst(origin, count = 40) {
      if (reduced()) return;
      const card = app.querySelector(".game-card");
      const canvas = app.querySelector(".game-confetti");
      if (!card || !canvas || !origin) return;
      const rect = card.getBoundingClientRect();
      const from = origin.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * ratio;
      canvas.height = rect.height * ratio;
      const ctx = canvas.getContext("2d");
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const styles = getComputedStyle(document.documentElement);
      const colors = [styles.getPropertyValue("--blue"), styles.getPropertyValue("--success"), "#f59e0b", "#ec4899", "#38bdf8"].map((c) => c.trim());
      const x0 = from.left - rect.left + from.width / 2;
      const y0 = from.top - rect.top + from.height / 2;
      const pieces = Array.from({ length: count }, () => {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.2;
        const speed = 4 + Math.random() * 6;
        return {
          x: x0,
          y: y0,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 4 + Math.random() * 4,
          spin: Math.random() * 6,
          color: pick(colors),
          life: 1,
        };
      });
      const start = performance.now();
      function frame(now) {
        const elapsed = Math.max(0, now - start);
        ctx.clearRect(0, 0, rect.width, rect.height);
        for (const piece of pieces) {
          piece.vy += 0.25;
          piece.vx *= 0.985;
          piece.x += piece.vx;
          piece.y += piece.vy;
          piece.spin += 0.2;
          ctx.globalAlpha = Math.max(0, 1 - elapsed / 1400);
          ctx.fillStyle = piece.color;
          ctx.save();
          ctx.translate(piece.x, piece.y);
          ctx.rotate(piece.spin);
          ctx.fillRect(-piece.size / 2, -piece.size / 4, piece.size, piece.size / 2);
          ctx.restore();
        }
        if (elapsed < 1400) requestAnimationFrame(frame);
        else ctx.clearRect(0, 0, rect.width, rect.height);
      }
      requestAnimationFrame(frame);
    }

    document.addEventListener("keydown", (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (!app.querySelector(".game-play")) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (/^[1-4]$/.test(event.key)) {
        const button = app.querySelectorAll(".game-option")[Number(event.key) - 1];
        if (button) choose(button);
      } else if (event.key.toLowerCase() === "h") {
        showHint();
      } else if (event.key === "Enter" && current?.done && document.activeElement?.classList.contains("game-option")) {
        event.preventDefault();
        next();
      }
    });

    renderStart();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
