
/* ==========================================
   CIRCULEARN — INTERACTIVE UPGRADE
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

  // THEME
  const themes = ["dark", "light"];

  function applyTheme(theme) {
    if (theme === "dark") {
      document.body.removeAttribute("data-theme");
    } else {
      document.body.setAttribute("data-theme", theme);
    }
    localStorage.setItem("circulearn-theme", theme);
  }

  applyTheme(localStorage.getItem("circulearn-theme") || "dark");

  $("#theme-toggle")?.addEventListener("click", () => {
    const current = document.body.getAttribute("data-theme")
      || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  });

  // MOBILE MENU
  $("#menu-toggle")?.addEventListener("click", () => {
    $("#sidebar")?.classList.toggle("open");
  });

  $$(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      $("#sidebar")?.classList.remove("open");
      $$(".nav-link").forEach(item =>
        item.classList.remove("active")
      );
      link.classList.add("active");
    });
  });

  // VISUAL LEARNING TUTOR
  const tutorAnswers = {
    voltage: {
      title: "Voltage (V)",
      explanation:
        "Voltage is the electrical potential difference between two points. Think of it like water pressure pushing water through a pipe.",
      formula: "V = I × R",
      visual: "🔋 → ⚡ → 💡"
    },
    current: {
      title: "Current (I)",
      explanation:
        "Current is the rate at which electric charge flows through a circuit. It is measured in amperes (A).",
      formula: "I = Q / t",
      visual: "🔋 ━━━━━ 💡"
    },
    resistor: {
      title: "Resistor",
      explanation:
        "A resistor limits current. It helps protect sensitive components such as LEDs.",
      formula: "V = I × R",
      visual: "🔋 ━ [Ω] ━ 💡"
    },
    resistance: {
      title: "Resistance",
      explanation:
        "Resistance opposes the flow of electric current. Its unit is the ohm (Ω).",
      formula: "R = V / I",
      visual: "⚡ → [Ω] → ⚡"
    },
    ohm: {
      title: "Ohm's Law",
      explanation:
        "Ohm's Law explains the relationship between voltage, current and resistance. If resistance stays constant, increasing voltage increases current.",
      formula: "V = I × R",
      visual: "🔋 ━ [Ω] ━ 💡"
    },
    led: {
      title: "LED",
      explanation:
        "An LED is a light-emitting diode. It allows current mainly in one direction and produces light when correctly connected.",
      formula: "Use a suitable current-limiting resistor.",
      visual: "🔋 ━ [Ω] ━ 💡"
    },
    diode: {
      title: "Diode",
      explanation:
        "A diode allows current to flow mainly in one direction. It is useful for controlling current direction.",
      formula: "Forward bias / Reverse bias",
      visual: "➡️ ━ ▷| ━"
    },
    capacitor: {
      title: "Capacitor",
      explanation:
        "A capacitor stores energy in an electric field. It charges and discharges and is used in filtering and timing circuits.",
      formula: "Q = C × V",
      visual: "🔋 ━ | | ━"
    },
    transistor: {
      title: "Transistor",
      explanation:
        "A transistor can act as an electronic switch or amplifier. It is a key building block of digital electronics.",
      formula: "Switching / Amplification",
      visual: "⚡ → Transistor → Output"
    },
    faraday: {
      title: "Faraday's Law",
      explanation:
        "A changing magnetic flux through a coil induces an electromotive force. This principle is used in generators.",
      formula: "ε = -N × (dΦ / dt)",
      visual: "🧲 ↔️ 🌀 → ⚡"
    },
    embedded: {
      title: "Embedded Systems",
      explanation:
        "An embedded system is a computer designed for a specific task inside a larger device, such as a washing machine or smart sensor.",
      formula: "Input → Controller → Output",
      visual: "🌡️ → 🖥️ → ⚙️"
    },
    iot: {
      title: "Internet of Things",
      explanation:
        "IoT connects physical devices such as sensors and controllers so they can exchange information over a network.",
      formula: "Sensor → Network → Application",
      visual: "📡 → ☁️ → 📱"
    }
  };

  function showTutorAnswer(question) {
    const text = question.toLowerCase();
    const key = Object.keys(tutorAnswers).find(word =>
      text.includes(word)
    );

    const answer = key
      ? tutorAnswers[key]
      : {
          title: "Let's explore electronics!",
          explanation:
            "Try asking about voltage, current, resistance, Ohm's Law, LEDs, diodes, capacitors, transistors, Faraday's Law or IoT.",
          formula: "Learn → Visualise → Practise",
          visual: "⚡ 🔋 💡"
        };

    const response = $("#tutor-response");
    if (!response) return;

    response.innerHTML = "";

    const card = document.createElement("div");
    card.style.cssText =
      "padding:18px;margin-top:14px;border-radius:14px;" +
      "background:rgba(139,92,246,.12);border:1px solid " +
      "rgba(139,92,246,.3);";

    const heading = document.createElement("h3");
    heading.textContent = answer.title;

    const explanation = document.createElement("p");
    explanation.textContent = answer.explanation;

    const visual = document.createElement("div");
    visual.textContent = answer.visual;
    visual.style.cssText =
      "font-size:25px;text-align:center;padding:18px;";

    const formula = document.createElement("strong");
    formula.textContent = answer.formula;

    card.append(heading, explanation, visual, formula);
    response.appendChild(card);
  }

  $("#tutor-form")?.addEventListener("submit", event => {
    event.preventDefault();
    const input = $("#tutor-input");
    const question = input?.value.trim();

    if (!question) return;
    showTutorAnswer(question);
    input.value = "";
  });

  $$(".suggestion-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      const input = $("#tutor-input");
      if (input) {
        input.value = chip.textContent.trim();
        input.focus();
      }
    });
  });

  // COMPONENT EXPLORER
  $$(".component-card").forEach(card => {
    card.style.cursor = "pointer";

    card.addEventListener("click", () => {
      const name = $("h3", card)?.textContent || "Component";
      const description = $("p", card)?.textContent || "";
      showTutorAnswer("Explain " + name);
      $("#tutor")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // VIRTUAL CIRCUIT BUILDER
  const workspace = $(".breadboard");
  const status = $("#simulation-status");

  const parts = [];
  let selectedPart = null;

  const componentLibrary = [
    { name: "Battery", symbol: "🔋", value: 9 },
    { name: "Resistor", symbol: "〰️", value: 220 },
    { name: "LED", symbol: "💡", value: 2 },
    { name: "Capacitor", symbol: "║", value: 100 },
    { name: "Switch", symbol: "🔘", value: 0 },
    { name: "Motor", symbol: "⚙️", value: 5 },
    { name: "Sensor", symbol: "📡", value: 0 },
    { name: "Arduino", symbol: "▦", value: 5 }
  ];

  if (workspace) {
    workspace.innerHTML = "";
    workspace.style.cssText =
      "min-height:260px;padding:20px;position:relative;" +
      "display:flex;flex-wrap:wrap;align-content:flex-start;" +
      "gap:12px;background-color:#15223b;" +
      "background-image:radial-gradient(#52617c 1px,transparent 1px);" +
      "background-size:18px 18px;border-radius:14px;";

    const builder = document.createElement("div");
    builder.style.cssText =
      "width:100%;display:flex;flex-direction:column;gap:12px;";

    const heading = document.createElement("strong");
    heading.textContent = "My custom circuit workspace";

    const instructions = document.createElement("p");
    instructions.textContent =
      "Add components below. Select two components to mark a connection. This is a learning prototype, not a full circuit simulator.";

    const library = document.createElement("div");
    library.style.cssText =
      "display:flex;flex-wrap:wrap;gap:8px;";

    componentLibrary.forEach(component => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent =
        component.symbol + " " + component.name;
      button.style.cssText =
        "padding:9px 12px;border:1px solid #64748b;" +
        "border-radius:9px;background:#243552;color:white;";

      button.addEventListener("click", () => {
        addPart(component);
      });

      library.appendChild(button);
    });

    const partsArea = document.createElement("div");
    partsArea.id = "circuit-parts";
    partsArea.style.cssText =
      "display:flex;flex-wrap:wrap;gap:10px;min-height:65px;" +
      "padding:12px;border:1px dashed #64748b;border-radius:10px;";

    const controls = document.createElement("div");
    controls.style.cssText =
      "display:flex;flex-wrap:wrap;gap:8px;";

    const run = document.createElement("button");
    run.textContent = "▶ Run calculation";
    run.type = "button";
    run.className = "primary-button small-button";
    run.addEventListener("click", runCircuit);

    const reset = document.createElement("button");
    reset.textContent = "↺ Clear workspace";
    reset.type = "button";
    reset.className = "secondary-button small-button";
    reset.addEventListener("click", () => {
      parts.length = 0;
      selectedPart = null;
      renderParts();
      if (status) status.textContent = "Workspace cleared.";
    });

    controls.append(run, reset);
    builder.append(heading, instructions, library, partsArea, controls);
    workspace.appendChild(builder);
  }

  function addPart(component) {
    const part = {
      ...component,
      id: Date.now() + Math.random(),
      connected: false
    };

    parts.push(part);
    renderParts();

    if (status) {
      status.textContent = component.name + " added to your workspace.";
    }
  }

  function renderParts() {
    const area = $("#circuit-parts");
    if (!area) return;

    area.innerHTML = "";

    if (parts.length === 0) {
      const empty = document.createElement("p");
      empty.textContent = "Your workspace is empty. Add a component to begin.";
      area.appendChild(empty);
      return;
    }

    parts.forEach(part => {
      const card = document.createElement("button");
      card.type = "button";
      card.textContent = part.symbol + " " + part.name +
        (part.connected ? " ✓" : "");

      card.style.cssText =
        "padding:12px;border-radius:10px;background:#263b5b;" +
        "color:white;border:2px solid " +
        (selectedPart === part.id ? "#a78bfa" : "#526784");

      card.addEventListener("click", () => {
        if (selectedPart === null) {
          selectedPart = part.id;
          if (status) {
            status.textContent =
              "Selected " + part.name +
              ". Select another component to mark a connection.";
          }
        } else if (selectedPart === part.id) {
          selectedPart = null;
        } else {
          const first = parts.find(p => p.id === selectedPart);
          if (first) {
            first.connected = true;
            part.connected = true;
          }
          selectedPart = null;
          if (status) {
            status.textContent =
              "Connection marked between components. " +
              "This visual link does not validate electrical wiring.";
          }
        }
        renderParts();
      });

      area.appendChild(card);
    });
  }

  function runCircuit() {
    const battery = parts.find(p => p.name === "Battery");
    const resistor = parts.find(p => p.name === "Resistor");
    const led = parts.find(p => p.name === "LED");

    if (!battery || !resistor || !led) {
      if (status) {
        status.textContent =
          "For this example calculation, add a Battery, Resistor and LED.";
      }
      return;
    }

    if (resistor.value <= 0) {
      if (status) status.textContent = "Enter a valid resistor value.";
      return;
    }

    const voltageAcrossResistor = Math.max(
      0,
      battery.value - led.value
    );

    const current =
      voltageAcrossResistor / resistor.value * 1000;

    if (status) {
      status.textContent =
        "Illustrative series-circuit estimate: " +
        current.toFixed(2) +
        " mA. This calculation assumes a simple series circuit; " +
        "it does not check the actual connections or component ratings.";
    }
  }

  renderParts();

  // CIRCUIT QUEST QUIZ
  const quest = $("#circuit-quest");

  const questions = [
    {
      q: "What is the unit of electrical resistance?",
      choices: ["Volt", "Ohm", "Ampere", "Watt"],
      answer: 1,
      explanation: "Resistance is measured in ohms (Ω)."
    },
    {
      q: "Which component emits light?",
      choices: ["Resistor", "Capacitor", "LED", "Diode"],
      answer: 2,
      explanation: "An LED produces light when correctly forward biased."
    },
    {
      q: "What does a capacitor store?",
      choices: [
        "Magnetic poles",
        "Energy in an electric field",
        "Mechanical force",
        "Sound"
      ],
      answer: 1,
      explanation: "A capacitor stores energy in an electric field."
    },
    {
      q: "What is the formula for Ohm's Law?",
      choices: ["V = I × R", "P = m × g", "F = m × a", "E = mc²"],
      answer: 0,
      explanation: "Voltage equals current multiplied by resistance."
    },
    {
      q: "Which component can act as an electronic switch?",
      choices: ["Transistor", "Resistor", "Wire", "Fuse only"],
      answer: 0,
      explanation: "A transistor can be used as an electronic switch."
    }
  ];

  if (quest) {
    const quiz = document.createElement("div");
    quiz.style.cssText =
      "padding:22px;margin-top:20px;border-radius:16px;" +
      "background:rgba(139,92,246,.1);border:1px solid rgba(139,92,246,.3);";

    quiz.innerHTML = `
      <h3>⚡ Test your electronics knowledge</h3>
      <p id="quiz-progress">Question 1 of ${questions.length}</p>
      <h3 id="quiz-question"></h3>
      <div id="quiz-options" style="display:grid;gap:10px;"></div>
      <p id="quiz-feedback" aria-live="polite"></p>
      <button id="quiz-next" class="primary-button small-button"
        type="button" disabled>Next question →</button>
      <p id="quiz-score"></p>
    `;

    quest.appendChild(quiz);

    let questionIndex = 0;
    let score = 0;
    let answered = false;

    function renderQuestion() {
      answered = false;
      const question = questions[questionIndex];

      $("#quiz-progress", quiz).textContent =
        `Question ${questionIndex + 1} of ${questions.length}`;

      $("#quiz-question", quiz).textContent = question.q;
      $("#quiz-feedback", quiz).textContent = "";
      $("#quiz-next", quiz).disabled = true;
      $("#quiz-next", quiz).textContent =
        questionIndex === questions.length - 1
          ? "See results"
          : "Next question →";

      const options = $("#quiz-options", quiz);
      options.innerHTML = "";

      question.choices.forEach((choice, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = choice;
        button.style.cssText =
          "padding:12px;text-align:left;border-radius:10px;" +
          "border:1px solid #64748b;background:#243552;color:white;";

        button.addEventListener("click", () => {
          if (answered) return;
          answered = true;

          const correct = index === question.answer;
          if (correct) score++;

          $("#quiz-feedback", quiz).textContent =
            (correct ? "Correct! ✓ " : "Not quite. ") +
            question.explanation;

          button.style.borderColor =
            correct ? "#22c55e" : "#ef4444";

          $("#quiz-next", quiz).disabled = false;
        });

        options.appendChild(button);
      });
    }

    $("#quiz-next", quiz).addEventListener("click", () => {
      if (!answered) return;

      questionIndex++;

      if (questionIndex < questions.length) {
        renderQuestion();
      } else {
        const xp = score * 10;
        const previousXP =
          Number(localStorage.getItem("circulearn-xp") || 0);

        localStorage.setItem("circulearn-xp", previousXP + xp);

        quiz.innerHTML = `
          <h3>🏆 Quest completed!</h3>
          <h2>${score} / ${questions.length} correct</h2>
          <p>You earned ${xp} XP in this quiz.</p>
          <button id="quiz-restart" class="primary-button"
            type="button">Play again</button>
        `;

        $("#quiz-restart", quiz).addEventListener("click", () => {
          questionIndex = 0;
          score = 0;
          renderQuestion();
        });
      }
    });

    renderQuestion();
  }

  // EXPERIMENT SHORTCUTS
  $$(".experiment-item").forEach(button => {
    button.addEventListener("click", () => {
      const name = $("strong", button)?.textContent || "";
      if (status) {
        status.textContent =
          "Selected learning activity: " + name +
          ". Add the relevant components in your workspace to explore.";
      }
      $("#virtual-lab")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // SMOOTH NAVIGATION
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = $(link.getAttribute("href"));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  console.log("CircuLearn interactive prototype loaded.");
});

        
