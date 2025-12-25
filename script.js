// Core Application Logic

// State Management
const state = {
    currentUnitId: 1,
    currentTab: 'content',
    completedUnits: [],
    locale: 'en', // 'en' or 'ar'
    darkMode: localStorage.getItem('darkMode') === 'true'
};

// DOM Elements
const elements = {
    sidebar: document.getElementById('sidebar'),
    unitsNav: document.getElementById('units-nav'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    themeToggle: document.getElementById('theme-toggle'),
    langToggle: document.getElementById('lang-toggle'),

    unitHeader: {
        num: document.getElementById('current-unit-num'),
        title: document.getElementById('current-unit-title')
    },

    tabs: document.querySelectorAll('.tab-btn'),
    panels: {
        content: document.getElementById('unit-content-render'),
        summary: document.getElementById('unit-summary-render'),
        terms: document.getElementById('unit-terms-render'),
        quiz: document.getElementById('unit-quiz-render')
    },

    navBtns: {
        prev: document.getElementById('prev-unit-btn'),
        next: document.getElementById('next-unit-btn'),
        complete: document.getElementById('mark-complete-btn')
    },

    progress: {
        text: document.getElementById('overall-progress-text'),
        bar: document.getElementById('overall-progress-bar')
    },

    search: document.getElementById('term-search-input')
};

// Initialize App
function initApp() {
    loadProgress();
    renderSidebar();
    updateProgressUI();
    loadUnit(state.currentUnitId);
    applyTheme();
    setupEventListeners();
}

// Render Sidebar
function renderSidebar() {
    elements.unitsNav.innerHTML = '';

    units.forEach(unit => {
        const item = document.createElement('div');
        item.className = `unit-item ${unit.id === state.currentUnitId ? 'active' : ''}`;

        const isCompleted = state.completedUnits.includes(unit.id);
        const checkMark = isCompleted ? '✅ ' : '';

        // Simple trunction for sidebar
        const displayTitle = unit.title.length > 30 ? unit.title.substring(0, 30) + '...' : unit.title;

        item.innerHTML = `
            <div>
                <span class="unit-number">${unit.id} </span>
            </div>
            <div>
                <span class="unit-title">${checkMark}${displayTitle}</span>
            </div>
        `;

        item.onclick = () => {
            loadUnit(unit.id);
            if (window.innerWidth < 768) toggleSidebar();
        };

        elements.unitsNav.appendChild(item);
    });
}

// Load Unit Logic
function loadUnit(id) {
    const unit = units.find(u => u.id === id);
    if (!unit) return;

    state.currentUnitId = id;

    // Update Sidebar Active State
    document.querySelectorAll('.unit-item').forEach((el, idx) => {
        if (units[idx].id === id) el.classList.add('active');
        else el.classList.remove('active');
    });

    // Update Header
    elements.unitHeader.num.innerText = unit.id;
    elements.unitHeader.title.innerText = unit.title;

    // Update breadcrumb with unit name
    const breadcrumbTitle = document.getElementById('current-unit-breadcrumb');
    if (breadcrumbTitle) {
        breadcrumbTitle.innerText = unit.title;
    }

    // Render Content Tabs
    renderContent(unit);
    renderSummary(unit);
    renderTerms(unit);
    renderQuiz(unit);

    // Update Navigation Buttons
    elements.navBtns.prev.disabled = id === 1;
    // Next button logic
    elements.navBtns.next.innerText = id === units.length ? "Finish Course" : "Next Unit";

    // Check complete status
    if (state.completedUnits.includes(id)) {
        elements.navBtns.complete.innerText = "Completed ✔";
        elements.navBtns.complete.classList.add('btn-success');
    } else {
        elements.navBtns.complete.innerText = "Mark as Completed";
        elements.navBtns.complete.classList.remove('btn-success');
        elements.navBtns.complete.classList.add('btn-success'); // keep style but logic changes
    }

    // Reset Tab to first one
    switchTab('content');
}

// Renderers
function renderContent(unit) {
    let html = unit.content;

    // If content is just text, wrap in paragraphs
    if (!html.includes('<')) {
        html = html.split('\n').map(p => p.trim() ? `<p>${p}</p>` : '').join('');
    }

    elements.panels.content.innerHTML = html;
}

function renderSummary(unit) {
    if (!unit.summary || unit.summary.length === 0) {
        elements.panels.summary.innerHTML = '<p class="text-muted">No summary available.</p>';
        return;
    }

    const html = unit.summary.map(point => `
        <div class="summary-item">
            <span class="summary-icon">📌</span>
            <p>${point}</p>
        </div>
    `).join('');

    elements.panels.summary.innerHTML = html;
}

function renderTerms(unit) {
    const container = elements.panels.terms;
    if (!unit.terms || unit.terms.length === 0) {
        container.innerHTML = '<p class="text-muted">No key terms available.</p>';
        return;
    }

    // Store terms for search
    state.currentTerms = unit.terms;
    filterTerms('');
}

function filterTerms(query) {
    const container = elements.panels.terms;
    if (!state.currentTerms) return;

    const filtered = state.currentTerms.filter(t =>
        t.term.toLowerCase().includes(query.toLowerCase()) ||
        t.definition.toLowerCase().includes(query.toLowerCase())
    );

    if (filtered.length === 0) {
        container.innerHTML = '<p>No matching terms found.</p>';
        return;
    }

    const html = filtered.map(t => `
        <div class="term-card">
            <div class="term-title">${t.term}</div>
            <div class="term-definition">${t.definition}</div>
        </div>
    `).join('');

    container.innerHTML = html;
}

function renderQuiz(unit) {
    const container = elements.panels.quiz;
    document.getElementById('quiz-results').classList.add('hidden');
    container.classList.remove('hidden');

    if (!unit.quiz || unit.quiz.length === 0) {
        container.innerHTML = '<p>No quiz available for this unit.</p>';
        return;
    }

    let html = '';
    unit.quiz.forEach((q, idx) => {
        const optionsHtml = q.options.map((opt, optIdx) => `
            <label class="option-label">
                <input type="radio" name="q${idx}" value="${optIdx}">
                ${opt}
            </label>
        `).join('');

        html += `
            <div class="question-block" data-answer="${q.answer}">
                <p class="question-text">${idx + 1}. ${q.question}</p>
                <div class="options-list">
                    ${optionsHtml}
                </div>
            </div>
        `;
    });

    html += '<button class="btn btn-primary quiz-submit-btn" onclick="window.checkQuiz()">Submit Answers</button>';
    container.innerHTML = html;
}

// Quiz Logic
window.checkQuiz = function () {
    const unit = units.find(u => u.id === state.currentUnitId);
    let score = 0;
    let total = unit.quiz.length;

    unit.quiz.forEach((q, idx) => {
        const selected = document.querySelector(`input[name="q${idx}"]:checked`);
        if (selected && parseInt(selected.value) === q.answer) {
            score++;
            selected.parentElement.style.borderColor = 'var(--secondary)';
            selected.parentElement.style.backgroundColor = 'rgba(16, 185, 129, 0.1)';
        } else {
            const correctInput = document.querySelector(`input[name="q${idx}"][value="${q.answer}"]`);
            if (correctInput) {
                correctInput.parentElement.style.borderColor = 'var(--secondary)';
                correctInput.parentElement.style.backgroundColor = 'rgba(16, 185, 129, 0.1)';
            }
            if (selected) {
                selected.parentElement.style.borderColor = 'red';
            }
        }
    });

    const percentage = Math.round((score / total) * 100);

    // Show Results
    document.getElementById('unit-quiz-render').classList.add('hidden');
    const resultsPanel = document.getElementById('quiz-results');
    resultsPanel.classList.remove('hidden');

    document.getElementById('score-val').innerText = percentage;
    document.getElementById('score-msg').innerText = percentage > 70 ? "Great job! You mastered this unit." : "Keep studying and try again!";

    document.getElementById('retry-quiz-btn').onclick = () => {
        renderQuiz(unit);
    };
}

// Interactions
// Interactions
function switchTab(tabName) {
    state.currentTab = tabName;

    // Update tab buttons
    elements.tabs.forEach(btn => {
        if (btn.dataset.tab === tabName) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Update tab panels - show the selected one, hide others
    const allPanels = document.querySelectorAll('.tab-panel');
    allPanels.forEach(panel => {
        const panelId = panel.id;
        const panelName = panelId.replace('tab-', '');

        if (panelName === tabName) {
            panel.classList.add('active');
            panel.style.display = 'block';
        } else {
            panel.classList.remove('active');
            panel.style.display = 'none';
        }
    });
}

function toggleSidebar() {
    elements.sidebar.classList.toggle('open');
}

function applyTheme() {
    if (state.darkMode) {
        document.body.setAttribute('data-theme', 'dark');
        elements.themeToggle.innerHTML = '<span class="icon">☀️</span>';
    } else {
        document.body.removeAttribute('data-theme');
        elements.themeToggle.innerHTML = '<span class="icon">🌙</span>';
    }
}

function updateProgressUI() {
    const total = units.length;
    const completed = state.completedUnits.length;
    const percent = Math.round((completed / total) * 100);

    elements.progress.text.innerText = `${percent}%`;
    elements.progress.bar.style.width = `${percent}%`;
}

function loadProgress() {
    const saved = localStorage.getItem('completedUnits');
    if (saved) {
        state.completedUnits = JSON.parse(saved);
    }
}

function saveProgress() {
    localStorage.setItem('completedUnits', JSON.stringify(state.completedUnits));
    updateProgressUI();
    renderSidebar();
}

// Event Listeners
function setupEventListeners() {
    elements.mobileMenuBtn.onclick = toggleSidebar;

    // Sidebar toggle for desktop
    const sidebarToggle = document.getElementById('sidebar-toggle');
    if (sidebarToggle) {
        sidebarToggle.onclick = () => {
            elements.sidebar.classList.toggle('collapsed');
        };
    }

    elements.themeToggle.onclick = () => {
        state.darkMode = !state.darkMode;
        localStorage.setItem('darkMode', state.darkMode);
        applyTheme();
    };

    // Set up tab click handlers
    elements.tabs.forEach(btn => {
        btn.onclick = () => switchTab(btn.dataset.tab);
    });

    elements.navBtns.prev.onclick = () => {
        if (state.currentUnitId > 1) loadUnit(state.currentUnitId - 1);
    };

    elements.navBtns.next.onclick = () => {
        if (state.currentUnitId < units.length) loadUnit(state.currentUnitId + 1);
    };

    elements.navBtns.complete.onclick = () => {
        const id = state.currentUnitId;
        if (state.completedUnits.includes(id)) {
            state.completedUnits = state.completedUnits.filter(u => u !== id);
        } else {
            state.completedUnits.push(id);
        }
        saveProgress();
        loadUnit(id);
    };

    elements.search.oninput = (e) => filterTerms(e.target.value);
}

// ---------------------------------------------------------
// Contextual Assistant (Selection Popup)
// ---------------------------------------------------------
const selectionPopup = {
    el: document.getElementById('selection-popup'),
    btnSpeak: document.getElementById('btn-speak'),
    btnTranslate: document.getElementById('btn-translate'),
    selectedText: '',

    init() {
        document.addEventListener('mouseup', (e) => this.handleSelection(e));
        document.addEventListener('touchend', (e) => this.handleSelection(e));
        document.addEventListener('mousedown', (e) => {
            // Hide if clicking outside popup
            if (!this.el.contains(e.target) && !window.getSelection().toString()) {
                this.hide();
            }
        });

        this.btnSpeak.onclick = (e) => {
            e.stopPropagation(); // prevent hiding immediately
            this.speak();
        };

        this.btnTranslate.onclick = (e) => {
            e.stopPropagation();
            this.translate();
        };
    },

    handleSelection(e) {
        // slight delay to ensure selection is registered
        setTimeout(() => {
            const selection = window.getSelection();
            const text = selection.toString().trim();

            if (text.length > 0 && text.length < 100) { // Limit length
                this.selectedText = text;
                this.show(selection);
            } else {
                // If we didn't click the popup itself, hide it
                // Note: 'mousedown' listener handles outside clicks, but we check here too
                if (!this.el.contains(e.target)) {
                    this.hide();
                }
            }
        }, 10);
    },

    show(selection) {
        const range = selection.getRangeAt(0);
        const rect = range.getBoundingClientRect();

        // Calculate position (centered above selection)
        // Add scroll offsets
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

        let top = rect.top + scrollTop - 40; // 40px above
        let left = rect.left + scrollLeft + (rect.width / 2) - (this.el.offsetWidth / 2);

        // Keep within bounds
        if (left < 10) left = 10;
        if (top < 10) top = rect.bottom + scrollTop + 10; // show below if too high

        this.el.style.top = `${top}px`;
        this.el.style.left = `${left}px`;
        this.el.classList.remove('hidden');
    },

    hide() {
        this.el.classList.add('hidden');
        this.selectedText = '';
    },

    speak() {
        if (!this.selectedText) return;

        // Stop any current speech
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(this.selectedText);
        utterance.lang = 'en-US'; // English
        utterance.rate = 0.9; // Slightly slower for clarity
        window.speechSynthesis.speak(utterance);
    },

    translate() {
        if (!this.selectedText) return;

        // Open Google Translate in new tab
        const url = `https://translate.google.com/?sl=en&tl=ar&text=${encodeURIComponent(this.selectedText)}`;
        window.open(url, '_blank', 'width=800,height=600');
    }
};

// Initialize Assistant
selectionPopup.init();

document.addEventListener('DOMContentLoaded', initApp);
