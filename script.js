/* =========================================
   CircuLearn — JavaScript
   Interactive front-end demo
========================================= */

document.addEventListener("DOMContentLoaded", function () {

  // ---------------------------------------
  // 1. THEME SWITCHING
  // ---------------------------------------

  const themeToggle = document.getElementById("theme-toggle");
  const themeButtons = document.querySelectorAll(".theme-option");

  function applyTheme(theme) {
    if (theme === "dark") {
      document.body.removeAttribute("data-theme");
    } else {
      document.body.setAttribute("data-theme", theme);
    }

    localStorage.setItem("circulearn-theme", theme);
  }

  const savedTheme = localStorage.getItem("circulearn-theme");

  if (savedTheme) {
    applyTheme(savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const currentTheme =
        document.body.getAttribute("data-theme") || "dark";

      const newTheme = currentTheme === "dark" ? "light" : "dark";

      applyTheme(newTheme);
    });
  }

  themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const selectedTheme = button.dataset.theme;
      applyTheme(selectedTheme);

      themeButtons.forEach(function (btn) {
        btn.style.borderColor = "";
      });

      button.style.borderColor = "#8b5cf6";
    });
  });


  // ---------------------------------------
  // 2. MOBILE SIDEBAR MENU
  // ---------------------------------------

  const menuToggle = document.getElementById("menu-toggle");
  const sidebar = document.getElementById("sidebar");
  const navigationLinks = document.querySelectorAll(".nav-link");

  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", function () {
      sidebar.classList.toggle("open");
    });
  }

  navigationLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      sidebar.classList.remove("open");

      navigationLinks.forEach(function (nav) {
        nav.classList.remove("active");
      });

      link.classList.add("active");
    });
  });


  // ---------------------------------------
  // 3. AI TUTOR DEMO
  // ---------------------------------------

  const tutorForm = document.getElementById("tutor-form");
  const tutorInput = document.getElementById("tutor-input");
  const tutorResponse = document.getElementById("tutor-response");

  const tutorAnswers = {
    voltage:
      "Voltage is the electrical pressure that pushes charge through a circuit. Imagine water pressure in a pipe. Voltage is measured in volts (V).",

    current:
      "Current is the flow of electric charge through a circuit. Think of it like the amount of water flowing through a pipe. Current is measured in amperes (A).",

    resistor:
      "A resistor limits the flow of current in a circuit. It helps protect components such as LEDs. Resistance is measured in ohms (Ω).",

    diode:
      "A diode is a semiconductor component that mainly allows current to flow in one direction. It is useful for controlling current direction.",

    capacitor:
      "A capacitor stores electrical energy temporarily. It can charge and discharge. Capacitors are used in filtering, timing, and smoothing circuits.",

    led:
      "An LED (Light Emitting Diode) produces light when current flows through it in the correct direction. A suitable current-limiting resistor is commonly needed.",

    transistor:
      "A transistor can work as an electronic switch or amplifier. It is one of the important building blocks of modern electronic circuits.",

    resistance:
      "Resistance opposes the flow of current. It is measured in ohms (Ω). Ohm's Law is V = I × R.",

    ohm:
      "Ohm's Law describes the relationship between voltage, current, and resistance: V = I × R. Voltage equals current multiplied by resistance.",

    embedded:
      "Embedded systems are computers designed to perform specific tasks inside devices. Examples include washing machines, smart sensors, and microcontroller-based systems.",

    iot:
      "IoT stands for Internet of Things. It connects physical devices such as sensors and controllers to networks so they can exchange data.",

    circuit:
      "An electrical circuit is a path through which current can flow. A basic circuit usually includes a source, conducting path, and a load."
  };

  function getTutorAnswer(question) {
    const text = question.toLowerCase();

    for (const keyword in tutorAnswers) {
      if (text.includes(keyword)) {
        return tutorAnswers[keyword];
      }
    }

    return "I'm currently a front-end tutor demo. Try asking about voltage, current, resistance, Ohm's Law, resistors, LEDs, diodes, capacitors, transistors, circuits, IoT, or embedded systems. Real AI responses require connecting an AI service.";
  }

  if (tutorForm && tutorInput && tutorResponse) {
    tutorForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const question = tutorInput.value.trim();

      if (question === "") {
        tutorResponse.textContent =
          "Please enter a hardware question first.";
        return;
      }

      tutorResponse.innerHTML = "";

      const questionElement = document.createElement("p");
      questionElement.textContent = "You: " + question;
      questionElement.style.marginBottom = "12px";
      questionElement.style.color = "#a78bfa";

      const answerElement = document.createElement("p");
      answerElement.textContent =
        "Tutor Demo: " + getTutorAnswer(question);

      tutorResponse.appendChild(questionElement);
      tutorResponse.appendChild(answerElement);

      tutorInput.value = "";
    });
  }


  // ---------------------------------------
  // 4. TUTOR SUGGESTION CHIPS
  // ---------------------------------------

  const suggestionChips =
    document.querySelectorAll(".suggestion-chip");

  suggestionChips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      tutorInput.value = chip.textContent.trim();

      tutorInput.focus();
    });
  });


  // ---------------------------------------
  // 5. VIRTUAL LAB DEMO
  // ---------------------------------------

  const runSimulation =
    document.getElementById("run-simulation");

  const simulationStatus =
    document.getElementById("simulation-status");

  const ledDome = document.querySelector(".led-dome");

  let simulationRunning = false;

  if (runSimulation && simulationStatus && ledDome) {

    runSimulation.addEventListener("click", function () {

      simulationRunning = !simulationRunning;

      if (simulationRunning) {

        ledDome.style.background = "#ff4d4d";

        ledDome.style.boxShadow =
          "0 0 35px rgba(255, 50, 50, 0.9)";

        runSimulation.textContent = "■ Stop demo";

        simulationStatus.textContent =
          "Demo running: the LED visual is glowing. This is an illustrative animation, not a real electrical simulation.";

      } else {

        ledDome.style.background = "#ef4444";

        ledDome.style.boxShadow =
          "0 0 20px rgba(239, 68, 68, 0.7)";

        runSimulation.textContent = "▶ Run demo";

        simulationStatus.textContent =
          "Demo stopped. Ready to explore again.";
      }
    });
  }


  // ---------------------------------------
  // 6. QUICK START EXPERIMENTS
  // ---------------------------------------

  const experimentButtons =
    document.querySelectorAll(".experiment-item");

  experimentButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const experimentName =
        button.querySelector("strong").textContent;

      if (simulationStatus) {
        simulationStatus.textContent =
          "Selected experiment: " + experimentName +
          ". Explore the component concepts in this visual lab preview.";
      }

      experimentButtons.forEach(function (item) {
        item.style.borderColor = "";
      });

      button.style.borderColor = "#8b5cf6";

      document.getElementById("virtual-lab").scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });


  // ---------------------------------------
  // 7. LEARNING CARD INTERACTIONS
  // ---------------------------------------

  const learningCards =
    document.querySelectorAll(".learning-card");

  learningCards.forEach(function (card) {

    card.addEventListener("mouseenter", function () {
      card.style.borderColor =
        "rgba(139, 92, 246, 0.5)";
    });

    card.addEventListener("mouseleave", function () {
      card.style.borderColor = "";
    });
  });


  // ---------------------------------------
  // 8. COMPONENT EXPLORER INTERACTIONS
  // ---------------------------------------

  const componentCards =
    document.querySelectorAll(".component-card");

  componentCards.forEach(function (card) {

    card.addEventListener("click", function () {

      const componentName =
        card.querySelector("h3").textContent;

      const componentDescription =
        card.querySelector("p").textContent;

      alert(
        componentName +
        "\n\n" +
        componentDescription +
        "\n\nExplore this component and learn how it works in electronic circuits."
      );
    });
  });


  // ---------------------------------------
  // 9. SMOOTH SCROLL FOR INTERNAL LINKS
  // ---------------------------------------

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

      const targetId = link.getAttribute("href");

      if (targetId && targetId.length > 1) {

        const targetElement =
          document.querySelector(targetId);

        if (targetElement) {
          event.preventDefault();

          targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }
      }
    });
  });


  // ---------------------------------------
  // 10. WELCOME MESSAGE
  // ---------------------------------------

  console.log(
    "CircuLearn initialized successfully. Learn Hardware. Build Beyond Limits."
  );

});
