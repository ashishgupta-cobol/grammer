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
  let activeSetIndex = 0; // 0 = Set 1, 1 = Set 2, 2+ = Fresh Mix
  let originalQuestionsMap = {};
  let userAnswers = {}; // questionId -> selected option index (locked once chosen)
  let submittedTopics = {}; // topicId -> boolean
  let shuffledOrder = {};

  allTopics.forEach((t) => {
    originalQuestionsMap[t.id] = t.questions.slice();
  });

  // DOM Elements
  const topicTabsEl = document.getElementById("topic-tabs");
  const heroIconEl = document.getElementById("hero-icon");
  const heroLevelEl = document.getElementById("hero-level");
  const heroSetBadgeEl = document.getElementById("hero-set-badge");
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

  const submitBarEl = document.getElementById("submit-bar");
  const submitStatusTextEl = document.getElementById("submit-status-text");
  const btnSubmitQuiz = document.getElementById("btn-submit-quiz");
  const btnReset = document.getElementById("btn-reset");
  const btnRefreshQuestions = document.getElementById("btn-refresh-questions");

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
    const setMod = activeSetIndex % 3;
    heroSetBadgeEl.textContent =
      setMod === 0 ? "Set 1" : setMod === 1 ? "Set 2 (New!)" : "Fresh Mix (30 Qs)";
    heroTitleEl.textContent = topic.title;
    heroDescEl.textContent = topic.description || "";
    heroRuleEl.textContent = topic.quickRule || "";

    const visibleQuestions = getVisibleQuestions(topic);
    renderQuestions(visibleQuestions);
    renderPrintAnswerKey(visibleQuestions, topic.title);
    updateScoreboard(topic);
    updateSubmitAndResetState(topic);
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
          <div class="q-badges">
            ${isAnswered ? '<span class="q-locked-badge">🔒 Locked</span>' : ""}
            <span class="q-format-badge">${formatLabel}</span>
          </div>
        </div>
        <p class="q-prompt">${escapeHtml(q.prompt)}</p>
        <div class="options-list" role="radiogroup" aria-label="Question ${idx + 1}"></div>
        <div class="feedback-slot"></div>
      `;

      const optionsList = card.querySelector(".options-list");
      q.options.forEach((optText, optIdx) => {
        const label = document.createElement("label");
        label.className = "option-label" + (isAnswered ? " opt-disabled" : "");

        if (isAnswered) {
          if (optIdx === q.answer) label.classList.add("opt-correct");
          else if (optIdx === chosen && chosen !== q.answer) label.classList.add("opt-wrong");
        }

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = `q-${q.id}`;
        radio.value = String(optIdx);
        radio.checked = chosen === optIdx;
        radio.disabled = isAnswered;

        radio.addEventListener("change", () => {
          if (userAnswers[q.id] !== undefined) return; // Already locked
          userAnswers[q.id] = optIdx;
          updateSingleCard(card, q, optIdx);
          const topic = getActiveTopic();
          updateScoreboard(topic);
          updateSubmitAndResetState(topic);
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

    // Add Locked badge if not already present
    const badgesEl = card.querySelector(".q-badges");
    if (badgesEl && !badgesEl.querySelector(".q-locked-badge")) {
      const lockBadge = document.createElement("span");
      lockBadge.className = "q-locked-badge";
      lockBadge.textContent = "🔒 Locked";
      badgesEl.prepend(lockBadge);
    }

    // Lock all radio buttons in this question so the answer cannot be changed
    const labels = card.querySelectorAll(".option-label");
    labels.forEach((lbl, idx) => {
      lbl.classList.remove("opt-correct", "opt-wrong");
      lbl.classList.add("opt-disabled");
      const radio = lbl.querySelector('input[type="radio"]');
      if (radio) radio.disabled = true;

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

  function getTopicStats(topic) {
    const total = topic.questions.length;
    let answered = 0;
    let correct = 0;
    topic.questions.forEach((q) => {
      if (userAnswers[q.id] !== undefined) {
        answered++;
        if (userAnswers[q.id] === q.answer) correct++;
      }
    });
    return { total, answered, correct };
  }

  function updateScoreboard(topic) {
    const { total, answered, correct } = getTopicStats(topic);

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

    const isSubmitted = !!submittedTopics[topic.id];
    if (isSubmitted && total > 0 && answered === total) {
      const finalPct = Math.round((correct / total) * 100);
      completionBanner.classList.remove("hidden");
      if (finalPct >= 85) {
        completionEmoji.textContent = "🏆";
        completionTitle.textContent = `Superstar! ${correct} out of ${total} right (${finalPct}%)!`;
        completionMsg.textContent = "Quiz submitted! You nailed this grammar topic! Click 'Try Again' or '✨ New Questions' for a fresh sheet.";
      } else if (finalPct >= 60) {
        completionEmoji.textContent = "🌟";
        completionTitle.textContent = `Nice Work! ${correct} out of ${total} right (${finalPct}%)!`;
        completionMsg.textContent = "Quiz submitted! Check the yellow 'Simple Reason' boxes on any tricky ones, then click 'Try Again' or '✨ New Questions'.";
      } else {
        completionEmoji.textContent = "💪";
        completionTitle.textContent = `Good Practice! ${correct} out of ${total} right (${finalPct}%).`;
        completionMsg.textContent = "Quiz submitted! You learned a lot today—hit 'Try Again' or '✨ New Questions' and see your score jump!";
      }
    } else {
      completionBanner.classList.add("hidden");
    }
  }

  function updateSubmitAndResetState(topic) {
    const { total, answered } = getTopicStats(topic);
    const isSubmitted = !!submittedTopics[topic.id];

    if (isSubmitted) {
      submitBarEl.classList.remove("ready");
      submitStatusTextEl.textContent = "✅ Quiz submitted! You can now click 'Try Again' or '✨ New Questions'.";
      btnSubmitQuiz.disabled = true;
      btnReset.disabled = false;
    } else if (total > 0 && answered === total) {
      submitBarEl.classList.add("ready");
      submitStatusTextEl.textContent = `🎉 All ${total} questions answered! Press Submit Quiz to finish.`;
      btnSubmitQuiz.disabled = false;
      btnReset.disabled = true;
    } else {
      submitBarEl.classList.remove("ready");
      const filterHint = activeFormat !== "all" ? " (Switch to 'All Formats' to see remaining questions)" : "";
      submitStatusTextEl.textContent = `🔒 Answer all ${total} questions to unlock Submit (${answered} / ${total} answered)${filterHint}`;
      btnSubmitQuiz.disabled = true;
      btnReset.disabled = true;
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
    if (!topic || !submittedTopics[topic.id]) return;
    topic.questions.forEach((q) => delete userAnswers[q.id]);
    delete submittedTopics[topic.id];
    renderActiveTopic();
  }

  function refreshAllSheetsQuestions() {
    activeSetIndex += 1;
    const refreshBank = window.REFRESH_QUESTION_SETS || {};

    allTopics.forEach((topic) => {
      const set1 = originalQuestionsMap[topic.id] || topic.questions.slice();
      const set2 = refreshBank[topic.id];

      if (set2 && set2.length > 0) {
        if (activeSetIndex % 3 === 1) {
          topic.questions = set2.slice();
        } else if (activeSetIndex % 3 === 2) {
          const combined = [...set1, ...set2].sort(() => Math.random() - 0.5);
          topic.questions = combined.slice(0, Math.min(30, combined.length));
        } else {
          topic.questions = set1.slice();
        }
      } else {
        // Custom/blueprint topic without Set 2: shuffle its questions for a fresh sheet
        topic.questions = set1.slice().sort(() => Math.random() - 0.5);
      }
    });

    userAnswers = {};
    submittedTopics = {};
    shuffledOrder = {};
    activeFormat = "all";
    updateFormatPills();
    renderTopicTabs();
    renderActiveTopic();
  }

  function addTopicToApp(topicObj) {
    originalQuestionsMap[topicObj.id] = topicObj.questions.slice();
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

    const blueprint = window.findTopicBlueprint(name);
    if (blueprint) {
      addTopicToApp(blueprint);
      closeModal();
      return;
    }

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

    btnRefreshQuestions.addEventListener("click", refreshAllSheetsQuestions);

    document.getElementById("btn-shuffle").addEventListener("click", () => {
      isShuffled = !isShuffled;
      if (isShuffled) {
        const topic = getActiveTopic();
        shuffledOrder[topic.id] = topic.questions.map((q) => q.id).sort(() => Math.random() - 0.5);
      }
      document.getElementById("btn-shuffle").textContent = isShuffled ? "🔀 Shuffled" : "🔀 Shuffle";
      renderActiveTopic();
    });

    btnReset.addEventListener("click", resetCurrentQuiz);
    document.getElementById("btn-celebrate-reset").addEventListener("click", resetCurrentQuiz);

    btnSubmitQuiz.addEventListener("click", () => {
      const topic = getActiveTopic();
      if (!topic) return;
      const { total, answered } = getTopicStats(topic);
      if (answered < total) return;

      submittedTopics[topic.id] = true;
      updateScoreboard(topic);
      updateSubmitAndResetState(topic);
      completionBanner.scrollIntoView({ behavior: "smooth", block: "center" });
    });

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
