if (!document.getElementById("practice").hidden) startPractice();
function startPractice() {
  // Every branch runs locally and uses a fictional profile.
  const examples = [
    {
      id: "loan",
      name: "personal loan",
      provider: "lender",
      start: "I’d like to apply for a personal loan.",
      ask: "Hi Ananya! How much would you like to borrow?",
      field: "Loan amount",
      choices: ["₹1 lakh", "₹3 lakh", "₹5 lakh"],
      detail: "Monthly take-home pay",
      next: "What’s your monthly take-home pay?",
      options: ["₹45,000", "₹68,000", "₹90,000"],
      why: "Before or after tax?",
      explain:
        "After tax. Choose the amount credited to your bank each month, after deductions.",
      note: "The lender will check eligibility and confirm the terms.",
    },
    {
      id: "card",
      name: "credit card",
      provider: "card issuer",
      start: "Can you help me pick a credit card?",
      ask: "Of course, Ananya. Which benefit matters most to you?",
      field: "Card preference",
      choices: ["Travel miles", "Cashback", "Dining rewards"],
      detail: "Typical monthly spend",
      next: "Approximately how much do you spend on your card each month?",
      options: ["₹10,000", "₹25,000", "₹50,000"],
      why: "Why does spend matter?",
      explain:
        "Some benefits depend on how much you spend. A typical month is enough for this example.",
      note: "The issuer will confirm fees, rewards and eligibility.",
    },
    {
      id: "insurance",
      name: "health insurance",
      provider: "insurer",
      start: "I’m looking for health cover.",
      ask: "Hi Ananya! Who would you like the policy to cover?",
      field: "People covered",
      choices: ["Just me", "Me and my partner", "My family"],
      detail: "Requested cover",
      next: "How much cover would you like to request?",
      options: ["₹5 lakh", "₹10 lakh", "₹20 lakh"],
      why: "What does cover mean?",
      explain:
        "It’s the amount you’re requesting for eligible claims during a policy year. The policy terms and limits apply.",
      note: "The insurer will confirm premiums, exclusions and policy terms.",
    },
  ];
  const nodeIcons = [
    "messages-square",
    "list-checks",
    "file-check-2",
    "shield-check",
    "send",
  ];
  const icon = (name) =>
    `<svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#${name}"/></svg>`;
  const check =
    '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" pathLength="1"/><path d="m7.5 12 3 3 6-6" pathLength="1"/></svg>';
  const log = $("#log"),
    replies = $("#responses"),
    inspector = $("#inspector");
  const params = new URLSearchParams(location.search);
  let index = Math.max(
    0,
    examples.findIndex((s) => s.id === params.get("journey")),
  );
  let view = ["journey", "analytics", "configure"].indexOf(params.get("view"));
  if (view < 0) view = 0;
  let scenario, stage, first, second, paused, help, whatsapp, config, reached;
  const funnel = [
    "Started",
    "Preference set",
    "Details added",
    "Consent requested",
    "Submitted",
  ];
  function say(text, type = "assistant") {
    const p = document.createElement("p");
    p.className = type;
    p.textContent = text;
    log.append(p);
    log.scrollTop = log.scrollHeight;
  }
  function event(name) {
    window.gtag?.("event", "demo_" + name, { journey: scenario.id });
  }
  // Keep each underline attached to its button when the type or layout changes.
  function alignIndicator(group) {
    const current = group.querySelector('[aria-pressed="true"]');
    const left = current.offsetLeft;
    const right = group.clientWidth - left - current.offsetWidth;
    group.classList.toggle(
      "backwards",
      left < parseFloat(group.style.getPropertyValue("--start")),
    );
    group.style.setProperty("--start", left + "px");
    group.style.setProperty("--end", right + "px");
  }

  for (const group of document.querySelectorAll(".cases, .views")) {
    new ResizeObserver(() => alignIndicator(group)).observe(group);
  }

  // Render only the new value as text. The outgoing digits are decorative.
  function rollCount(element, value) {
    const before = element.textContent;
    const after = String(value);
    if (before === after) return;
    element.setAttribute("aria-label", after);
    element.replaceChildren(
      ...Array.from(after, (digit, i) => {
        const slot = document.createElement("span");
        slot.setAttribute("aria-hidden", "true");
        slot.textContent = digit;
        if (digit !== before[i]) slot.dataset.before = before[i];
        return slot;
      }),
    );
  }

  function renderStudio() {
    document
      .querySelectorAll("[data-view]")
      .forEach((b) => b.setAttribute("aria-pressed", +b.dataset.view === view));
    alignIndicator($(".views"));
    if (view === 0) {
      const previous = inspector.querySelectorAll(".node.done").length;
      const completed = stage === 4 ? 5 : stage;
      const draw = inspector.querySelector(".nodes") && completed > previous;
      const labels = [
        ["Understand intent", scenario.name],
        ["Collect details", first || scenario.field],
        ["Review application", second || "Confirm answers"],
        ["Request consent", paused ? "Paused" : "Customer control"],
        ["Submit application", "Simulated handoff"],
      ];
      inspector.innerHTML =
        '<ol class="nodes">' +
        labels
          .map(
            ([name, hint], i) =>
              `<li class="node ${i < completed ? "done" + (draw && i >= previous ? " draw" : "") : stage === i ? "active" : ""}" ${stage === i ? 'aria-current="step"' : ""}>
      <span>${icon(nodeIcons[i])}</span><div>${name}<small>${hint}</small></div>
      ${i < completed ? check : ""}</li>`,
          )
          .join("") +
        "</ol>";
    } else if (view === 1) {
      const baseline = [119, 94, 73, 61, 52];
      const counts = baseline.map((n, i) => n + Number(i <= reached));
      if (!inspector.querySelector(".metric")) {
        inspector.innerHTML = `<div class="report"><h3>Application funnel</h3><p>Sample data including your session</p>
        ${funnel.map((name) => `<div class="metric"><span>${name}</span><strong></strong><div><b></b></div></div>`).join("")}
        <small></small></div>`;
      }
      inspector.querySelectorAll(".metric").forEach((row, i) => {
        const counter = row.querySelector("strong");
        if (!counter.textContent) counter.textContent = baseline[i];
        rollCount(counter, counts[i]);
        row.querySelector("b").style.width =
          (100 * counts[i]) / counts[0] + "%";
      });
      inspector.querySelector("small").textContent =
        "Your session · " + (paused ? "Paused at consent" : funnel[stage]);
    } else if (!inspector.querySelector("form")) {
      inspector.innerHTML = `<form class="report"><h3>Configure this journey</h3><p>Choose how to guide the applicant.</p>
      <label>Starting channel<select name="channel"><option>Web</option><option>WhatsApp</option></select></label>
      <label>Guidance<select name="guidance"><option>Explain on request</option><option>Explain upfront</option></select></label>
      <button class="button primary">Apply and restart</button></form>`;
      const form = inspector.querySelector("form");
      form.elements.channel.selectedIndex = Number(config.whatsapp);
      form.elements.guidance.selectedIndex = Number(config.upfront);
      form.onsubmit = (e) => {
        e.preventDefault();
        view = 0;
        restart({
          whatsapp: !!form.elements.channel.selectedIndex,
          upfront: !!form.elements.guidance.selectedIndex,
        });
        event("configured");
        replies.querySelector("button")?.focus();
      };
    }
  }
  function channel() {
    $("#switch").innerHTML =
      icon(whatsapp ? "message-circle" : "globe") +
      (whatsapp ? "WhatsApp" : "Web") +
      icon("arrow-left-right");
    $("#switch").setAttribute(
      "aria-label",
      "Switch to " + (whatsapp ? "Web" : "WhatsApp"),
    );
    $(".chat").classList.toggle("whatsapp", whatsapp);
  }
  function choose(label, action, primary = false) {
    const b = document.createElement("button");
    b.textContent = label;
    if (primary) b.className = "primary";
    b.onclick = () => {
      const keyboard = b.matches(":focus-visible");
      say(label, "user");
      action();
      if (keyboard)
        replies.querySelector("button")?.focus({ preventScroll: true });
    };
    replies.append(b);
  }
  function show(step) {
    stage = step;
    reached = Math.max(stage, reached);
    replies.replaceChildren();
    if (stage === 0) {
      say(scenario.ask);
      scenario.choices.forEach((answer) =>
        choose(answer, () => {
          first = answer;
          event("start");
          show(1);
        }),
      );
    } else if (stage === 1) {
      say(scenario.next);
      if (config.upfront && !help) {
        say(scenario.explain);
        help = true;
      }
      scenario.options.forEach((answer) =>
        choose(answer, () => {
          second = answer;
          show(2);
        }),
      );
      if (!help)
        choose(scenario.why, () => {
          help = true;
          replies.lastChild.remove();
          say(scenario.explain);
        });
    } else if (stage === 2) {
      say(
        "Review your application\n" +
          scenario.field +
          " · " +
          first +
          "\n" +
          scenario.detail +
          " · " +
          second +
          "\n" +
          scenario.note,
      );
      choose("Continue", () => show(3), true);
      choose("Edit answers", () => {
        first = second = "";
        show(0);
      });
    } else if (stage === 3) {
      if (paused) {
        say("Your application is paused. Nothing has been shared.");
        choose("Resume application", () => {
          paused = false;
          show(2);
        });
        choose("Start over", () => restart());
      } else {
        say(
          "May I send these sample details to the " +
            scenario.provider +
            " for review? This is a simulation.",
        );
        choose(
          "Agree and submit",
          () => {
            show(4);
            event("complete");
          },
          true,
        );
        choose("Don’t share", () => {
          paused = true;
          show(3);
        });
      }
    } else {
      say(
        "Demo complete. The " +
          scenario.provider +
          " would now review the application and make the decision.",
      );
      choose("View analytics", () => {
        view = 1;
        renderStudio();
        inspector.scrollIntoView({ block: "nearest" });
      });
      choose("Try again", () => restart());
    }
    renderStudio();
    log.scrollTop = log.scrollHeight;
  }
  function restart(settings = { whatsapp: false, upfront: false }) {
    scenario = examples[index];
    document
      .querySelectorAll("[data-case]")
      .forEach((b) =>
        b.setAttribute("aria-pressed", +b.dataset.case === index),
      );
    alignIndicator($(".cases"));
    config = settings;
    whatsapp = config.whatsapp;
    first = second = "";
    paused = help = false;
    reached = 0;
    log.replaceChildren();
    channel();
    say(scenario.start, "user");
    show(0);
  }
  document.querySelectorAll("[data-case]").forEach(
    (b) =>
      (b.onclick = () => {
        if (index === +b.dataset.case) return;
        index = +b.dataset.case;
        view = 0;
        restart();
      }),
  );
  document.querySelectorAll("[data-view]").forEach(
    (b) =>
      (b.onclick = () => {
        if (view === +b.dataset.view) return;
        view = +b.dataset.view;
        renderStudio();
      }),
  );
  $("#switch").onclick = () => {
    whatsapp = !whatsapp;
    channel();
    say(
      "Continued on " + (whatsapp ? "WhatsApp" : "web") + " · Demo",
      "system",
    );
  };
  $("#reset").onclick = () => {
    view = 0;
    restart();
  };
  restart();
}
