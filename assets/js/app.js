/**
 * Laravel Mastery KH — Interactive Documentation & Course Engine
 * Features: Hash routing, 3-part curriculum overview, progress persistence,
 * instant Ctrl+K search, multi-file code tabs, copy-to-clipboard, TOC scrollspy,
 * dark/light theme, font scaling, and interactive quizzes.
 */
(function () {
  'use strict';

  const STORAGE_KEYS = {
    completed: 'laravel_kh_completed_v1',
    theme: 'laravel_kh_theme_v1',
    fontSize: 'laravel_kh_fontsize_v1'
  };

  const state = {
    completed: new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.completed) || '[]')),
    theme: localStorage.getItem(STORAGE_KEYS.theme) || 'light',
    fontSize: parseInt(localStorage.getItem(STORAGE_KEYS.fontSize) || '16', 10),
    activeView: 'home', // 'home' | lesson.id
    tocObserver: null
  };

  // DOM References
  const els = {
    sidebar: document.getElementById('sidebar'),
    sidebarBackdrop: document.getElementById('sidebarBackdrop'),
    sidebarNav: document.getElementById('sidebarNav'),
    mainArea: document.getElementById('mainArea'),
    contentRoot: document.getElementById('contentRoot'),
    tocPanel: document.getElementById('tocPanel'),
    tocList: document.getElementById('tocList'),
    progressCountText: document.getElementById('progressCountText'),
    progressBarFill: document.getElementById('progressBarFill'),
    readingProgress: document.getElementById('readingProgress'),
    menuToggleBtn: document.getElementById('menuToggleBtn'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    themeIconSun: document.getElementById('themeIconSun'),
    themeIconMoon: document.getElementById('themeIconMoon'),
    fontDecBtn: document.getElementById('fontDecBtn'),
    fontIncBtn: document.getElementById('fontIncBtn'),
    openSearchBtn: document.getElementById('openSearchBtn'),
    closeSearchBtn: document.getElementById('closeSearchBtn'),
    searchModal: document.getElementById('searchModal'),
    searchInput: document.getElementById('searchInput'),
    searchResults: document.getElementById('searchResults')
  };

  function getParts() {
    return window.LARAVEL_COURSE.parts || [];
  }

  function getLessons() {
    return window.LARAVEL_COURSE.lessons || [];
  }

  function getLessonById(id) {
    return getLessons().find((l) => l.id === id);
  }

  function getPartById(partId) {
    return getParts().find((p) => p.id === partId);
  }

  /* ========================================================================
     Theme & Font Size Management
     ======================================================================== */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
    els.themeIconSun.style.display = theme === 'dark' ? 'block' : 'none';
    els.themeIconMoon.style.display = theme === 'dark' ? 'none' : 'block';
  }

  function applyFontSize(size) {
    const clamped = Math.max(14, Math.min(20, size));
    state.fontSize = clamped;
    document.documentElement.style.setProperty('--font-size-base', clamped + 'px');
    localStorage.setItem(STORAGE_KEYS.fontSize, String(clamped));
  }

  /* ========================================================================
     Progress Persistence
     ======================================================================== */
  function saveProgress() {
    localStorage.setItem(STORAGE_KEYS.completed, JSON.stringify([...state.completed]));
    updateProgressUI();
  }

  function updateProgressUI() {
    const total = getLessons().length;
    const done = state.completed.size;
    const pct = total ? Math.round((done / total) * 100) : 0;
    els.progressCountText.textContent = `${done} / ${total}`;
    els.progressBarFill.style.width = `${pct}%`;
  }

  function toggleLessonComplete(lessonId) {
    if (state.completed.has(lessonId)) {
      state.completed.delete(lessonId);
    } else {
      state.completed.add(lessonId);
    }
    saveProgress();
    renderSidebar();
    const btn = document.getElementById('completeLessonBtn');
    if (btn) {
      const isDone = state.completed.has(lessonId);
      btn.classList.toggle('is-done', isDone);
      btn.innerHTML = isDone
        ? '✓ បានរៀនចប់មេរៀននេះហើយ (Completed)'
        : '○ សម្គាល់ថាបានរៀនចប់ (Mark as Completed)';
    }
  }

  /* ========================================================================
     Sidebar Rendering
     ======================================================================== */
  function renderSidebar() {
    const parts = getParts();
    const lessons = getLessons();

    let html = `
      <button class="sidebar-home-btn ${state.activeView === 'home' ? 'active' : ''}" data-go="home">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
        <span>ទិដ្ឋភាពទូទៅនៃវគ្គសិក្សា</span>
      </button>
    `;

    parts.forEach((part, idx) => {
      const partLessons = lessons.filter((l) => l.partId === part.id);
      const dotClass = `p${idx + 1}`;
      html += `
        <div class="sidebar-part">
          <div class="sidebar-part-header">
            <span><span class="part-dot ${dotClass}"></span>${part.shortTitle}</span>
            <span>${partLessons.filter((l) => state.completed.has(l.id)).length}/${partLessons.length}</span>
          </div>
          <ul class="lesson-nav-list">
            ${partLessons
              .map((lesson) => {
                const isActive = state.activeView === lesson.id;
                const isDone = state.completed.has(lesson.id);
                const numLabel = isDone ? '✓' : String(lesson.number).padStart(2, '0');
                return `
                  <li>
                    <button class="lesson-nav-btn ${isActive ? 'active' : ''} ${isDone ? 'completed' : ''}" data-go="${lesson.id}">
                      <span class="lesson-num">${numLabel}</span>
                      <span class="lesson-nav-title">${lesson.shortTitle || lesson.title}</span>
                    </button>
                  </li>
                `;
              })
              .join('')}
          </ul>
        </div>
      `;
    });

    els.sidebarNav.innerHTML = html;

    els.sidebarNav.querySelectorAll('[data-go]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-go');
        navigateTo(target);
        closeMobileSidebar();
      });
    });

    updateProgressUI();
  }

  /* ========================================================================
     Code Block & Multi-File Tab Rendering Helpers
     ======================================================================== */
  function renderCodeBlock(block) {
    const highlighted = window.CodeHighlighter.highlight(block.code, block.lang);
    const encodedRaw = encodeURIComponent(block.code.trim());
    return `
      <div class="code-block">
        <div class="code-header">
          <div class="code-file-info">
            <div class="code-dots" aria-hidden="true"><span></span><span></span><span></span></div>
            <span class="code-filename">${window.CodeHighlighter.escapeHtml(block.filename || block.lang || 'code')}</span>
          </div>
          <div class="code-actions">
            <span class="code-lang-tag">${window.CodeHighlighter.escapeHtml(block.lang || 'text')}</span>
            <button class="copy-btn" data-copy="${encodedRaw}" type="button">ចម្លង Code</button>
          </div>
        </div>
        <pre class="code-pre"><code>${highlighted}</code></pre>
      </div>
    `;
  }

  function renderCodeTabs(tabs, groupId) {
    const firstRaw = encodeURIComponent(tabs[0].code.trim());
    return `
      <div class="code-tabs-group" data-tab-group="${groupId}">
        <div class="code-tabs-bar">
          <div class="code-tabs-list" role="tablist">
            ${tabs
              .map(
                (t, i) => `
              <button class="code-tab-btn ${i === 0 ? 'active' : ''}" role="tab" aria-selected="${i === 0}" data-tab-index="${i}" data-tab-copy="${encodeURIComponent(t.code.trim())}" type="button">
                ${window.CodeHighlighter.escapeHtml(t.label)}
              </button>`
              )
              .join('')}
          </div>
          <button class="copy-btn" data-copy="${firstRaw}" type="button">ចម្លង Code</button>
        </div>
        ${tabs
          .map(
            (t, i) => `
          <div class="code-tab-panel ${i === 0 ? 'active' : ''}" data-panel-index="${i}">
            <pre class="code-pre"><code>${window.CodeHighlighter.highlight(t.code, t.lang)}</code></pre>
          </div>`
          )
          .join('')}
      </div>
    `;
  }

  function bindInteractiveCodeBlocks(container) {
    // Copy buttons
    container.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const raw = decodeURIComponent(btn.getAttribute('data-copy') || '');
        const finishCopy = () => {
          btn.classList.add('copied');
          btn.textContent = '✓ បានចម្លង!';
          setTimeout(() => {
            btn.classList.remove('copied');
            btn.textContent = 'ចម្លង Code';
          }, 1800);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(raw).then(finishCopy).catch(() => fallbackCopy(raw, finishCopy));
        } else {
          fallbackCopy(raw, finishCopy);
        }
      });
    });

    // Multi-file code tabs
    container.querySelectorAll('.code-tabs-group').forEach((group) => {
      const tabBtns = group.querySelectorAll('.code-tab-btn');
      const panels = group.querySelectorAll('.code-tab-panel');
      const copyBtn = group.querySelector('.copy-btn');

      tabBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = btn.getAttribute('data-tab-index');
          tabBtns.forEach((b) => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
          });
          panels.forEach((p) => p.classList.remove('active'));
          btn.classList.add('active');
          btn.setAttribute('aria-selected', 'true');
          const activePanel = group.querySelector(`[data-panel-index="${idx}"]`);
          if (activePanel) activePanel.classList.add('active');
          if (copyBtn) copyBtn.setAttribute('data-copy', btn.getAttribute('data-tab-copy'));
        });
      });
    });
  }

  function fallbackCopy(text, onDone) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      onDone();
    } catch (e) {
      // ignore
    }
    document.body.removeChild(ta);
  }

  /* ========================================================================
     Home View Rendering
     ======================================================================== */
  function renderHome(scrollToPartId) {
    state.activeView = 'home';
    els.tocPanel.classList.add('hidden');
    els.mainArea.classList.add('full-width');
    els.contentRoot.classList.add('wide');

    const parts = getParts();
    const lessons = getLessons();
    const nextUnfinished = lessons.find((l) => !state.completed.has(l.id)) || lessons[0];
    const firstPart2 = lessons.find((l) => l.partId === 'part2');
    const firstPart3 = lessons.find((l) => l.partId === 'part3');

    const html = `
      <section class="hero-section">
        <div class="hero-eyebrow">LARAVEL 11+ COMPLETE KHMER CURRICULUM</div>
        <h1 class="hero-title">មេរៀន Laravel ពេញលេញជាភាសាខ្មែរ — ពីកម្រិតដំបូងរហូតដល់ Advanced</h1>
        <p class="hero-lead">
          វគ្គសិក្សាដែលរៀបចំឡើងតាមបែបគរុកោសល្យ និងបទពិសោធន៍អភិវឌ្ឍន៍ជាក់ស្តែង ដោយពន្យល់យ៉ាងលម្អិតងាយយល់ជាភាសាខ្មែរ រក្សាទុកពាក្យបច្ចេកទេសជាភាសាអង់គ្លេស (<code>Routing</code>, <code>Eloquent ORM</code>, <code>Middleware</code>, <code>Sanctum</code>) មាន Code ពណ៌ច្បាស់លាស់ ការពន្យល់កូដម្តងមួយបន្ទាត់ លំហាត់អនុវត្តផ្ទាល់ និងគម្រោងជាក់ស្តែងទាំង <strong>MVC</strong> និង <strong>RESTful API</strong>។
        </p>
        <div class="hero-actions">
          <button class="btn-primary" id="startLearningBtn" data-go="${nextUnfinished ? nextUnfinished.id : '01-introduction'}">
            ${state.completed.size > 0 ? 'បន្តការសិក្សា (Continue Learning)' : 'ចាប់ផ្តើមរៀនមេរៀនទី ១'} →
          </button>
          <button class="btn-secondary" id="jumpMvcBtn" data-go="${firstPart2 ? firstPart2.id : '08-controllers-mvc'}">
            ទៅផ្នែកទី ២: MVC Web
          </button>
          <button class="btn-secondary" id="jumpApiBtn" data-go="${firstPart3 ? firstPart3.id : '15-restful-api-intro'}">
            ទៅផ្នែកទី ៣: RESTful API
          </button>
        </div>

        <div class="stats-strip">
          <div class="stat-item">
            <div class="stat-value">៣ ផ្នែកធំ</div>
            <div class="stat-label">Foundations, MVC &amp; API</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">${lessons.length} មេរៀន</div>
            <div class="stat-label">ពី Beginner ដល់ Production</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">២ គម្រោងធំ</div>
            <div class="stat-label">គម្រោង MVC &amp; E-Commerce API</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">${Math.round((state.completed.size / Math.max(lessons.length, 1)) * 100)}%</div>
            <div class="stat-label">វឌ្ឍនភាពបច្ចុប្បន្ន (${state.completed.size}/${lessons.length})</div>
          </div>
        </div>
      </section>

      <section>
        <h2 class="section-heading">កម្មវិធីសិក្សាទាំង ៣ ផ្នែក (3-Part Learning Roadmap)</h2>
        <p class="section-sub">ចាប់ផ្តើមពីមូលដ្ឋានគ្រឹះ Laravel 11+ រួចបន្តទៅការបង្កើតកម្មវិធី Web តាមបែប MVC និងបញ្ចប់ដោយ RESTful API ព្រមទាំងបច្ចេកទេស Advanced សម្រាប់ Production។</p>

        <div class="tracks-grid">
          ${parts
            .map((part, idx) => {
              const pLessons = lessons.filter((l) => l.partId === part.id);
              const badgeCls = `p${idx + 1}`;
              return `
                <article class="track-section" id="track-${part.id}">
                  <div class="track-header">
                    <div>
                      <span class="track-badge ${badgeCls}">${part.badge}</span>
                      <h3 class="track-title">${part.title}</h3>
                      <p class="track-desc">${part.description}</p>
                    </div>
                  </div>
                  <div class="lesson-cards">
                    ${pLessons
                      .map((lesson) => {
                        const done = state.completed.has(lesson.id);
                        return `
                          <button class="lesson-card" data-go="${lesson.id}">
                            <div class="lesson-card-top">
                              <span class="lesson-card-num">${done ? '✓ ' : ''}មេរៀនទី ${String(lesson.number).padStart(2, '0')}</span>
                              <span class="lesson-card-level">${lesson.levelLabel} · ${lesson.duration}</span>
                            </div>
                            <h4 class="lesson-card-title">${lesson.title}</h4>
                            <p class="lesson-card-summary">${lesson.summary}</p>
                          </button>
                        `;
                      })
                      .join('')}
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>
      </section>
    `;

    els.contentRoot.innerHTML = html;

    els.contentRoot.querySelectorAll('[data-go]').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.getAttribute('data-go')));
    });

    updateHeaderActiveNav(scrollToPartId || 'home');
    renderSidebar();

    if (scrollToPartId && scrollToPartId !== 'home') {
      const targetEl = document.getElementById(`track-${scrollToPartId}`);
      if (targetEl) {
        setTimeout(() => targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  /* ========================================================================
     Lesson View Rendering
     ======================================================================== */
  function renderSectionContent(section, secIdx) {
    let html = `<h2 id="sec-${secIdx}">${section.heading}</h2>`;
    if (section.analogy) {
      html += `
        <div class="analogy-box">
          <div class="analogy-title">${section.analogy.title || 'ឧទាហរណ៍ប្រៀបធៀបក្នុងជីវិតពិត (Real-World Analogy)'}</div>
          <div>${section.analogy.body}</div>
        </div>
      `;
    }
    if (section.html) {
      html += section.html;
    }
    if (section.diagram) {
      html += `
        <div class="diagram-box">
          <div class="diagram-caption">${section.diagram.caption}</div>
          <div class="flow-row">
            ${section.diagram.steps
              .map(
                (st, i) => `
              ${i > 0 ? '<span class="flow-arrow" aria-hidden="true">→</span>' : ''}
              <div class="flow-node ${st.accent ? 'accent' : ''}">
                <strong>${st.title}</strong>
                <span>${st.sub || ''}</span>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      `;
    }
    if (section.codeBlocks) {
      section.codeBlocks.forEach((cb) => {
        html += renderCodeBlock(cb);
      });
    }
    if (section.codeTabs) {
      html += renderCodeTabs(section.codeTabs, `tabs-${secIdx}`);
    }
    if (section.walkthrough && section.walkthrough.length) {
      html += `
        <div class="walkthrough-box">
          <div class="walkthrough-title">ការពន្យល់កូដលម្អិត (Step-by-Step Code Walkthrough)</div>
          <ul class="walkthrough-list">
            ${section.walkthrough.map((w) => `<li>${w}</li>`).join('')}
          </ul>
        </div>
      `;
    }
    if (section.afterHtml) {
      html += section.afterHtml;
    }
    if (section.callout) {
      html += `
        <div class="callout ${section.callout.type || ''}">
          <div class="callout-title">${section.callout.title}</div>
          <div>${section.callout.body}</div>
        </div>
      `;
    }
    return html;
  }

  function renderPractice(practice) {
    if (!practice) return '';
    return `
      <section class="practice-section" id="sec-practice">
        <div class="practice-header">
          <h2 class="practice-title" style="border:none;margin:0;padding:0;">លំហាត់អនុវត្តផ្ទាល់ (Hands-On Practice)</h2>
          <span class="meta-pill level-intermediate">អនុវត្តដោយខ្លួនឯង</span>
        </div>
        <p style="margin:0 0 10px;color:var(--text-primary);">${practice.prompt}</p>
        ${
          practice.steps && practice.steps.length
            ? `<ol class="practice-steps">${practice.steps.map((s) => `<li>${s}</li>`).join('')}</ol>`
            : ''
        }
        ${
          practice.solution
            ? `
          <button class="solution-toggle" id="toggleSolutionBtn" type="button" aria-expanded="false">
            មើលចម្លើយណែនាំ (Show Solution)
          </button>
          <div class="solution-panel" id="solutionPanel">
            ${practice.solution.note ? `<p style="margin-top:0;">${practice.solution.note}</p>` : ''}
            ${practice.solution.code ? renderCodeBlock(practice.solution.code) : ''}
          </div>
        `
            : ''
        }
      </section>
    `;
  }

  function renderQuiz(quizList, lessonId) {
    if (!quizList || !quizList.length) return '';
    return `
      <section class="quiz-section" id="sec-quiz">
        <div class="quiz-header">
          <h2 class="quiz-title" style="border:none;margin:0;padding:0;">សំណួរត្រួតពិនិត្យការយល់ដឹង (Self-Check Quiz)</h2>
          <span class="meta-pill">${quizList.length} សំណួរ</span>
        </div>
        ${quizList
          .map(
            (q, qIdx) => `
          <div class="quiz-item" data-quiz-idx="${qIdx}">
            <p class="quiz-question">${qIdx + 1}. ${q.question}</p>
            <div class="quiz-options">
              ${q.options
                .map(
                  (opt, oIdx) => `
                <button class="quiz-opt" type="button" data-q="${qIdx}" data-o="${oIdx}" data-correct="${q.answer === oIdx}">
                  <span>${String.fromCharCode(65 + oIdx)}.</span>
                  <span>${opt}</span>
                </button>`
                )
                .join('')}
            </div>
            <div class="quiz-feedback" id="quiz-fb-${lessonId}-${qIdx}">${q.explanation}</div>
          </div>
        `
          )
          .join('')}
      </section>
    `;
  }

  function renderLesson(lessonId) {
    const lesson = getLessonById(lessonId);
    if (!lesson) {
      renderHome();
      return;
    }

    state.activeView = lesson.id;
    const part = getPartById(lesson.partId);
    const lessons = getLessons();
    const curIndex = lessons.findIndex((l) => l.id === lesson.id);
    const prevLesson = curIndex > 0 ? lessons[curIndex - 1] : null;
    const nextLesson = curIndex < lessons.length - 1 ? lessons[curIndex + 1] : null;
    const isDone = state.completed.has(lesson.id);

    els.tocPanel.classList.remove('hidden');
    els.mainArea.classList.remove('full-width');
    els.contentRoot.classList.remove('wide');

    const levelCls =
      lesson.level === 'beginner'
        ? 'level-beginner'
        : lesson.level === 'intermediate'
        ? 'level-intermediate'
        : 'level-advanced';

    const sectionsHtml = lesson.sections.map((sec, idx) => renderSectionContent(sec, idx)).join('');
    const practiceHtml = renderPractice(lesson.practice);
    const quizHtml = renderQuiz(lesson.quiz, lesson.id);

    els.contentRoot.innerHTML = `
      <article class="lesson-article">
        <header class="lesson-header">
          <div class="lesson-meta">
            <span class="meta-pill">${part ? part.badge : ''}</span>
            <span class="meta-pill ${levelCls}">${lesson.levelLabel}</span>
            <span class="meta-pill">រយៈពេលអាន ~${lesson.duration}</span>
          </div>
          <h1 class="lesson-title">មេរៀនទី ${String(lesson.number).padStart(2, '0')}: ${lesson.title}</h1>
          <p class="lesson-intro">${lesson.intro}</p>

          <div class="objectives-box">
            <div class="objectives-title">គោលបំណងនៃមេរៀន (Learning Objectives)</div>
            <ul class="objectives-list">
              ${lesson.objectives.map((o) => `<li>${o}</li>`).join('')}
            </ul>
          </div>
        </header>

        <div class="lesson-body">
          ${sectionsHtml}
        </div>

        ${practiceHtml}
        ${quizHtml}

        <div class="lesson-complete-bar">
          <div>
            <strong>បញ្ចប់មេរៀននេះហើយឬនៅ?</strong>
            <div style="font-size:0.84rem;color:var(--text-secondary);">ចុចប៊ូតុងខាងស្តាំដើម្បីរក្សាទុកវឌ្ឍនភាពការសិក្សារបស់អ្នក។</div>
          </div>
          <button class="complete-btn ${isDone ? 'is-done' : ''}" id="completeLessonBtn" type="button">
            ${isDone ? '✓ បានរៀនចប់មេរៀននេះហើយ (Completed)' : '○ សម្គាល់ថាបានរៀនចប់ (Mark as Completed)'}
          </button>
        </div>

        <nav class="lesson-pager" aria-label="ផ្លាស់ប្តូរមេរៀន">
          ${
            prevLesson
              ? `<button class="pager-btn prev" data-go="${prevLesson.id}">
                  <span class="pager-label">← មេរៀនមុន</span>
                  <span class="pager-title">${String(prevLesson.number).padStart(2, '0')}. ${prevLesson.shortTitle || prevLesson.title}</span>
                </button>`
              : `<button class="pager-btn prev" data-go="home">
                  <span class="pager-label">← ត្រឡប់ទៅ</span>
                  <span class="pager-title">ទំព័រដើមនៃវគ្គសិក្សា</span>
                </button>`
          }
          ${
            nextLesson
              ? `<button class="pager-btn next" data-go="${nextLesson.id}">
                  <span class="pager-label">មេរៀនបន្ទាប់ →</span>
                  <span class="pager-title">${String(nextLesson.number).padStart(2, '0')}. ${nextLesson.shortTitle || nextLesson.title}</span>
                </button>`
              : `<button class="pager-btn next" data-go="home">
                  <span class="pager-label">បញ្ចប់វគ្គសិក្សា →</span>
                  <span class="pager-title">ត្រឡប់ទៅទិដ្ឋភាពទូទៅ</span>
                </button>`
          }
        </nav>
      </article>
    `;

    // Bind code block copy & tabs
    bindInteractiveCodeBlocks(els.contentRoot);

    // Bind practice solution toggle
    const solToggle = document.getElementById('toggleSolutionBtn');
    const solPanel = document.getElementById('solutionPanel');
    if (solToggle && solPanel) {
      solToggle.addEventListener('click', () => {
        const isOpen = solPanel.classList.toggle('open');
        solToggle.setAttribute('aria-expanded', String(isOpen));
        solToggle.textContent = isOpen
          ? 'លាក់ចម្លើយណែនាំ (Hide Solution)'
          : 'មើលចម្លើយណែនាំ (Show Solution)';
      });
    }

    // Bind quiz interactions
    els.contentRoot.querySelectorAll('.quiz-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qIdx = btn.getAttribute('data-q');
        const isCorrect = btn.getAttribute('data-correct') === 'true';
        const item = btn.closest('.quiz-item');
        const allOpts = item.querySelectorAll('.quiz-opt');

        allOpts.forEach((o) => {
          o.disabled = true;
          if (o.getAttribute('data-correct') === 'true') {
            o.classList.add('correct');
          }
        });
        if (!isCorrect) {
          btn.classList.add('wrong');
        }
        const fb = document.getElementById(`quiz-fb-${lesson.id}-${qIdx}`);
        if (fb) fb.classList.add('show');
      });
    });

    // Bind complete button
    const completeBtn = document.getElementById('completeLessonBtn');
    if (completeBtn) {
      completeBtn.addEventListener('click', () => toggleLessonComplete(lesson.id));
    }

    // Bind pager
    els.contentRoot.querySelectorAll('[data-go]').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.getAttribute('data-go')));
    });

    buildTOC(lesson);
    updateHeaderActiveNav(lesson.partId);
    renderSidebar();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  /* ========================================================================
     Right-Side Table of Contents & Scrollspy
     ======================================================================== */
  function buildTOC(lesson) {
    if (state.tocObserver) {
      state.tocObserver.disconnect();
    }

    const items = lesson.sections.map((s, idx) => ({
      id: `sec-${idx}`,
      label: s.heading
    }));
    if (lesson.practice) {
      items.push({ id: 'sec-practice', label: 'លំហាត់អនុវត្តផ្ទាល់ (Practice)' });
    }
    if (lesson.quiz && lesson.quiz.length) {
      items.push({ id: 'sec-quiz', label: 'សំណួរត្រួតពិនិត្យ (Quiz)' });
    }

    els.tocList.innerHTML = items
      .map(
        (it, i) => `
      <li>
        <a href="#${it.id}" class="toc-link ${i === 0 ? 'active' : ''}" data-toc-id="${it.id}">${it.label}</a>
      </li>
    `
      )
      .join('');

    els.tocList.querySelectorAll('.toc-link').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById(link.getAttribute('data-toc-id'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    const headingEls = items.map((it) => document.getElementById(it.id)).filter(Boolean);
    state.tocObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            els.tocList.querySelectorAll('.toc-link').forEach((l) => {
              l.classList.toggle('active', l.getAttribute('data-toc-id') === entry.target.id);
            });
          }
        });
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: 0 }
    );

    headingEls.forEach((h) => state.tocObserver.observe(h));
  }

  /* ========================================================================
     Navigation & Hash Router
     ======================================================================== */
  function updateHeaderActiveNav(key) {
    document.querySelectorAll('.track-nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-track-jump') === key);
    });
  }

  function navigateTo(target) {
    if (target === 'home') {
      window.location.hash = '#home';
    } else if (target.startsWith('part')) {
      window.location.hash = `#track/${target}`;
    } else {
      window.location.hash = `#lesson/${target}`;
    }
  }

  function handleRoute() {
    const hash = window.location.hash || '#home';
    if (hash.startsWith('#lesson/')) {
      const id = hash.replace('#lesson/', '');
      renderLesson(id);
    } else if (hash.startsWith('#track/')) {
      const partId = hash.replace('#track/', '');
      renderHome(partId);
    } else {
      renderHome();
    }
  }

  /* ========================================================================
     Instant Search Modal (Ctrl+K)
     ======================================================================== */
  function openSearch() {
    els.searchModal.classList.add('open');
    els.searchInput.value = '';
    renderSearchResults('');
    setTimeout(() => els.searchInput.focus(), 30);
  }

  function closeSearch() {
    els.searchModal.classList.remove('open');
  }

  function stripHtml(html) {
    return (html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const lessons = getLessons();

    const matches = lessons.filter((lesson) => {
      if (!q) return true;
      const haystack = [
        lesson.title,
        lesson.shortTitle,
        lesson.summary,
        lesson.intro,
        (lesson.keywords || []).join(' '),
        lesson.sections.map((s) => s.heading + ' ' + stripHtml(s.html)).join(' ')
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    if (!matches.length) {
      els.searchResults.innerHTML = `<div class="search-empty">មិនមានលទ្ធផលសម្រាប់ "${window.CodeHighlighter.escapeHtml(query)}" ទេ។ សូមសាកល្បងពាក្យផ្សេង ឧ. Routing, Blade, Eloquent, Sanctum, Queue។</div>`;
      return;
    }

    els.searchResults.innerHTML = matches
      .slice(0, 12)
      .map((lesson) => {
        const part = getPartById(lesson.partId);
        return `
          <button class="search-result-item" data-search-go="${lesson.id}">
            <span class="search-result-part">${part ? part.badge : ''} · មេរៀនទី ${String(lesson.number).padStart(2, '0')}</span>
            <span class="search-result-title">${lesson.title}</span>
            <span class="search-result-snippet">${lesson.summary}</span>
          </button>
        `;
      })
      .join('');

    els.searchResults.querySelectorAll('[data-search-go]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-search-go');
        closeSearch();
        navigateTo(id);
      });
    });
  }

  /* ========================================================================
     Mobile Sidebar & Global Events
     ======================================================================== */
  function openMobileSidebar() {
    els.sidebar.classList.add('open');
    els.sidebarBackdrop.classList.add('open');
    els.menuToggleBtn.setAttribute('aria-expanded', 'true');
  }

  function closeMobileSidebar() {
    els.sidebar.classList.remove('open');
    els.sidebarBackdrop.classList.remove('open');
    els.menuToggleBtn.setAttribute('aria-expanded', 'false');
  }

  function initEvents() {
    window.addEventListener('hashchange', handleRoute);

    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
      els.readingProgress.style.width = pct + '%';
    });

    els.menuToggleBtn.addEventListener('click', () => {
      if (els.sidebar.classList.contains('open')) closeMobileSidebar();
      else openMobileSidebar();
    });
    els.sidebarBackdrop.addEventListener('click', closeMobileSidebar);

    els.themeToggleBtn.addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    els.fontDecBtn.addEventListener('click', () => applyFontSize(state.fontSize - 1));
    els.fontIncBtn.addEventListener('click', () => applyFontSize(state.fontSize + 1));

    document.querySelectorAll('.track-nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.getAttribute('data-track-jump')));
    });

    els.openSearchBtn.addEventListener('click', openSearch);
    els.closeSearchBtn.addEventListener('click', closeSearch);
    els.searchModal.addEventListener('click', (e) => {
      if (e.target === els.searchModal) closeSearch();
    });
    els.searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      } else if (e.key === 'Escape' && els.searchModal.classList.contains('open')) {
        closeSearch();
      }
    });
  }

  /* ========================================================================
     Bootstrap Application
     ======================================================================== */
  applyTheme(state.theme);
  applyFontSize(state.fontSize);
  initEvents();
  handleRoute();
})();
