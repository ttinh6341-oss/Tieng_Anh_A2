/**
 * ============================================================================
 * WESET 500 VOCAB STUDIO — MAIN APPLICATION LOGIC
 * ============================================================================
 * - 100% Vanilla JavaScript (ES6+), không cần build step, chạy ngay trên trình duyệt.
 * - Phát âm Web Speech API (en-US / en-GB, tốc độ 1.0x / 0.7x) + hiệu ứng sóng âm.
 * - Lưu trữ trạng thái "Đã thuộc" (Mastered) và tùy chọn người dùng vào localStorage.
 * - 3 chế độ học trong mỗi chủ đề: Smart Cards, Flashcard 3D, Mini Quiz (3 kiểu).
 */

(() => {
  'use strict';

  // ==========================================================================
  // 1. CONSTANTS & STORAGE KEYS
  // ==========================================================================
  const STORAGE_KEYS = {
    MASTERED: 'weset_vocab_mastered_v1',
    PREFS: 'weset_vocab_prefs_v1'
  };

  const POS_STYLES = {
    n: {
      label: 'n',
      title: 'Danh từ (Noun)',
      cls: 'bg-indigo-50 text-indigo-700 border-indigo-200/80 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30'
    },
    v: {
      label: 'v',
      title: 'Động từ (Verb)',
      cls: 'bg-sky-50 text-sky-700 border-sky-200/80 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30'
    },
    adj: {
      label: 'adj',
      title: 'Tính từ (Adjective)',
      cls: 'bg-amber-50 text-amber-700 border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30'
    },
    adv: {
      label: 'adv',
      title: 'Trạng từ (Adverb)',
      cls: 'bg-purple-50 text-purple-700 border-purple-200/80 dark:bg-purple-500/15 dark:text-purple-300 dark:border-purple-500/30'
    },
    phr: {
      label: 'phr',
      title: 'Cụm từ (Phrase)',
      cls: 'bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30'
    }
  };

  // ==========================================================================
  // 2. DATA INITIALIZATION & INDEXING
  // ==========================================================================
  const TOPICS = Array.isArray(window.VOCAB_TOPICS) ? window.VOCAB_TOPICS : [];
  const WORD_MAP = new Map();
  const ALL_WORDS = [];

  TOPICS.forEach((topic) => {
    if (!Array.isArray(topic.words)) topic.words = [];
    topic.words.forEach((item, idx) => {
      const slug = (item.word || `word_${idx}`)
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '_');
      if (!item.id) {
        item.id = `${topic.id}__${slug}`;
      }
      item._topicId = topic.id;
      item._topicNumber = topic.number;
      item._topicTitleVi = topic.titleVi;
      item._topicIcon = topic.icon;
      WORD_MAP.set(item.id, item);
      ALL_WORDS.push(item);
    });
  });

  // ==========================================================================
  // 3. STATE MANAGEMENT
  // ==========================================================================
  const defaultPrefs = {
    theme: 'light',
    accent: 'en-US',
    rate: 1.0,
    hideMeaning: false,
    activeTopicId: TOPICS[0] ? TOPICS[0].id : null
  };

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.PREFS);
      if (!raw) return { ...defaultPrefs };
      return { ...defaultPrefs, ...JSON.parse(raw) };
    } catch {
      return { ...defaultPrefs };
    }
  }

  function savePrefs() {
    try {
      localStorage.setItem(
        STORAGE_KEYS.PREFS,
        JSON.stringify({
          theme: state.theme,
          accent: state.accent,
          rate: state.rate,
          hideMeaning: state.hideMeaning,
          activeTopicId: state.activeTopicId
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadMastered() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.MASTERED);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }

  function saveMastered() {
    try {
      localStorage.setItem(STORAGE_KEYS.MASTERED, JSON.stringify([...state.mastered]));
    } catch {
      // Ignore storage quota errors
    }
  }

  const prefs = loadPrefs();
  const validInitialTopic = TOPICS.some((t) => t.id === prefs.activeTopicId)
    ? prefs.activeTopicId
    : TOPICS[0]?.id || null;

  const state = {
    theme: prefs.theme,
    accent: prefs.accent,
    rate: prefs.rate,
    hideMeaning: prefs.hideMeaning,
    activeTopicId: validInitialTopic,
    mode: 'cards', // 'cards' | 'flashcards' | 'quiz'
    filter: 'all', // 'all' | 'unmastered' | 'mastered'
    topicSearch: '',
    globalSearch: '',
    mastered: loadMastered(),
    // Flashcard state
    flashcardDeck: [],
    flashcardIndex: 0,
    flashcardFlipped: false,
    // Quiz state
    quizMode: 'en-vi', // 'en-vi' | 'vi-en' | 'listen'
    quizQuestions: [],
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    quizSelectedId: null,
    quizCorrectIds: [],
    quizMissedIds: [],
    quizFinished: false
  };

  // ==========================================================================
  // 4. DOM REFERENCES
  // ==========================================================================
  const dom = {
    html: document.documentElement,
    sidebar: document.getElementById('sidebar'),
    sidebarOverlay: document.getElementById('sidebarOverlay'),
    openSidebarBtn: document.getElementById('openSidebarBtn'),
    closeSidebarBtn: document.getElementById('closeSidebarBtn'),
    topicList: document.getElementById('topicList'),
    topicSearchInput: document.getElementById('topicSearchInput'),
    clearTopicSearchBtn: document.getElementById('clearTopicSearchBtn'),
    globalWordSearch: document.getElementById('globalWordSearch'),
    clearWordSearchBtn: document.getElementById('clearWordSearchBtn'),
    globalProgressText: document.getElementById('globalProgressText'),
    globalProgressBar: document.getElementById('globalProgressBar'),
    globalPercentText: document.getElementById('globalPercentText'),
    accentBtns: document.querySelectorAll('.accent-btn'),
    speedToggleBtn: document.getElementById('speedToggleBtn'),
    speedLabel: document.getElementById('speedLabel'),
    toggleMeaningBtn: document.getElementById('toggleMeaningBtn'),
    toggleMeaningLabel: document.getElementById('toggleMeaningLabel'),
    eyeIcon: document.getElementById('eyeIcon'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    sunIcon: document.getElementById('sunIcon'),
    moonIcon: document.getElementById('moonIcon'),
    topicHero: document.getElementById('topicHero'),
    learningArea: document.getElementById('learningArea'),
    toastContainer: document.getElementById('toastContainer'),
    resetModal: document.getElementById('resetModal'),
    openResetModalBtn: document.getElementById('openResetModalBtn'),
    cancelResetBtn: document.getElementById('cancelResetBtn'),
    resetCurrentTopicBtn: document.getElementById('resetCurrentTopicBtn'),
    resetAllProgressBtn: document.getElementById('resetAllProgressBtn')
  };

  // ==========================================================================
  // 5. UTILITY HELPERS
  // ==========================================================================
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Chuẩn hóa chuỗi tiếng Việt bỏ dấu để tìm kiếm không phân biệt dấu/hoa thường
   */
  function normalizeText(str) {
    return String(str ?? '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getActiveTopic() {
    return TOPICS.find((t) => t.id === state.activeTopicId) || TOPICS[0];
  }

  function getTopicStats(topic) {
    const total = topic.words.length;
    let masteredCount = 0;
    for (const w of topic.words) {
      if (state.mastered.has(w.id)) masteredCount++;
    }
    const percent = total > 0 ? Math.round((masteredCount / total) * 100) : 0;
    return { total, masteredCount, percent };
  }

  function getFilteredTopicWords(topic) {
    if (!topic) return [];
    if (state.filter === 'mastered') {
      return topic.words.filter((w) => state.mastered.has(w.id));
    }
    if (state.filter === 'unmastered') {
      return topic.words.filter((w) => !state.mastered.has(w.id));
    }
    return topic.words;
  }

  function getPosBadgeHtml(pos) {
    const key = (pos || 'n').toLowerCase();
    const style = POS_STYLES[key] || {
      label: key,
      title: key,
      cls: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
    };
    return `<span title="${escapeHtml(style.title)}" class="inline-flex items-center px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider rounded-md border ${style.cls}">${escapeHtml(style.label)}</span>`;
  }

  // Toast Notification
  function showToast(message, type = 'info') {
    const colors = {
      success: 'bg-emerald-600 text-white shadow-emerald-500/25',
      info: 'bg-slate-900 dark:bg-indigo-600 text-white shadow-slate-900/20',
      warning: 'bg-amber-500 text-white shadow-amber-500/25'
    };
    const toast = document.createElement('div');
    toast.className = `pointer-events-auto px-4 py-2.5 rounded-xl text-sm font-semibold shadow-lg flex items-center gap-2 animate-fade-slide ${colors[type] || colors.info}`;
    toast.textContent = message;
    dom.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(6px)';
      setTimeout(() => toast.remove(), 260);
    }, 2400);
  }

  // ==========================================================================
  // 6. WEB SPEECH API (TEXT-TO-SPEECH ENGINE)
  // ==========================================================================
  const tts = {
    supported: 'speechSynthesis' in window,
    voices: [],
    activeButton: null,
    activeButtonOriginalHtml: '',

    init() {
      if (!this.supported) return;
      const loadVoices = () => {
        this.voices = window.speechSynthesis.getVoices() || [];
      };
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    },

    pickVoice(accent) {
      if (!this.voices.length) {
        this.voices = window.speechSynthesis.getVoices() || [];
      }
      const target = accent.toLowerCase();
      // Prioritize high-quality Google / Microsoft / Apple voices matching exact locale
      const exactMatches = this.voices.filter(
        (v) => v.lang && v.lang.toLowerCase().replace('_', '-') === target
      );
      const preferred = exactMatches.find((v) =>
        /google|natural|aria|jenny|sonia|libby|samantha|daniel|serena/i.test(v.name)
      );
      if (preferred) return preferred;
      if (exactMatches.length) return exactMatches[0];

      // Fallback to any English voice
      return this.voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en')) || null;
    },

    resetActiveButton() {
      if (this.activeButton) {
        this.activeButton.classList.remove(
          'is-speaking',
          'bg-indigo-600',
          'text-white',
          'border-indigo-600',
          'dark:bg-indigo-500',
          'dark:text-white'
        );
        const iconSlot = this.activeButton.querySelector('[data-speaker-icon]');
        if (iconSlot && this.activeButtonOriginalHtml) {
          iconSlot.innerHTML = this.activeButtonOriginalHtml;
        }
        this.activeButton = null;
        this.activeButtonOriginalHtml = '';
      }
    },

    stop() {
      if (this.supported) {
        window.speechSynthesis.cancel();
      }
      this.resetActiveButton();
    },

    speak(text, buttonEl = null) {
      if (!this.supported) {
        showToast('Trình duyệt của bạn không hỗ trợ Web Speech API.', 'warning');
        return;
      }
      if (!text) return;

      // Toggle off if clicking the exact currently speaking button
      if (buttonEl && this.activeButton === buttonEl && window.speechSynthesis.speaking) {
        this.stop();
        return;
      }

      this.stop();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = state.accent;
      utterance.rate = state.rate;
      utterance.pitch = 1.0;

      const voice = this.pickVoice(state.accent);
      if (voice) utterance.voice = voice;

      if (buttonEl) {
        this.activeButton = buttonEl;
        const iconSlot = buttonEl.querySelector('[data-speaker-icon]');
        if (iconSlot) {
          this.activeButtonOriginalHtml = iconSlot.innerHTML;
          iconSlot.innerHTML = '<span class="soundwave" aria-hidden="true"><span></span><span></span><span></span></span>';
        }
        buttonEl.classList.add(
          'is-speaking',
          'bg-indigo-600',
          'text-white',
          'border-indigo-600',
          'dark:bg-indigo-500',
          'dark:text-white'
        );
      }

      const cleanup = () => {
        if (this.activeButton === buttonEl) {
          this.resetActiveButton();
        }
      };

      utterance.onend = cleanup;
      utterance.onerror = cleanup;

      window.speechSynthesis.speak(utterance);
    }
  };

  // SVG Icons used in templates
  const SPEAKER_SVG = `
    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.1" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
    </svg>
  `;

  const CHECK_SVG = `
    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  `;

  // ==========================================================================
  // 7. THEME, AUDIO & TOPBAR CONTROLS SYNC
  // ==========================================================================
  function applyTheme() {
    if (state.theme === 'dark') {
      dom.html.classList.add('dark');
      dom.html.classList.remove('light');
      dom.sunIcon.classList.remove('hidden');
      dom.moonIcon.classList.add('hidden');
    } else {
      dom.html.classList.remove('dark');
      dom.html.classList.add('light');
      dom.sunIcon.classList.add('hidden');
      dom.moonIcon.classList.remove('hidden');
    }
  }

  function syncTopbarControls() {
    // Accent buttons
    dom.accentBtns.forEach((btn) => {
      const isSelected = btn.dataset.accent === state.accent;
      btn.className = isSelected
        ? 'accent-btn px-2.5 py-1 text-xs font-bold rounded-lg transition flex items-center gap-1 bg-indigo-600 text-white shadow-sm'
        : 'accent-btn px-2.5 py-1 text-xs font-semibold rounded-lg transition flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800';
    });

    // Speed toggle
    dom.speedLabel.textContent = state.rate === 0.7 ? '0.7x Chậm' : '1.0x';
    dom.speedToggleBtn.classList.toggle('border-indigo-500', state.rate === 0.7);
    dom.speedToggleBtn.classList.toggle('bg-indigo-50', state.rate === 0.7);
    dom.speedToggleBtn.classList.toggle('dark:bg-indigo-500/15', state.rate === 0.7);

    // Hide meaning toggle
    if (state.hideMeaning) {
      dom.toggleMeaningLabel.textContent = 'Đang ẩn nghĩa';
      dom.toggleMeaningBtn.classList.add(
        'border-indigo-500',
        'bg-indigo-50',
        'text-indigo-700',
        'dark:bg-indigo-500/15',
        'dark:text-indigo-300'
      );
      dom.eyeIcon.innerHTML = `
        <path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
      `;
    } else {
      dom.toggleMeaningLabel.textContent = 'Ẩn nghĩa';
      dom.toggleMeaningBtn.classList.remove(
        'border-indigo-500',
        'bg-indigo-50',
        'text-indigo-700',
        'dark:bg-indigo-500/15',
        'dark:text-indigo-300'
      );
      dom.eyeIcon.innerHTML = `
        <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      `;
    }
  }

  // ==========================================================================
  // 8. RENDERING: SIDEBAR & GLOBAL PROGRESS
  // ==========================================================================
  function renderGlobalProgress() {
    const totalWords = ALL_WORDS.length;
    let totalMastered = 0;
    for (const w of ALL_WORDS) {
      if (state.mastered.has(w.id)) totalMastered++;
    }
    const pct = totalWords > 0 ? Math.round((totalMastered / totalWords) * 100) : 0;
    dom.globalProgressText.textContent = `${totalMastered} / ${totalWords} từ`;
    dom.globalProgressBar.style.width = `${pct}%`;
    dom.globalPercentText.textContent = `${pct}% hoàn thành (${TOPICS.length} chủ đề)`;
  }

  function renderSidebarTopics() {
    const q = normalizeText(state.topicSearch);
    const filtered = TOPICS.filter((topic) => {
      if (!q) return true;
      const inTitle =
        normalizeText(topic.titleVi).includes(q) ||
        normalizeText(topic.titleEn).includes(q) ||
        String(topic.number) === q;
      if (inTitle) return true;
      // Also match if any word inside the topic matches
      return topic.words.some(
        (w) => normalizeText(w.word).includes(q) || normalizeText(w.meaning).includes(q)
      );
    });

    if (!filtered.length) {
      dom.topicList.innerHTML = `
        <div class="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
          Không tìm thấy chủ đề phù hợp với "<strong>${escapeHtml(state.topicSearch)}</strong>".
        </div>
      `;
      return;
    }

    dom.topicList.innerHTML = filtered
      .map((topic) => {
        const isActive = !state.globalSearch && topic.id === state.activeTopicId;
        const { total, masteredCount, percent } = getTopicStats(topic);
        const isComplete = total > 0 && masteredCount === total;

        return `
          <button
            data-action="select-topic"
            data-topic-id="${escapeHtml(topic.id)}"
            class="w-full text-left px-3 py-2.5 rounded-xl transition-all duration-150 group border ${
              isActive
                ? 'bg-indigo-50/90 dark:bg-indigo-500/15 border-indigo-200/90 dark:border-indigo-500/40 shadow-sm'
                : 'border-transparent hover:bg-slate-100/80 dark:hover:bg-slate-800/70'
            }"
          >
            <div class="flex items-center gap-3">
              <span class="w-9 h-9 rounded-xl flex items-center justify-center text-lg shrink-0 ${
                isActive
                  ? 'bg-white dark:bg-slate-900 shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 group-hover:bg-white dark:group-hover:bg-slate-700'
              } transition">${topic.icon}</span>

              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between gap-1.5">
                  <span class="text-sm font-semibold truncate ${
                    isActive
                      ? 'text-indigo-700 dark:text-indigo-300'
                      : 'text-slate-700 dark:text-slate-200'
                  }">
                    <span class="text-[11px] font-bold opacity-55 mr-1">${String(topic.number).padStart(2, '0')}.</span>${escapeHtml(topic.titleVi)}
                  </span>
                  <span class="text-[11px] font-bold shrink-0 ${
                    isComplete
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }">
                    ${isComplete ? '✓ ' : ''}${masteredCount}/${total}
                  </span>
                </div>

                <!-- Mini Topic Progress Bar -->
                <div class="mt-1.5 w-full h-1.5 rounded-full bg-slate-200/80 dark:bg-slate-700/80 overflow-hidden">
                  <div
                    class="h-full rounded-full transition-all duration-500 ${
                      isComplete
                        ? 'bg-emerald-500'
                        : isActive
                        ? 'bg-indigo-500'
                        : 'bg-indigo-400/75 dark:bg-indigo-500/70'
                    }"
                    style="width: ${percent}%"
                  ></div>
                </div>
              </div>
            </div>
          </button>
        `;
      })
      .join('');
  }

  // ==========================================================================
  // 9. RENDERING: TOPIC HERO & MODE TABS
  // ==========================================================================
  function renderTopicHero() {
    if (state.globalSearch.trim()) {
      const matches = searchAllWords(state.globalSearch);
      dom.topicHero.innerHTML = `
        <div class="rounded-3xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-sm animate-fade-slide">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300 mb-2">
                🔎 Tìm kiếm toàn bộ 25 chủ đề
              </span>
              <h2 class="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white">
                Kết quả cho "${escapeHtml(state.globalSearch.trim())}"
              </h2>
              <p class="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                Tìm thấy <strong class="text-indigo-600 dark:text-indigo-400">${matches.length}</strong> từ vựng phù hợp
              </p>
            </div>
            <button
              data-action="clear-global-search"
              class="px-4 py-2 rounded-xl text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
            >
              Quay lại chủ đề đang học
            </button>
          </div>
        </div>
      `;
      return;
    }

    const topic = getActiveTopic();
    if (!topic) return;
    const { total, masteredCount, percent } = getTopicStats(topic);
    const unmasteredCount = total - masteredCount;

    dom.topicHero.innerHTML = `
      <div class="rounded-3xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-sm animate-fade-slide">
        <!-- Top Row: Topic identity + Progress -->
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div class="flex items-start sm:items-center gap-4">
            <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-50 to-slate-100 dark:from-indigo-500/20 dark:to-slate-800 border border-indigo-100/80 dark:border-indigo-500/25 flex items-center justify-center text-3xl shrink-0 shadow-sm">
              ${topic.icon}
            </div>
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                  Chủ đề ${String(topic.number).padStart(2, '0')} / ${TOPICS.length}
                </span>
                ${
                  total < topic.targetCount
                    ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300" title="Mở file data.js để dán thêm từ">Đang có ${total}/${topic.targetCount} từ mẫu</span>`
                    : ''
                }
              </div>
              <h2 class="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white mt-1 leading-tight">
                ${escapeHtml(topic.titleVi)}
              </h2>
              <p class="text-sm text-slate-500 dark:text-slate-400 font-medium">
                ${escapeHtml(topic.titleEn)}
              </p>
            </div>
          </div>

          <!-- Topic Progress Block -->
          <div class="md:w-64 shrink-0 p-3.5 rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60">
            <div class="flex items-center justify-between text-xs font-bold mb-1.5">
              <span class="text-slate-600 dark:text-slate-300">Đã thuộc chủ đề này</span>
              <span class="${percent === 100 ? 'text-emerald-600 dark:text-emerald-400' : 'text-indigo-600 dark:text-indigo-400'}">
                ${masteredCount} / ${total} (${percent}%)
              </span>
            </div>
            <div class="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-500 ${
                  percent === 100
                    ? 'bg-emerald-500'
                    : 'bg-gradient-to-r from-indigo-500 to-emerald-500'
                }"
                style="width: ${percent}%"
              ></div>
            </div>
          </div>
        </div>

        <!-- Bottom Row: Mode Switcher + Filter Pills -->
        <div class="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <!-- Mode Segmented Control -->
          <div class="inline-flex p-1 rounded-2xl bg-slate-100/90 dark:bg-slate-800/90 self-start">
            <button
              data-action="switch-mode"
              data-mode="cards"
              class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-1.5 ${
                state.mode === 'cards'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }"
            >
              <span>🗂️</span><span>Thẻ thông minh</span>
            </button>
            <button
              data-action="switch-mode"
              data-mode="flashcards"
              class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-1.5 ${
                state.mode === 'flashcards'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }"
            >
              <span>🔄</span><span>Flashcard 3D</span>
            </button>
            <button
              data-action="switch-mode"
              data-mode="quiz"
              class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-1.5 ${
                state.mode === 'quiz'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }"
            >
              <span>⚡</span><span>Mini Quiz</span>
            </button>
          </div>

          <!-- Filter Pills (shown for Smart Cards & Flashcard modes) -->
          ${
            state.mode !== 'quiz'
              ? `
            <div class="flex flex-wrap items-center gap-1.5">
              ${[
                { key: 'all', label: `Tất cả (${total})` },
                { key: 'unmastered', label: `Chưa thuộc (${unmasteredCount})` },
                { key: 'mastered', label: `Đã thuộc (${masteredCount})` }
              ]
                .map(
                  (f) => `
                  <button
                    data-action="set-filter"
                    data-filter="${f.key}"
                    class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                      state.filter === f.key
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                        : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                    }"
                  >
                    ${f.label}
                  </button>
                `
                )
                .join('')}
            </div>
          `
              : `
            <div class="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Trả lời đúng để ghi nhớ sâu hơn trong chủ đề này
            </div>
          `
          }
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 10. RENDERING: SMART CARDS VIEW (AND GLOBAL SEARCH RESULTS)
  // ==========================================================================
  function renderSmartCardHtml(item, showTopicChip = false) {
    const isMastered = state.mastered.has(item.id);
    const meaningBlurCls = state.hideMeaning ? 'meaning-hidden' : '';

    return `
      <article
        class="vocab-card relative flex flex-col justify-between rounded-2xl bg-white dark:bg-slate-900/90 border p-5 shadow-sm hover:shadow-md ${
          isMastered
            ? 'border-emerald-300/90 dark:border-emerald-500/40 ring-1 ring-emerald-500/15'
            : 'border-slate-200/85 dark:border-slate-800 hover:border-indigo-300/80 dark:hover:border-indigo-500/40'
        }"
      >
        <!-- Top Mastered Accent Line -->
        ${
          isMastered
            ? '<div class="absolute top-0 left-6 right-6 h-1 rounded-b-full bg-gradient-to-r from-emerald-400 to-teal-500"></div>'
            : ''
        }

        <div>
          <!-- Optional Topic Chip (Global Search mode) -->
          ${
            showTopicChip
              ? `
            <button
              data-action="jump-to-topic"
              data-topic-id="${escapeHtml(item._topicId)}"
              class="mb-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-300 transition"
            >
              <span>${item._topicIcon}</span>
              <span>Chủ đề ${String(item._topicNumber).padStart(2, '0')}: ${escapeHtml(item._topicTitleVi)}</span>
            </button>
          `
              : ''
          }

          <!-- Header: Word, POS, IPA & Word Speaker Button -->
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <h3 class="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-slate-900 dark:text-white break-words">
                  ${escapeHtml(item.word)}
                </h3>
                ${getPosBadgeHtml(item.pos)}
              </div>
              <p class="mt-1 text-sm font-medium text-slate-400 dark:text-slate-400 tracking-wide">
                ${escapeHtml(item.ipa)}
              </p>
            </div>

            <!-- Speaker Button #1: Đọc TỪ VỰNG -->
            <button
              data-action="speak-word"
              data-word-id="${escapeHtml(item.id)}"
              class="shrink-0 w-10 h-10 rounded-xl border border-indigo-100 dark:border-indigo-500/30 bg-indigo-50/80 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-500 dark:hover:text-white transition flex items-center justify-center shadow-sm"
              title="Phát âm từ vựng (${escapeHtml(state.accent)})"
              aria-label="Phát âm từ ${escapeHtml(item.word)}"
            >
              <span data-speaker-icon>${SPEAKER_SVG}</span>
            </button>
          </div>

          <!-- Vietnamese Meaning -->
          <div class="mt-3.5">
            <p
              data-action="peek-meaning"
              class="text-base font-semibold text-slate-800 dark:text-slate-100 leading-snug ${meaningBlurCls}"
              title="${state.hideMeaning ? 'Di chuột hoặc bấm để xem nghĩa tiếng Việt' : ''}"
            >
              ${escapeHtml(item.meaning)}
            </p>
          </div>

          <!-- Example Sentence Box + Speaker Button #2: Đọc CÂU VÍ DỤ -->
          <div class="mt-4 p-3.5 rounded-xl bg-slate-50/95 dark:bg-slate-800/65 border border-slate-200/70 dark:border-slate-700/60">
            <div class="flex items-start justify-between gap-2.5">
              <div class="min-w-0 flex-1">
                <p class="text-[13.5px] leading-relaxed text-slate-700 dark:text-slate-200 font-medium">
                  "${escapeHtml(item.example)}"
                </p>
                <p
                  data-action="peek-meaning"
                  class="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400 ${meaningBlurCls}"
                  title="${state.hideMeaning ? 'Di chuột hoặc bấm để xem dịch câu ví dụ' : ''}"
                >
                  → ${escapeHtml(item.exampleVi)}
                </p>
              </div>

              <!-- Speaker Button #2: Đọc CÂU VÍ DỤ -->
              <button
                data-action="speak-example"
                data-word-id="${escapeHtml(item.id)}"
                class="shrink-0 w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-300 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition flex items-center justify-center"
                title="Đọc câu ví dụ"
                aria-label="Đọc câu ví dụ của từ ${escapeHtml(item.word)}"
              >
                <span data-speaker-icon>${SPEAKER_SVG}</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Card Footer: Mastered Toggle Button -->
        <div class="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800/90 flex items-center justify-between gap-2">
          <span class="text-[11px] font-medium text-slate-400 dark:text-slate-500">
            ${state.hideMeaning ? 'Chạm vào phần mờ để xem nghĩa' : 'Bấm loa để luyện nghe & nhại theo'}
          </span>

          <button
            data-action="toggle-mastered"
            data-word-id="${escapeHtml(item.id)}"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              isMastered
                ? 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-sm shadow-emerald-500/25 animate-pop'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-emerald-50 hover:text-emerald-700 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-300'
            }"
          >
            ${CHECK_SVG}
            <span>${isMastered ? 'Đã thuộc' : 'Đánh dấu thuộc'}</span>
          </button>
        </div>
      </article>
    `;
  }

  function renderSmartCardsView() {
    const topic = getActiveTopic();
    const words = getFilteredTopicWords(topic);

    if (!words.length) {
      dom.learningArea.innerHTML = `
        <div class="rounded-3xl bg-white/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 p-10 text-center animate-fade-slide">
          <div class="text-4xl mb-3">${state.filter === 'unmastered' ? '🎉' : '📚'}</div>
          <h3 class="font-display font-bold text-lg text-slate-900 dark:text-white">
            ${
              state.filter === 'unmastered'
                ? 'Tuyệt vời! Bạn đã thuộc hết tất cả từ trong chủ đề này!'
                : 'Chưa có từ vựng nào trong bộ lọc này.'
            }
          </h3>
          <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
            ${
              state.filter === 'unmastered'
                ? 'Thử chế độ Mini Quiz để kiểm tra lại trí nhớ hoặc chuyển sang chủ đề tiếp theo nhé.'
                : 'Hãy chuyển về bộ lọc "Tất cả" để xem đầy đủ danh sách từ vựng.'
            }
          </p>
          <div class="mt-5 flex justify-center gap-2.5">
            <button
              data-action="set-filter"
              data-filter="all"
              class="px-4 py-2 rounded-xl text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition shadow-sm"
            >
              Xem tất cả từ
            </button>
            ${
              state.filter === 'unmastered'
                ? `<button data-action="switch-mode" data-mode="quiz" class="px-4 py-2 rounded-xl text-sm font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition shadow-sm">Làm Mini Quiz ngay</button>`
                : ''
            }
          </div>
        </div>
      `;
      return;
    }

    dom.learningArea.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 animate-fade-slide">
        ${words.map((w) => renderSmartCardHtml(w, false)).join('')}
      </div>
    `;
  }

  // ==========================================================================
  // 11. RENDERING: 3D FLASHCARD MODE
  // ==========================================================================
  function syncFlashcardDeck(shuffle = false) {
    const topic = getActiveTopic();
    const words = getFilteredTopicWords(topic);
    let ids = words.map((w) => w.id);
    if (shuffle) ids = shuffleArray(ids);
    state.flashcardDeck = ids;
    if (state.flashcardIndex >= state.flashcardDeck.length) {
      state.flashcardIndex = 0;
    }
    state.flashcardFlipped = false;
  }

  function renderFlashcardView() {
    if (!state.flashcardDeck.length) {
      dom.learningArea.innerHTML = `
        <div class="rounded-3xl bg-white/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 p-10 text-center animate-fade-slide">
          <div class="text-4xl mb-3">🃏</div>
          <h3 class="font-display font-bold text-lg text-slate-900 dark:text-white">
            Không có thẻ Flashcard nào trong bộ lọc hiện tại
          </h3>
          <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Hãy chuyển sang bộ lọc "Tất cả" để ôn tập toàn bộ thẻ của chủ đề này.
          </p>
          <button
            data-action="set-filter"
            data-filter="all"
            class="mt-5 px-4 py-2 rounded-xl text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition"
          >
            Xem tất cả thẻ
          </button>
        </div>
      `;
      return;
    }

    const currentId = state.flashcardDeck[state.flashcardIndex];
    const item = WORD_MAP.get(currentId);
    if (!item) return;

    const isMastered = state.mastered.has(item.id);
    const total = state.flashcardDeck.length;
    const progressPct = Math.round(((state.flashcardIndex + 1) / total) * 100);

    dom.learningArea.innerHTML = `
      <div class="max-w-2xl mx-auto animate-fade-slide">
        <!-- Flashcard Top Progress & Shuffle -->
        <div class="flex items-center justify-between gap-3 mb-4">
          <div class="flex items-center gap-3 flex-1">
            <span class="text-sm font-bold text-slate-700 dark:text-slate-200">
              Thẻ ${state.flashcardIndex + 1} / ${total}
            </span>
            <div class="flex-1 max-w-xs h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div class="h-full rounded-full bg-indigo-600 transition-all duration-300" style="width: ${progressPct}%"></div>
            </div>
          </div>

          <button
            data-action="fc-shuffle"
            class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition flex items-center gap-1.5 shadow-sm"
            title="Xáo trộn thứ tự thẻ"
          >
            <span>🔀</span><span>Xáo trộn</span>
          </button>
        </div>

        <!-- 3D Flip Card Scene -->
        <div class="flashcard-scene">
          <div
            id="flashcardInner"
            data-action="fc-flip"
            class="flashcard-inner cursor-pointer ${state.flashcardFlipped ? 'is-flipped' : ''}"
          >
            <!-- FRONT FACE: English Word, POS, IPA, Word Audio -->
            <div class="flashcard-face bg-white dark:bg-slate-900 border-2 ${
              isMastered
                ? 'border-emerald-300 dark:border-emerald-500/40'
                : 'border-slate-200/90 dark:border-slate-800'
            } shadow-lg shadow-slate-900/5 p-6 sm:p-8 flex flex-col justify-between">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Mặt trước • Từ vựng
                </span>
                ${
                  isMastered
                    ? '<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">✓ Đã thuộc</span>'
                    : '<span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">Chưa thuộc</span>'
                }
              </div>

              <div class="text-center my-6">
                <div class="mb-3">${getPosBadgeHtml(item.pos)}</div>
                <h3 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-slate-900 dark:text-white">
                  ${escapeHtml(item.word)}
                </h3>
                <p class="mt-3 text-lg font-medium text-slate-400 dark:text-slate-400">
                  ${escapeHtml(item.ipa)}
                </p>

                <!-- Speaker Button #1: Read Word -->
                <div class="mt-6 flex justify-center">
                  <button
                    data-action="speak-word"
                    data-word-id="${escapeHtml(item.id)}"
                    class="px-5 py-2.5 rounded-2xl border border-indigo-200 dark:border-indigo-500/35 bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-600 hover:text-white transition font-bold text-sm inline-flex items-center gap-2 shadow-sm"
                  >
                    <span data-speaker-icon>${SPEAKER_SVG}</span>
                    <span>Nghe phát âm từ</span>
                  </button>
                </div>
              </div>

              <div class="text-center text-xs font-medium text-slate-400 dark:text-slate-500">
                Nhấn vào thẻ hoặc phím <kbd class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold">Space</kbd> để lật xem nghĩa
              </div>
            </div>

            <!-- BACK FACE: Vietnamese Meaning, Example Sentence + Translation, Example Audio -->
            <div class="flashcard-face flashcard-back bg-gradient-to-br from-indigo-50/70 via-white to-emerald-50/60 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/50 border-2 border-indigo-300/80 dark:border-indigo-500/40 shadow-lg shadow-indigo-500/10 p-6 sm:p-8 flex flex-col justify-between">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider text-indigo-500 dark:text-indigo-400">
                  Mặt sau • Nghĩa & Ví dụ
                </span>
                <span class="text-sm font-bold text-slate-500 dark:text-slate-400">
                  ${escapeHtml(item.word)} (${escapeHtml(item.pos)})
                </span>
              </div>

              <div class="my-4 text-center">
                <p class="font-display font-extrabold text-2xl sm:text-3xl text-indigo-700 dark:text-indigo-300">
                  ${escapeHtml(item.meaning)}
                </p>

                <div class="mt-5 p-4 rounded-2xl bg-white/90 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/70 text-left">
                  <div class="flex items-start justify-between gap-3">
                    <div>
                      <p class="text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
                        "${escapeHtml(item.example)}"
                      </p>
                      <p class="mt-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                        → ${escapeHtml(item.exampleVi)}
                      </p>
                    </div>
                    <!-- Speaker Button #2: Read Example Sentence -->
                    <button
                      data-action="speak-example"
                      data-word-id="${escapeHtml(item.id)}"
                      class="shrink-0 w-9 h-9 rounded-xl border border-indigo-100 dark:border-indigo-500/30 bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-600 hover:text-white transition flex items-center justify-center"
                      title="Đọc câu ví dụ"
                    >
                      <span data-speaker-icon>${SPEAKER_SVG}</span>
                    </button>
                  </div>
                </div>
              </div>

              <div class="text-center text-xs font-medium text-slate-400 dark:text-slate-500">
                Nhấn vào thẻ để quay lại mặt trước
              </div>
            </div>
          </div>
        </div>

        <!-- Flashcard Navigation & Mastered Controls -->
        <div class="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button
            data-action="fc-prev"
            class="px-4 py-2.5 rounded-xl text-sm font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400 hover:text-indigo-600 transition shadow-sm flex items-center gap-1.5"
          >
            <span>←</span><span>Thẻ trước</span>
          </button>

          <button
            data-action="toggle-mastered"
            data-word-id="${escapeHtml(item.id)}"
            class="px-5 py-2.5 rounded-xl text-sm font-bold transition shadow-sm inline-flex items-center gap-2 ${
              isMastered
                ? 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-emerald-500/25'
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-500/25'
            }"
          >
            ${CHECK_SVG}
            <span>${isMastered ? 'Đã thuộc từ này' : 'Đánh dấu đã thuộc'}</span>
          </button>

          <button
            data-action="fc-next"
            class="px-4 py-2.5 rounded-xl text-sm font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400 hover:text-indigo-600 transition shadow-sm flex items-center gap-1.5"
          >
            <span>Thẻ tiếp</span><span>→</span>
          </button>
        </div>

        <!-- Keyboard Shortcuts Hint -->
        <p class="mt-4 text-center text-xs text-slate-400 dark:text-slate-500 hidden sm:block">
          Phím tắt: <strong>Space</strong> Lật thẻ • <strong>← / →</strong> Chuyển thẻ • <strong>S</strong> Phát âm • <strong>M</strong> Đánh dấu thuộc
        </p>
      </div>
    `;
  }

  // ==========================================================================
  // 12. RENDERING: MINI QUIZ MODE
  // ==========================================================================
  function startTopicQuiz(quizMode = state.quizMode) {
    const topic = getActiveTopic();
    if (!topic || !topic.words.length) return;

    state.quizMode = quizMode;
    const pool = shuffleArray(topic.words).slice(0, Math.min(10, topic.words.length));

    state.quizQuestions = pool.map((targetWord) => {
      // Pick 3 distractors from the same topic first; fill from all words if needed
      const sameTopicDistractors = shuffleArray(
        topic.words.filter((w) => w.id !== targetWord.id)
      ).slice(0, 3);

      const distractors = [...sameTopicDistractors];
      if (distractors.length < 3) {
        const extra = shuffleArray(
          ALL_WORDS.filter(
            (w) => w.id !== targetWord.id && !distractors.some((d) => d.id === w.id)
          )
        ).slice(0, 3 - distractors.length);
        distractors.push(...extra);
      }

      return {
        target: targetWord,
        options: shuffleArray([targetWord, ...distractors])
      };
    });

    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizAnswered = false;
    state.quizSelectedId = null;
    state.quizCorrectIds = [];
    state.quizMissedIds = [];
    state.quizFinished = false;
  }

  function renderQuizView() {
    if (!state.quizQuestions.length) {
      startTopicQuiz(state.quizMode);
    }

    const total = state.quizQuestions.length;

    // Quiz Mode Selector Header
    const quizModeSelectorHtml = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div class="inline-flex p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          ${[
            { id: 'en-vi', label: 'Anh → Việt' },
            { id: 'vi-en', label: 'Việt → Anh' },
            { id: 'listen', label: '🎧 Nghe → Chọn từ' }
          ]
            .map(
              (m) => `
            <button
              data-action="quiz-change-mode"
              data-quiz-mode="${m.id}"
              class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                state.quizMode === m.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }"
            >
              ${m.label}
            </button>
          `
            )
            .join('')}
        </div>

        <button
          data-action="quiz-restart"
          class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition"
        >
          ↻ Tạo đề mới
        </button>
      </div>
    `;

    // Completion Screen
    if (state.quizFinished) {
      const pct = Math.round((state.quizScore / total) * 100);
      const unmasteredCorrect = state.quizCorrectIds.filter((id) => !state.mastered.has(id));
      const emoji = pct >= 90 ? '🏆' : pct >= 70 ? '🎉' : pct >= 50 ? '💪' : '📖';

      dom.learningArea.innerHTML = `
        <div class="max-w-2xl mx-auto animate-fade-slide">
          ${quizModeSelectorHtml}
          <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/85 dark:border-slate-800 p-7 sm:p-8 text-center shadow-sm">
            <div class="text-5xl mb-3">${emoji}</div>
            <h3 class="font-display font-extrabold text-2xl text-slate-900 dark:text-white">
              Hoàn thành Mini Quiz!
            </h3>
            <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Bạn trả lời đúng <strong class="text-emerald-600 dark:text-emerald-400">${state.quizScore} / ${total}</strong> câu (${pct}%)
            </p>

            <div class="mt-5 max-w-sm mx-auto h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-500 ${
                  pct >= 70 ? 'bg-emerald-500' : 'bg-indigo-500'
                }"
                style="width: ${pct}%"
              ></div>
            </div>

            ${
              unmasteredCorrect.length
                ? `
              <div class="mt-6">
                <button
                  data-action="quiz-mark-correct-mastered"
                  class="px-5 py-2.5 rounded-xl text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-500/25 transition"
                >
                  ✓ Đánh dấu ${unmasteredCorrect.length} từ trả lời đúng là "Đã thuộc"
                </button>
              </div>
            `
                : ''
            }

            ${
              state.quizMissedIds.length
                ? `
              <div class="mt-6 text-left p-4 rounded-2xl bg-rose-50/70 dark:bg-rose-500/10 border border-rose-200/70 dark:border-rose-500/20">
                <h4 class="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-2.5">
                  Các từ cần ôn lại (${state.quizMissedIds.length})
                </h4>
                <div class="space-y-2">
                  ${state.quizMissedIds
                    .map((id) => {
                      const w = WORD_MAP.get(id);
                      if (!w) return '';
                      return `
                        <div class="flex items-center justify-between gap-2 text-sm">
                          <div>
                            <span class="font-bold text-slate-900 dark:text-white">${escapeHtml(w.word)}</span>
                            <span class="text-xs text-slate-400 ml-1">${escapeHtml(w.ipa)}</span>
                            <span class="text-slate-600 dark:text-slate-300"> — ${escapeHtml(w.meaning)}</span>
                          </div>
                          <button
                            data-action="speak-word"
                            data-word-id="${escapeHtml(w.id)}"
                            class="shrink-0 w-7 h-7 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-indigo-600 dark:text-indigo-400 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition"
                          >
                            <span data-speaker-icon>${SPEAKER_SVG}</span>
                          </button>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            `
                : ''
            }

            <div class="mt-6 flex flex-wrap justify-center gap-3">
              <button
                data-action="quiz-restart"
                class="px-5 py-2.5 rounded-xl text-sm font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition shadow-sm"
              >
                Làm lại bài Quiz
              </button>
              <button
                data-action="switch-mode"
                data-mode="cards"
                class="px-5 py-2.5 rounded-xl text-sm font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
              >
                Quay về Thẻ từ vựng
              </button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    // Active Question Screen
    const currentQ = state.quizQuestions[state.quizIndex];
    const target = currentQ.target;
    const progressPct = Math.round(((state.quizIndex + 1) / total) * 100);

    let promptHtml = '';
    if (state.quizMode === 'en-vi') {
      promptHtml = `
        <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Chọn nghĩa tiếng Việt đúng cho từ sau:</span>
        <div class="mt-3 flex items-center justify-center gap-3">
          <h3 class="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white">
            ${escapeHtml(target.word)}
          </h3>
          <button
            data-action="speak-word"
            data-word-id="${escapeHtml(target.id)}"
            class="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30 hover:bg-indigo-600 hover:text-white transition flex items-center justify-center"
            title="Nghe phát âm"
          >
            <span data-speaker-icon>${SPEAKER_SVG}</span>
          </button>
        </div>
        <div class="mt-2 flex items-center justify-center gap-2">
          ${getPosBadgeHtml(target.pos)}
          <span class="text-sm text-slate-400 font-medium">${escapeHtml(target.ipa)}</span>
        </div>
      `;
    } else if (state.quizMode === 'vi-en') {
      promptHtml = `
        <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Chọn từ tiếng Anh tương ứng với nghĩa:</span>
        <h3 class="mt-3 font-display font-extrabold text-2xl sm:text-3xl text-indigo-700 dark:text-indigo-300">
          "${escapeHtml(target.meaning)}"
        </h3>
        <div class="mt-2">${getPosBadgeHtml(target.pos)}</div>
      `;
    } else {
      promptHtml = `
        <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Bấm nút loa để nghe và chọn từ bạn nghe được:</span>
        <div class="mt-4 flex justify-center">
          <button
            id="quizListenBtn"
            data-action="speak-word"
            data-word-id="${escapeHtml(target.id)}"
            class="px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base inline-flex items-center gap-2.5 shadow-md shadow-indigo-500/25 transition"
          >
            <span data-speaker-icon>${SPEAKER_SVG}</span>
            <span>Nghe phát âm</span>
          </button>
        </div>
        <p class="mt-2.5 text-xs text-slate-400">Bạn có thể bấm nghe lại nhiều lần hoặc đổi tốc độ 0.7x ở góc trên</p>
      `;
    }

    const optionLabels = ['A', 'B', 'C', 'D'];

    dom.learningArea.innerHTML = `
      <div class="max-w-2xl mx-auto animate-fade-slide">
        ${quizModeSelectorHtml}

        <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/85 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
          <!-- Quiz Progress -->
          <div class="flex items-center justify-between text-xs font-bold mb-2">
            <span class="text-slate-500 dark:text-slate-400">Câu hỏi ${state.quizIndex + 1} / ${total}</span>
            <span class="text-emerald-600 dark:text-emerald-400">Điểm: ${state.quizScore}</span>
          </div>
          <div class="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden mb-6">
            <div class="h-full rounded-full bg-indigo-600 transition-all duration-300" style="width: ${progressPct}%"></div>
          </div>

          <!-- Question Prompt -->
          <div class="text-center pb-6 border-b border-slate-100 dark:border-slate-800">
            ${promptHtml}
          </div>

          <!-- Answer Options -->
          <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${currentQ.options
              .map((opt, idx) => {
                const isCorrect = opt.id === target.id;
                const isSelected = opt.id === state.quizSelectedId;

                let btnClass =
                  'bg-slate-50/80 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 hover:border-indigo-400 hover:bg-indigo-50/60 dark:hover:bg-indigo-500/10 text-slate-800 dark:text-slate-100';

                if (state.quizAnswered) {
                  if (isCorrect) {
                    btnClass =
                      'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-500 text-emerald-800 dark:text-emerald-200 ring-1 ring-emerald-500/30';
                  } else if (isSelected && !isCorrect) {
                    btnClass =
                      'bg-rose-50 dark:bg-rose-500/15 border-rose-500 text-rose-800 dark:text-rose-200 animate-shake';
                  } else {
                    btnClass =
                      'bg-slate-50/40 dark:bg-slate-800/30 border-slate-200/60 dark:border-slate-800 text-slate-400 dark:text-slate-500 opacity-65';
                  }
                }

                const primaryText =
                  state.quizMode === 'en-vi' ? opt.meaning : opt.word;
                const secondaryText =
                  state.quizMode === 'listen' && state.quizAnswered
                    ? opt.meaning
                    : state.quizMode === 'vi-en' && state.quizAnswered
                    ? opt.ipa
                    : '';

                return `
                  <button
                    data-action="quiz-answer"
                    data-option-id="${escapeHtml(opt.id)}"
                    ${state.quizAnswered ? 'disabled' : ''}
                    class="text-left p-4 rounded-2xl border-2 transition flex items-start gap-3 ${btnClass}"
                  >
                    <span class="w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-xs font-extrabold ${
                      state.quizAnswered && isCorrect
                        ? 'bg-emerald-500 text-white'
                        : state.quizAnswered && isSelected && !isCorrect
                        ? 'bg-rose-500 text-white'
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-500'
                    }">
                      ${optionLabels[idx]}
                    </span>
                    <div class="min-w-0">
                      <div class="font-bold text-sm sm:text-base leading-snug">${escapeHtml(primaryText)}</div>
                      ${
                        secondaryText
                          ? `<div class="text-xs opacity-75 mt-0.5">${escapeHtml(secondaryText)}</div>`
                          : ''
                      }
                    </div>
                  </button>
                `;
              })
              .join('')}
          </div>

          <!-- Feedback & Example Box after answering -->
          ${
            state.quizAnswered
              ? `
            <div class="mt-6 p-4 rounded-2xl border ${
              state.quizSelectedId === target.id
                ? 'bg-emerald-50/70 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30'
                : 'bg-rose-50/70 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/30'
            } animate-fade-slide">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="font-bold text-sm ${
                  state.quizSelectedId === target.id
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-rose-700 dark:text-rose-300'
                }">
                  ${
                    state.quizSelectedId === target.id
                      ? '✓ Chính xác!'
                      : `✗ Chưa đúng — Đáp án là "${escapeHtml(target.word)}" (${escapeHtml(target.meaning)})`
                  }
                </div>
                <button
                  data-action="speak-example"
                  data-word-id="${escapeHtml(target.id)}"
                  class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-600 hover:text-white transition inline-flex items-center gap-1.5"
                >
                  <span data-speaker-icon>${SPEAKER_SVG}</span>
                  <span>Nghe câu ví dụ</span>
                </button>
              </div>
              <p class="mt-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-medium">
                "${escapeHtml(target.example)}"
              </p>
              <p class="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                → ${escapeHtml(target.exampleVi)}
              </p>

              <div class="mt-4 flex justify-end">
                <button
                  data-action="quiz-next"
                  class="px-5 py-2 rounded-xl text-sm font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition shadow-sm"
                >
                  ${state.quizIndex + 1 < total ? 'Câu tiếp theo →' : 'Xem kết quả →'}
                </button>
              </div>
            </div>
          `
              : ''
          }
        </div>
      </div>
    `;

    // Auto-speak in listening quiz mode when a new unanswered question appears
    if (state.quizMode === 'listen' && !state.quizAnswered) {
      const listenBtn = document.getElementById('quizListenBtn');
      setTimeout(() => {
        if (state.mode === 'quiz' && state.quizMode === 'listen' && !state.quizAnswered) {
          tts.speak(target.word, listenBtn);
        }
      }, 180);
    }
  }

  // ==========================================================================
  // 13. GLOBAL WORD SEARCH VIEW
  // ==========================================================================
  function searchAllWords(rawQuery) {
    const q = normalizeText(rawQuery);
    if (!q) return [];
    return ALL_WORDS.filter(
      (item) =>
        normalizeText(item.word).includes(q) ||
        normalizeText(item.meaning).includes(q) ||
        normalizeText(item.example).includes(q) ||
        normalizeText(item.exampleVi).includes(q)
    );
  }

  function renderGlobalSearchResults() {
    const results = searchAllWords(state.globalSearch);
    if (!results.length) {
      dom.learningArea.innerHTML = `
        <div class="rounded-3xl bg-white/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 p-10 text-center animate-fade-slide">
          <div class="text-4xl mb-3">🔍</div>
          <h3 class="font-display font-bold text-lg text-slate-900 dark:text-white">
            Không tìm thấy từ vựng nào khớp với "${escapeHtml(state.globalSearch.trim())}"
          </h3>
          <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Hãy thử tìm bằng từ tiếng Anh hoặc nghĩa tiếng Việt ngắn gọn hơn (VD: "family", "du lịch", "lương").
          </p>
        </div>
      `;
      return;
    }

    dom.learningArea.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 animate-fade-slide">
        ${results.map((w) => renderSmartCardHtml(w, true)).join('')}
      </div>
    `;
  }

  // ==========================================================================
  // 14. MASTER RENDER ORCHESTRATOR
  // ==========================================================================
  function renderApp() {
    renderGlobalProgress();
    renderSidebarTopics();
    renderTopicHero();

    if (state.globalSearch.trim()) {
      renderGlobalSearchResults();
      return;
    }

    if (state.mode === 'cards') {
      renderSmartCardsView();
    } else if (state.mode === 'flashcards') {
      renderFlashcardView();
    } else if (state.mode === 'quiz') {
      renderQuizView();
    }
  }

  // ==========================================================================
  // 15. USER ACTIONS & EVENT HANDLERS
  // ==========================================================================
  function openMobileSidebar() {
    dom.sidebar.classList.remove('-translate-x-full');
    dom.sidebarOverlay.classList.remove('hidden');
  }

  function closeMobileSidebar() {
    dom.sidebar.classList.add('-translate-x-full');
    dom.sidebarOverlay.classList.add('hidden');
  }

  function selectTopic(topicId) {
    tts.stop();
    state.activeTopicId = topicId;
    state.globalSearch = '';
    dom.globalWordSearch.value = '';
    dom.clearWordSearchBtn.classList.add('hidden');
    state.filter = 'all';
    state.flashcardIndex = 0;
    state.flashcardFlipped = false;
    syncFlashcardDeck(false);
    if (state.mode === 'quiz') {
      startTopicQuiz(state.quizMode);
    }
    savePrefs();
    closeMobileSidebar();
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function toggleMastered(wordId) {
    const wordObj = WORD_MAP.get(wordId);
    if (!wordObj) return;

    if (state.mastered.has(wordId)) {
      state.mastered.delete(wordId);
      showToast(`Đã bỏ đánh dấu "${wordObj.word}"`, 'info');
    } else {
      state.mastered.add(wordId);
      // Check if topic just reached 100%
      const topic = TOPICS.find((t) => t.id === wordObj._topicId);
      const stats = topic ? getTopicStats(topic) : null;
      if (stats && stats.total > 0 && stats.masteredCount === stats.total) {
        showToast(`🎉 Chúc mừng! Bạn đã thuộc 100% chủ đề "${topic.titleVi}"!`, 'success');
      } else {
        showToast(`✓ Đã thuộc "${wordObj.word}"`, 'success');
      }
    }

    saveMastered();

    // Keep flashcard deck consistent if user is filtering by mastered/unmastered
    if (state.mode === 'flashcards' && state.filter !== 'all') {
      syncFlashcardDeck(false);
    }
    renderApp();
  }

  // Delegated click handler for dynamic content (Sidebar + Hero + Learning Area)
  document.addEventListener('click', (e) => {
    const targetEl = e.target.closest('[data-action]');
    if (!targetEl) return;

    const action = targetEl.dataset.action;

    // Prevent flashcard flip when clicking inner speaker or mastered button
    if (action === 'speak-word' || action === 'speak-example') {
      e.stopPropagation();
      const wordObj = WORD_MAP.get(targetEl.dataset.wordId);
      if (!wordObj) return;
      const textToRead = action === 'speak-word' ? wordObj.word : wordObj.example;
      tts.speak(textToRead, targetEl);
      return;
    }

    if (action === 'toggle-mastered') {
      e.stopPropagation();
      toggleMastered(targetEl.dataset.wordId);
      return;
    }

    if (action === 'peek-meaning') {
      if (state.hideMeaning) {
        targetEl.classList.toggle('peeked');
      }
      return;
    }

    if (action === 'select-topic' || action === 'jump-to-topic') {
      selectTopic(targetEl.dataset.topicId);
      return;
    }

    if (action === 'clear-global-search') {
      state.globalSearch = '';
      dom.globalWordSearch.value = '';
      dom.clearWordSearchBtn.classList.add('hidden');
      renderApp();
      return;
    }

    if (action === 'switch-mode') {
      tts.stop();
      const newMode = targetEl.dataset.mode;
      state.mode = newMode;
      if (newMode === 'flashcards') {
        syncFlashcardDeck(false);
      } else if (newMode === 'quiz') {
        startTopicQuiz(state.quizMode);
      }
      renderApp();
      return;
    }

    if (action === 'set-filter') {
      state.filter = targetEl.dataset.filter;
      state.flashcardIndex = 0;
      syncFlashcardDeck(false);
      renderApp();
      return;
    }

    // Flashcard controls
    if (action === 'fc-flip') {
      state.flashcardFlipped = !state.flashcardFlipped;
      const inner = document.getElementById('flashcardInner');
      if (inner) inner.classList.toggle('is-flipped', state.flashcardFlipped);
      return;
    }

    if (action === 'fc-prev') {
      tts.stop();
      const len = state.flashcardDeck.length;
      if (!len) return;
      state.flashcardIndex = (state.flashcardIndex - 1 + len) % len;
      state.flashcardFlipped = false;
      renderFlashcardView();
      return;
    }

    if (action === 'fc-next') {
      tts.stop();
      const len = state.flashcardDeck.length;
      if (!len) return;
      state.flashcardIndex = (state.flashcardIndex + 1) % len;
      state.flashcardFlipped = false;
      renderFlashcardView();
      return;
    }

    if (action === 'fc-shuffle') {
      tts.stop();
      syncFlashcardDeck(true);
      showToast('🔀 Đã xáo trộn bộ thẻ Flashcard', 'info');
      renderFlashcardView();
      return;
    }

    // Quiz controls
    if (action === 'quiz-change-mode') {
      tts.stop();
      startTopicQuiz(targetEl.dataset.quizMode);
      renderQuizView();
      return;
    }

    if (action === 'quiz-restart') {
      tts.stop();
      startTopicQuiz(state.quizMode);
      renderQuizView();
      return;
    }

    if (action === 'quiz-answer') {
      if (state.quizAnswered) return;
      const optId = targetEl.dataset.optionId;
      const currentQ = state.quizQuestions[state.quizIndex];
      state.quizAnswered = true;
      state.quizSelectedId = optId;

      if (optId === currentQ.target.id) {
        state.quizScore++;
        state.quizCorrectIds.push(currentQ.target.id);
      } else {
        state.quizMissedIds.push(currentQ.target.id);
      }
      renderQuizView();
      return;
    }

    if (action === 'quiz-next') {
      tts.stop();
      if (state.quizIndex + 1 < state.quizQuestions.length) {
        state.quizIndex++;
        state.quizAnswered = false;
        state.quizSelectedId = null;
      } else {
        state.quizFinished = true;
      }
      renderQuizView();
      return;
    }

    if (action === 'quiz-mark-correct-mastered') {
      let newlyAdded = 0;
      state.quizCorrectIds.forEach((id) => {
        if (!state.mastered.has(id)) {
          state.mastered.add(id);
          newlyAdded++;
        }
      });
      saveMastered();
      showToast(`✓ Đã đánh dấu ${newlyAdded} từ là "Đã thuộc"!`, 'success');
      renderApp();
    }
  });

  // Topbar & Sidebar static event listeners
  dom.openSidebarBtn.addEventListener('click', openMobileSidebar);
  dom.closeSidebarBtn.addEventListener('click', closeMobileSidebar);
  dom.sidebarOverlay.addEventListener('click', closeMobileSidebar);

  // Topic search
  dom.topicSearchInput.addEventListener('input', (e) => {
    state.topicSearch = e.target.value;
    dom.clearTopicSearchBtn.classList.toggle('hidden', !state.topicSearch);
    renderSidebarTopics();
  });

  dom.clearTopicSearchBtn.addEventListener('click', () => {
    state.topicSearch = '';
    dom.topicSearchInput.value = '';
    dom.clearTopicSearchBtn.classList.add('hidden');
    renderSidebarTopics();
    dom.topicSearchInput.focus();
  });

  // Global word search
  dom.globalWordSearch.addEventListener('input', (e) => {
    state.globalSearch = e.target.value;
    dom.clearWordSearchBtn.classList.toggle('hidden', !state.globalSearch);
    renderApp();
  });

  dom.clearWordSearchBtn.addEventListener('click', () => {
    state.globalSearch = '';
    dom.globalWordSearch.value = '';
    dom.clearWordSearchBtn.classList.add('hidden');
    renderApp();
    dom.globalWordSearch.focus();
  });

  // Accent selection (US / UK)
  dom.accentBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.accent = btn.dataset.accent;
      savePrefs();
      syncTopbarControls();
      showToast(
        state.accent === 'en-US' ? '🇺🇸 Đã chuyển sang giọng Anh - Mỹ' : '🇬🇧 Đã chuyển sang giọng Anh - Anh',
        'info'
      );
    });
  });

  // Speech speed toggle (1.0x / 0.7x)
  dom.speedToggleBtn.addEventListener('click', () => {
    state.rate = state.rate === 1.0 ? 0.7 : 1.0;
    savePrefs();
    syncTopbarControls();
    showToast(
      state.rate === 0.7 ? '🐢 Tốc độ đọc chậm (0.7x) — Dễ nghe hơn' : '⚡ Tốc độ đọc bình thường (1.0x)',
      'info'
    );
  });

  // Hide/Show Vietnamese meanings toggle
  dom.toggleMeaningBtn.addEventListener('click', () => {
    state.hideMeaning = !state.hideMeaning;
    savePrefs();
    syncTopbarControls();
    renderApp();
    showToast(
      state.hideMeaning
        ? '🙈 Đã ẩn nghĩa tiếng Việt (chạm vào từ để hé xem)'
        : '👁️ Đã hiện lại toàn bộ nghĩa tiếng Việt',
      'info'
    );
  });

  // Dark / Light mode toggle
  dom.themeToggleBtn.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    savePrefs();
    applyTheme();
  });

  // Reset Progress Modal
  function openResetModal() {
    dom.resetModal.classList.remove('hidden');
    dom.resetModal.classList.add('flex');
  }

  function closeResetModal() {
    dom.resetModal.classList.add('hidden');
    dom.resetModal.classList.remove('flex');
  }

  dom.openResetModalBtn.addEventListener('click', openResetModal);
  dom.cancelResetBtn.addEventListener('click', closeResetModal);
  dom.resetModal.addEventListener('click', (e) => {
    if (e.target === dom.resetModal) closeResetModal();
  });

  dom.resetCurrentTopicBtn.addEventListener('click', () => {
    const topic = getActiveTopic();
    if (topic) {
      topic.words.forEach((w) => state.mastered.delete(w.id));
      saveMastered();
      showToast(`Đã đặt lại tiến độ chủ đề "${topic.titleVi}"`, 'warning');
    }
    closeResetModal();
    renderApp();
  });

  dom.resetAllProgressBtn.addEventListener('click', () => {
    state.mastered.clear();
    saveMastered();
    showToast('Đã xóa toàn bộ tiến độ học tập', 'warning');
    closeResetModal();
    renderApp();
  });

  // Keyboard shortcuts for Flashcards & Modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeResetModal();
      closeMobileSidebar();
      return;
    }

    // Skip shortcuts while typing in inputs
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (state.mode === 'flashcards' && !state.globalSearch.trim() && state.flashcardDeck.length) {
      if (e.code === 'Space') {
        e.preventDefault();
        state.flashcardFlipped = !state.flashcardFlipped;
        const inner = document.getElementById('flashcardInner');
        if (inner) inner.classList.toggle('is-flipped', state.flashcardFlipped);
      } else if (e.key === 'ArrowRight') {
        tts.stop();
        state.flashcardIndex = (state.flashcardIndex + 1) % state.flashcardDeck.length;
        state.flashcardFlipped = false;
        renderFlashcardView();
      } else if (e.key === 'ArrowLeft') {
        tts.stop();
        state.flashcardIndex =
          (state.flashcardIndex - 1 + state.flashcardDeck.length) % state.flashcardDeck.length;
        state.flashcardFlipped = false;
        renderFlashcardView();
      } else if (e.key.toLowerCase() === 's') {
        const currentWord = WORD_MAP.get(state.flashcardDeck[state.flashcardIndex]);
        if (currentWord) {
          tts.speak(state.flashcardFlipped ? currentWord.example : currentWord.word);
        }
      } else if (e.key.toLowerCase() === 'm') {
        const currentId = state.flashcardDeck[state.flashcardIndex];
        if (currentId) toggleMastered(currentId);
      }
    }
  });

  // ==========================================================================
  // 16. BOOTSTRAP APP
  // ==========================================================================
  tts.init();
  applyTheme();
  syncTopbarControls();
  syncFlashcardDeck(false);
  renderApp();
})();
