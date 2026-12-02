(function () {
  const STORAGE_TOPICS_KEY = "grammar_quiz_custom_topics_v1";
  const STORAGE_API_KEY = "grammar_quiz_gemini_key";

  const FORMAT_LABELS = {
    blank: "✏️ Fill in the Blank",
    clue: "🔍 Word Clue",
    sentence: "📝 Pick the Sentence"
  };

  let customTopics = loadCustomTopics();
  let allTopics = [...(window.CORE_GRAMMAR_TOPICS || []), ...customTopics];
  let activeTopicId = allTopics[0]?.id || "";
  let activeFormat = "all";
  let isShuffled = false;
  // Map of questionId -> selected option index
  let userAnswers = {};
  let shuffledOrder = {};

  // DOM Elements
  const topicTabsEl = document.getElementById("topic-tabs");
  const heroIconEl = document.getElementById("hero-icon");
  const heroLevelEl = document.getElementById("hero-level");
  const heroTitleEl = document.getElementById("hero-title");
  const heroDescEl = document.getElementById("hero-desc");
  const heroRuleEl = document.getElementById("hero-rule");

  const statAnsweredEl = document.getElementById("stat-answered");
  const statCorrectEl = document.getElementById("stat-correct");
  const statStarsEl = document.getElementById("stat-stars");
  const progressBarEl = document.getElementById("progress-bar");

  const questionsContainer = document.getElementById("questions-container");
  const printAnswerKeyEl = document.getElementById("print-answer-key");
  const completionBanner = document.getElementById("completion-banner");
  const completionTitle = document.getElementById("completion-title");
  const completionMsg = document.getElementById("completion-msg");
  const completionEmoji = document.getElementById("completion-emoji");

  // Modal Elements
  const topicModal = document.getElementById("topic-modal");
  const newTopicInput = document.getElementById("new-topic-input");
  const generatorStatus = document.getElementById("generator-status");
  const geminiKeyInput = document.getElementById("gemini-key-input");
  const jsonImportInput = document.getElementById("json-import-input");

  // Init
  geminiKeyInput.value = localStorage.getItem(STORAGE_API_KEY) || "";
  renderTopicTabs();
  renderActiveTopic();
  bindEvents();

  function loadCustomTopics() {
    try {
      const raw = localStorage.getItem(STORAGE_TOPICS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCustomTopics() {
    localStorage.setItem(STORAGE_TOPICS_KEY, JSON.stringify(customTopics));
  }

  function getActiveTopic() {
    return allTopics.find((t) => t.id === activeTopicId) || allTopics[0];
  }

  function getVisibleQuestions(topic) {
    let qs = topic.questions.slice();
    if (activeFormat !== "all") {
      qs = qs.filter((q) => q.format === activeFormat);
    }
    if (isShuffled) {
      if (!shuffledOrder[topic.id]) {
        shuffledOrder[topic.id] = topic.questions.map((q) => q.id).sort(() => Math.random() - 0.5);
      }
      const orderMap = new Map(shuffledOrder[topic.id].map((id, idx) => [id, idx]));
      qs.sort((a, b) => (orderMap.get(a.id) ?? 0) - (orderMap.get(b.id) ?? 0));
    }
    return qs;
  }

  function renderTopicTabs() {
    topicTabsEl.innerHTML = "";
    allTopics.forEach((topic) => {
      const btn = document.createElement("button");
      btn.className = "topic-tab" + (topic.id === activeTopicId ? " active" : "");
      btn.innerHTML = `
        <span>${topic.icon || "📘"}</span>
        <span>${escapeHtml(topic.title)}</span>
        <span class="topic-count">${topic.questions.length} Qs</span>
      `;
      btn.addEventListener("click", () => {
        activeTopicId = topic.id;
        activeFormat = "all";
        updateFormatPills();
        renderTopicTabs();
        renderActiveTopic();
      });
      topicTabsEl.appendChild(btn);
    });
  }

  function updateFormatPills() {
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.format === activeFormat);
    });
  }

  function renderActiveTopic() {
    const topic = getActiveTopic();
    if (!topic) return;

    heroIconEl.textContent = topic.icon || "📘";
    heroLevelEl.textContent = topic.level || "Grade 3–4";
    heroTitleEl.textContent = topic.title;
    heroDescEl.textContent = topic.description || "";
    heroRuleEl.textContent = topic.quickRule || "";

    const visibleQuestions = getVisibleQuestions(topic);
    renderQuestions(visibleQuestions);
    renderPrintAnswerKey(visibleQuestions, topic.title);
    updateScoreboard(visibleQuestions);
  }

  function renderQuestions(questions) {
    questionsContainer.innerHTML = "";

    if (questions.length === 0) {
      questionsContainer.innerHTML = `<div class="question-card"><p>No questions match this format filter. Try clicking <strong>All Formats</strong>!</p></div>`;
      return;
    }

    questions.forEach((q, idx) => {
      const chosen = userAnswers[q.id];
      const isAnswered = chosen !== undefined;
      const isRight = isAnswered && chosen === q.answer;

      const card = document.createElement("article");
      card.className = "question-card" + (isAnswered ? (isRight ? " is-correct" : " is-wrong") : "");
      card.dataset.qid = q.id;

      const formatLabel = FORMAT_LABELS[q.format] || "✏️ Question";

      card.innerHTML = `
        <div class="q-header">
          <span class="q-num">Question ${idx + 1}</span>
          <span class="q-format-badge">${formatLabel}</span>
        </div>
        <p class="q-prompt">${escapeHtml(q.prompt)}</p>
        <div class="options-list" role="radiogroup" aria-label="Question ${idx + 1}"></div>
        <div class="feedback-slot"></div>
      `;

      const optionsList = card.querySelector(".options-list");
      q.options.forEach((optText, optIdx) => {
        const label = document.createElement("label");
        label.className = "option-label";

        if (isAnswered) {
          if (optIdx === q.answer) label.classList.add("opt-correct");
          else if (optIdx === chosen && chosen !== q.answer) label.classList.add("opt-wrong");
        }

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = `q-${q.id}`;
        radio.value = String(optIdx);
        radio.checked = chosen === optIdx;

        radio.addEventListener("change", () => {
          userAnswers[q.id] = optIdx;
          updateSingleCard(card, q, optIdx);
          const visible = getVisibleQuestions(getActiveTopic());
          updateScoreboard(visible);
        });

        const span = document.createElement("span");
        span.textContent = optText;

        label.appendChild(radio);
        label.appendChild(span);
        optionsList.appendChild(label);
      });

      if (isAnswered) {
        renderFeedback(card.querySelector(".feedback-slot"), q, chosen);
      }

      questionsContainer.appendChild(card);
    });
  }

  function updateSingleCard(card, q, chosenIdx) {
    const isRight = chosenIdx === q.answer;
    card.classList.remove("is-correct", "is-wrong");
    card.classList.add(isRight ? "is-correct" : "is-wrong");

    const labels = card.querySelectorAll(".option-label");
    labels.forEach((lbl, idx) => {
      lbl.classList.remove("opt-correct", "opt-wrong");
      if (idx === q.answer) lbl.classList.add("opt-correct");
      else if (idx === chosenIdx && !isRight) lbl.classList.add("opt-wrong");
    });

    renderFeedback(card.querySelector(".feedback-slot"), q, chosenIdx);
  }

  function renderFeedback(slot, q, chosenIdx) {
    const isRight = chosenIdx === q.answer;
    const correctText = q.options[q.answer];
    slot.innerHTML = `
      <div class="feedback-box ${isRight ? "good" : "bad"}">
        <div class="feedback-status">
          ${isRight
            ? "🎉 Right! Great job!"
            : `❌ Oops! The right answer is "${escapeHtml(correctText)}".`}
        </div>
        <div class="feedback-reason">
          <strong>💡 Simple Reason:</strong> ${escapeHtml(q.reason)}
        </div>
      </div>
    `;
  }

  function updateScoreboard(visibleQuestions) {
    const total = visibleQuestions.length;
    let answered = 0;
    let correct = 0;

    visibleQuestions.forEach((q) => {
      if (userAnswers[q.id] !== undefined) {
        answered++;
        if (userAnswers[q.id] === q.answer) correct++;
      }
    });

    statAnsweredEl.textContent = `${answered} / ${total}`;
    statCorrectEl.textContent = String(correct);

    const pct = total > 0 ? Math.round((answered / total) * 100) : 0;
    progressBarEl.style.width = `${pct}%`;

    const accuracy = answered > 0 ? correct / answered : 0;
    let stars = "☆☆☆";
    if (answered >= 3) {
      if (accuracy >= 0.85) stars = "⭐⭐⭐";
      else if (accuracy >= 0.6) stars = "⭐⭐☆";
      else if (accuracy > 0) stars = "⭐☆☆";
    }
    statStarsEl.textContent = stars;

    if (total > 0 && answered === total) {
      const finalPct = Math.round((correct / total) * 100);
      completionBanner.classList.remove("hidden");
      if (finalPct >= 85) {
        completionEmoji.textContent = "🏆";
        completionTitle.textContent = `Superstar! ${correct} out of ${total} right!`;
        completionMsg.textContent = "You nailed this grammar topic! Try another topic or shuffle for a fresh round.";
      } else if (finalPct >= 60) {
        completionEmoji.textContent = "🌟";
        completionTitle.textContent = `Nice Work! ${correct} out of ${total} right!`;
        completionMsg.textContent = "Read the yellow 'Simple Reason' boxes on any tricky ones, then play again!";
      } else {
        completionEmoji.textContent = "💪";
        completionTitle.textContent = `Good Practice! ${correct} out of ${total} right.`;
        completionMsg.textContent = "You learned a lot today! Hit 'Play Again' and see your score jump!";
      }
    } else {
      completionBanner.classList.add("hidden");
    }
  }

  function renderPrintAnswerKey(questions, title) {
    const showKey = document.getElementById("toggle-print-key").checked;
    printAnswerKeyEl.classList.toggle("hide-key", !showKey);

    const items = questions
      .map((q, i) => `<li><strong>Q${i + 1}:</strong> ${escapeHtml(q.options[q.answer])} — <em>${escapeHtml(q.reason)}</em></li>`)
      .join("");

    printAnswerKeyEl.innerHTML = `
      <h3>Answer Key — ${escapeHtml(title)}</h3>
      <ol class="answer-key-list">${items}</ol>
    `;
  }

  function resetCurrentQuiz() {
    const topic = getActiveTopic();
    if (!topic) return;
    topic.questions.forEach((q) => delete userAnswers[q.id]);
    renderActiveTopic();
  }

  function addTopicToApp(topicObj) {
    // Replace if same id exists, otherwise append
    const existingIdx = allTopics.findIndex((t) => t.id === topicObj.id);
    if (existingIdx >= 0) {
      allTopics[existingIdx] = topicObj;
    } else {
      customTopics.push(topicObj);
      allTopics.push(topicObj);
      saveCustomTopics();
    }
    activeTopicId = topicObj.id;
    activeFormat = "all";
    updateFormatPills();
    renderTopicTabs();
    renderActiveTopic();
  }

  async function handleGenerateTopic(topicNameInput) {
    const name = (topicNameInput || "").trim();
    if (!name) {
      showStatus("Please type a grammar topic name first (for example: Prepositions).", true);
      return;
    }

    // 1. Check built-in instant blueprints first
    const blueprint = window.findTopicBlueprint(name);
    if (blueprint) {
      addTopicToApp(blueprint);
      closeModal();
      return;
    }

    // 2. Otherwise check if Gemini API key is provided
    const apiKey = geminiKeyInput.value.trim();
    if (!apiKey) {
      showStatus(
        `"${escapeHtml(name)}" isn't in the offline instant library yet. You can either pick one of the instant topic chips above, paste a Gemini API key below to auto-generate 28 questions, or ask your AI assistant in chat to add "${escapeHtml(name)}"!`,
        true
      );
      return;
    }

    localStorage.setItem(STORAGE_API_KEY, apiKey);
    showStatus(`✨ Generating a 28-question Grade 3–4 quiz for "${escapeHtml(name)}"... Please wait a few seconds.`, false);

    try {
      const generated = await window.generateTopicWithGemini(name, apiKey);
      addTopicToApp(generated);
      closeModal();
    } catch (err) {
      showStatus(`Could not generate quiz: ${err.message}`, true);
    }
  }

  function showStatus(msg, isError) {
    generatorStatus.textContent = msg;
    generatorStatus.classList.remove("hidden", "error");
    if (isError) generatorStatus.classList.add("error");
  }

  function openModal() {
    generatorStatus.classList.add("hidden");
    newTopicInput.value = "";
    topicModal.classList.remove("hidden");
    newTopicInput.focus();
  }

  function closeModal() {
    topicModal.classList.add("hidden");
  }

  function bindEvents() {
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activeFormat = pill.dataset.format;
        updateFormatPills();
        renderActiveTopic();
      });
    });

    document.getElementById("btn-shuffle").addEventListener("click", () => {
      isShuffled = !isShuffled;
      if (isShuffled) {
        const topic = getActiveTopic();
        shuffledOrder[topic.id] = topic.questions.map((q) => q.id).sort(() => Math.random() - 0.5);
      }
      document.getElementById("btn-shuffle").textContent = isShuffled ? "🔀 Shuffled" : "🔀 Shuffle";
      renderActiveTopic();
    });

    document.getElementById("btn-reset").addEventListener("click", resetCurrentQuiz);
    document.getElementById("btn-celebrate-reset").addEventListener("click", resetCurrentQuiz);

    document.getElementById("btn-print").addEventListener("click", () => {
      const topic = getActiveTopic();
      renderPrintAnswerKey(getVisibleQuestions(topic), topic.title);
      window.print();
    });

    document.getElementById("toggle-print-key").addEventListener("change", () => {
      const topic = getActiveTopic();
      renderPrintAnswerKey(getVisibleQuestions(topic), topic.title);
    });

    document.getElementById("btn-export").addEventListener("click", () => {
      const topic = getActiveTopic();
      const blob = new Blob([JSON.stringify(topic, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${topic.id}-quiz.json`;
      a.click();
      URL.revokeObjectURL(url);
    });

    // Modal triggers
    document.getElementById("btn-add-topic").addEventListener("click", openModal);
    document.getElementById("btn-close-modal").addEventListener("click", closeModal);
    topicModal.addEventListener("click", (e) => {
      if (e.target === topicModal) closeModal();
    });

    document.getElementById("btn-generate-topic").addEventListener("click", () => {
      handleGenerateTopic(newTopicInput.value);
    });

    newTopicInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") handleGenerateTopic(newTopicInput.value);
    });

    document.querySelectorAll(".chip-btn").forEach((chip) => {
      chip.addEventListener("click", () => {
        handleGenerateTopic(chip.dataset.topic);
      });
    });

    document.getElementById("btn-import-json").addEventListener("click", () => {
      try {
        const parsed = JSON.parse(jsonImportInput.value);
        if (!parsed.title || !Array.isArray(parsed.questions) || parsed.questions.length === 0) {
          throw new Error("JSON must have 'title' and a non-empty 'questions' array.");
        }
        parsed.id = parsed.id || "imported-" + Date.now();
        addTopicToApp(parsed);
        jsonImportInput.value = "";
        closeModal();
      } catch (err) {
        showStatus("Invalid JSON: " + err.message, true);
      }
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
