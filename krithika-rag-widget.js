/**
 * krithika-rag-widget.js
 * Drop-in "Ask about Krithika" recruiter-facing chat widget.
 * Requires (load in this order, before this file):
 *   1. krithika-rag-core.js
 *   2. krithika-rag-data.js
 *   3. krithika-rag-widget.css
 * No API key, no network calls, no external dependencies — everything
 * runs client-side in the browser.
 */
(function () {
  var SUGGESTIONS = [
    "Is she a good fit for a GenAI engineer role?",
    "What's her AI security experience?",
    "What has she published?",
    "What projects has she built?",
    "How can I contact her?"
  ];

  var FALLBACK =
    "I don't have a confident answer for that from Krithika's resume/profile info. " +
    "Try asking about her experience, skills, projects, publications, education, or how to contact her — " +
    "or reach her directly at dharanik@usc.edu.";

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      if (k === "class") node.className = attrs[k];
      else if (k === "text") node.textContent = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { node.appendChild(c); });
    return node;
  }

  function buildAnswerText(result) {
    if (!result.hasAnswer) return FALLBACK;
    return result.matches.map(function (m) { return m.chunk.text; }).join("\n\n");
  }

  function init() {
    if (!window.KrithikaRAGCore || !window.KRITHIKA_RAG_DATA) {
      console.error("[krithika-rag-widget] Missing krithika-rag-core.js or krithika-rag-data.js — widget not started.");
      return;
    }
    var Core = window.KrithikaRAGCore;
    var DATA = window.KRITHIKA_RAG_DATA;

    // Launcher button
    var launcher = el("button", { id: "kr-widget-launcher", type: "button" }, [
      el("span", { class: "kr-dot" }),
      el("span", { text: "Ask about Krithika" })
    ]);

    // Panel
    var closeBtn = el("button", { id: "kr-widget-close", type: "button", "aria-label": "Close" }, []);
    closeBtn.innerHTML = "&times;";
    var header = el("div", { id: "kr-widget-header" }, [
      el("div", {}, [
        el("div", { class: "kr-title", text: "Ask about Krithika" }),
        el("div", { class: "kr-subtitle", text: "Resume-grounded answers, for recruiters" })
      ]),
      closeBtn
    ]);

    var messages = el("div", { id: "kr-widget-messages" }, []);
    var suggestions = el("div", { class: "kr-suggestions" }, []);
    SUGGESTIONS.forEach(function (s) {
      var chip = el("button", { class: "kr-chip", type: "button", text: s });
      chip.addEventListener("click", function () { handleQuery(s); });
      suggestions.appendChild(chip);
    });

    var input = el("input", {
      id: "kr-widget-input",
      type: "text",
      placeholder: "e.g. Is she a good fit for an ML role?",
      autocomplete: "off"
    });
    var sendBtn = el("button", { id: "kr-widget-send", type: "button", text: "Ask" });
    var inputRow = el("div", { id: "kr-widget-inputrow" }, [input, sendBtn]);

    var panel = el("div", { id: "kr-widget-panel" }, [header, messages, suggestions, inputRow]);

    document.body.appendChild(launcher);
    document.body.appendChild(panel);

    function addMessage(text, sender) {
      var bubble = el("div", { class: "kr-msg " + (sender === "user" ? "kr-msg-user" : "kr-msg-bot") });
      bubble.textContent = text;
      messages.appendChild(bubble);
      messages.scrollTop = messages.scrollHeight;
      return bubble;
    }

    function greet() {
      addMessage(
        "Hi! I'm a small assistant trained on Krithika's resume and public profile info. " +
        "Ask me about her experience, skills, projects, publications, or fit for a role.",
        "bot"
      );
    }

    var greeted = false;
    function openPanel() {
      panel.classList.add("kr-open");
      launcher.classList.add("kr-active");
      if (!greeted) { greet(); greeted = true; }
      input.focus();
    }
    function closePanel() {
      panel.classList.remove("kr-open");
      launcher.classList.remove("kr-active");
    }

    launcher.addEventListener("click", function () {
      if (panel.classList.contains("kr-open")) closePanel(); else openPanel();
    });
    closeBtn.addEventListener("click", closePanel);

    function handleQuery(q) {
      q = (q || "").trim();
      if (!q) return;
      addMessage(q, "user");
      input.value = "";
      var result = Core.answer(q, DATA, { topK: 3, minScore: 0.35 });
      var text = buildAnswerText(result);
      var bubble = addMessage(text, "bot");
      if (result.hasAnswer) {
        var srcNames = result.matches.map(function (m) { return m.chunk.title; }).join(" · ");
        var src = el("div", { class: "kr-msg-source", text: "Based on: " + srcNames });
        bubble.appendChild(src);
      }
    }

    sendBtn.addEventListener("click", function () { handleQuery(input.value); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") handleQuery(input.value);
    });
  }

  ready(init);
})();
