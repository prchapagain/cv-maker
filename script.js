/* ============================================================
   CV Maker — Advanced Live Resume & CV Studio Logic
   Zero-build Vanilla JS | Auto-Save | 4 Templates | PDF/PNG/JSON
   ============================================================ */

(() => {
    'use strict';

    const STORAGE_KEY = 'cv_maker_studio_v2';

    const SECTION_LABELS = {
        summary: 'Summary / Objective',
        work: 'Work Experience',
        education: 'Academic Qualification',
        projects: 'Projects',
        certifications: 'Certifications & Awards',
        skills: 'Skills',
        languages: 'Languages',
        personalDetails: 'Personal Details',
        references: 'References',
    };

    const DEFAULT_MAIN_ORDER = [
        'summary',
        'work',
        'education',
        'projects',
        'certifications',
        'personalDetails',
        'references',
    ];

    const SKILL_LEVEL_PCT = {
        Expert: 100,
        Advanced: 82,
        Intermediate: 62,
        Beginner: 38,
    };

    const ICONS = {
        mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
        phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
        pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
        globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
        linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
        github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
        up: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>',
        down: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
        trash: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',
    };

    /* ------------------------------------------------------------
       Default / Sample State Factories
       ------------------------------------------------------------ */
    function uid(prefix = 'id') {
        return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
    }

    function createEmptyState() {
        return {
            basics: {
                cvTitle: '',
                name: '',
                headline: '',
                email: '',
                phone: '',
                address: '',
                website: '',
                linkedin: '',
                github: '',
                photo: '',
            },
            summary: {
                heading: 'Professional Summary',
                text: '',
            },
            personalDetails: {
                dob: '',
                sex: '',
                nationality: '',
                citizenshipNo: '',
                maritalStatus: '',
                contactAddress: '',
            },
            work: [],
            education: [],
            skills: [],
            languages: [],
            projects: [],
            certifications: [],
            references: [],
            referencesOnRequest: true,
            visibility: {
                photo: true,
                summary: true,
                work: true,
                education: true,
                skills: true,
                languages: true,
                projects: true,
                certifications: true,
                personalDetails: false,
                references: false,
            },
            sectionOrder: [...DEFAULT_MAIN_ORDER],
            design: {
                template: 'modern',
                accent: '#1e3a5f',
                font: 'sans',
                pageSize: 'a4',
                photoShape: 'circle',
                skillDisplayMode: 'tags',
            },
        };
    }

    function createSampleState() {
        return {
            basics: {
                cvTitle: 'Curriculum Vitae',
                name: 'Aarav Sharma',
                headline: 'Senior Full-Stack Software Engineer',
                email: 'aarav.sharma@example.com',
                phone: '+977 984-102-3456',
                address: 'Kathmandu, Nepal',
                website: 'https://aaravsharma.dev',
                linkedin: 'linkedin.com/in/aaravsharma',
                github: 'github.com/aaravsharma',
                photo: '',
            },
            summary: {
                heading: 'Professional Summary',
                text: 'Results-driven software engineer with 6+ years of experience building scalable web applications, design systems, and cloud-backed APIs. Focused on clean architecture, web performance, and mentoring engineering teams to ship reliable products.',
            },
            personalDetails: {
                dob: '1995-04-18',
                sex: 'Male',
                nationality: 'Nepali',
                citizenshipNo: '27-01-74-01234',
                maritalStatus: 'Single',
                contactAddress: 'Lalitpur Metropolitan City, Bagmati, Nepal',
            },
            work: [
                {
                    id: uid('work'),
                    role: 'Senior Full-Stack Engineer',
                    company: 'Himalaya Cloud Systems',
                    location: 'Kathmandu',
                    duration: '2022 – Present',
                    description: 'Led migration of core billing dashboard from legacy monolith to modular web architecture, cutting page load times by 48%.\nDesigned reusable UI component library adopted across 4 product squads and 120k+ monthly active users.\nMentored 5 junior developers through code reviews, pairing sessions, and architecture design docs.',
                },
                {
                    id: uid('work'),
                    role: 'Software Developer',
                    company: 'Everest Digital Labs',
                    location: 'Pokhara / Remote',
                    duration: '2019 – 2022',
                    description: 'Built responsive REST-powered portals for logistics and hospitality clients using TypeScript, React, and Node.js.\nAutomated CI/CD testing pipelines, reducing regression bugs in production by 35%.',
                },
            ],
            education: [
                {
                    id: uid('edu'),
                    degree: 'B.E. in Computer Engineering',
                    institution: 'Pulchowk Campus, Tribhuvan University',
                    location: 'Lalitpur',
                    year: '2015 – 2019',
                    grade: 'Distinction (3.8 / 4.0)',
                },
                {
                    id: uid('edu'),
                    degree: '+2 Higher Secondary (Science)',
                    institution: "St. Xavier's College",
                    location: 'Kathmandu',
                    year: '2013 – 2015',
                    grade: '84.5%',
                },
            ],
            skills: [
                { id: uid('sk'), name: 'JavaScript / TypeScript', level: 'Expert' },
                { id: uid('sk'), name: 'React & Next.js', level: 'Expert' },
                { id: uid('sk'), name: 'Node.js & Express', level: 'Advanced' },
                { id: uid('sk'), name: 'HTML5 / CSS3', level: 'Expert' },
                { id: uid('sk'), name: 'PostgreSQL & Redis', level: 'Advanced' },
                { id: uid('sk'), name: 'Docker & CI/CD', level: 'Intermediate' },
                { id: uid('sk'), name: 'UI/UX Design', level: 'Advanced' },
                { id: uid('sk'), name: 'System Design', level: 'Intermediate' },
            ],
            languages: [
                { id: uid('lang'), language: 'Nepali', proficiency: 'Native' },
                { id: uid('lang'), language: 'English', proficiency: 'Fluent' },
                { id: uid('lang'), language: 'Hindi', proficiency: 'Professional' },
            ],
            projects: [
                {
                    id: uid('proj'),
                    name: 'OpenCV Studio',
                    tech: 'Vanilla JS, CSS Grid, html2pdf.js',
                    link: 'https://github.com/prchapagain/cv-maker',
                    description: 'Browser-first resume builder with live A4 preview, multiple ATS-friendly templates, local auto-save, and instant PDF/PNG export.',
                },
                {
                    id: uid('proj'),
                    name: 'RoutePulse Analytics',
                    tech: 'TypeScript, PostgreSQL, Chart.js',
                    link: '',
                    description: 'Real-time delivery telemetry tool serving 40+ regional fleets with automated SLA alerts and weekly executive PDF digests.',
                },
            ],
            certifications: [
                {
                    id: uid('cert'),
                    title: 'AWS Certified Developer – Associate',
                    issuer: 'Amazon Web Services',
                    year: '2024',
                },
                {
                    id: uid('cert'),
                    title: 'Google UX Design Professional Certificate',
                    issuer: 'Coursera / Google',
                    year: '2022',
                },
            ],
            references: [
                {
                    id: uid('ref'),
                    name: 'Dr. Ramesh Adhikari',
                    role: 'Associate Professor, Dept. of Electronics & Computer Eng.',
                    company: 'Pulchowk Campus, TU',
                    contact: 'r.adhikari@example.edu.np',
                },
                {
                    id: uid('ref'),
                    name: 'Sita Gurung',
                    role: 'Engineering Manager',
                    company: 'Himalaya Cloud Systems',
                    contact: 'sita.gurung@example.com',
                },
            ],
            referencesOnRequest: true,
            visibility: {
                photo: true,
                summary: true,
                work: true,
                education: true,
                skills: true,
                languages: true,
                projects: true,
                certifications: true,
                personalDetails: false,
                references: false,
            },
            sectionOrder: [...DEFAULT_MAIN_ORDER],
            design: {
                template: 'modern',
                accent: '#1e3a5f',
                font: 'sans',
                pageSize: 'a4',
                photoShape: 'circle',
                skillDisplayMode: 'tags',
            },
        };
    }

    function mergeWithDefaults(raw) {
        const base = createEmptyState();
        if (!raw || typeof raw !== 'object') return base;
        const merged = {
            ...base,
            ...raw,
            basics: { ...base.basics, ...(raw.basics || {}) },
            summary: { ...base.summary, ...(raw.summary || {}) },
            personalDetails: { ...base.personalDetails, ...(raw.personalDetails || {}) },
            visibility: { ...base.visibility, ...(raw.visibility || {}) },
            design: { ...base.design, ...(raw.design || {}) },
            work: Array.isArray(raw.work) ? raw.work.map(item => ({ id: uid('work'), ...item })) : [],
            education: Array.isArray(raw.education) ? raw.education.map(item => ({ id: uid('edu'), ...item })) : [],
            skills: Array.isArray(raw.skills) ? raw.skills.map(item => (typeof item === 'string' ? { id: uid('sk'), name: item, level: 'Advanced' } : { id: uid('sk'), level: 'Advanced', ...item })) : [],
            languages: Array.isArray(raw.languages) ? raw.languages.map(item => ({ id: uid('lang'), ...item })) : [],
            projects: Array.isArray(raw.projects) ? raw.projects.map(item => ({ id: uid('proj'), ...item })) : [],
            certifications: Array.isArray(raw.certifications) ? raw.certifications.map(item => ({ id: uid('cert'), ...item })) : [],
            references: Array.isArray(raw.references) ? raw.references.map(item => ({ id: uid('ref'), ...item })) : [],
        };
        const order = Array.isArray(raw.sectionOrder) ? raw.sectionOrder.filter(k => DEFAULT_MAIN_ORDER.includes(k)) : [];
        for (const k of DEFAULT_MAIN_ORDER) {
            if (!order.includes(k)) order.push(k);
        }
        merged.sectionOrder = order;
        return merged;
    }

    function loadInitialState() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                return mergeWithDefaults(JSON.parse(saved));
            }
        } catch (err) {
            console.warn('Could not read saved CV state:', err);
        }
        return createSampleState();
    }

    let state = loadInitialState();
    let zoomMode = 'fit'; // 'fit' or 'manual'
    let zoomScale = 0.85;
    let saveTimer = null;
    let printPageStyleEl = null;

    /* ------------------------------------------------------------
       Security & Utility Helpers
       ------------------------------------------------------------ */
    function escapeHtml(value) {
        return String(value ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function safeUrl(raw) {
        const trimmed = String(raw || '').trim();
        if (!trimmed) return '';
        if (/^(https?:\/\/|mailto:|tel:)/i.test(trimmed)) return trimmed;
        if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(trimmed)) return `https://${trimmed}`;
        return '';
    }

    function cleanDisplayUrl(raw) {
        return String(raw || '').trim().replace(/^https?:\/\//i, '').replace(/\/$/, '');
    }

    function hexToRgb(hex) {
        const clean = String(hex || '#1e3a5f').replace('#', '');
        const normalized = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
        const num = parseInt(normalized, 16);
        if (Number.isNaN(num)) return { r: 30, g: 58, b: 95 };
        return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
    }

    function applyAccentVariables(hex) {
        const { r, g, b } = hexToRgb(hex);
        const root = document.documentElement;
        root.style.setProperty('--cv-accent', hex);
        root.style.setProperty('--cv-accent-soft', `rgba(${r}, ${g}, ${b}, 0.08)`);
        root.style.setProperty('--cv-accent-border', `rgba(${r}, ${g}, ${b}, 0.25)`);
        // Light tinted sidebar background blended over white
        const tintR = Math.round(r * 0.055 + 255 * 0.945);
        const tintG = Math.round(g * 0.055 + 255 * 0.945);
        const tintB = Math.round(b * 0.055 + 255 * 0.945);
        root.style.setProperty('--cv-accent-tint', `rgb(${tintR}, ${tintG}, ${tintB})`);
    }

    function formatDateReadable(iso) {
        if (!iso) return '';
        const d = new Date(`${iso}T00:00:00`);
        if (Number.isNaN(d.getTime())) return iso;
        return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    }

    function slugFilename(suffix = 'CV') {
        const base = (state.basics.name || 'My_CV')
            .trim()
            .replace(/[^a-zA-Z0-9]+/g, '_')
            .replace(/^_+|_+$/g, '');
        return `${base || 'My'}_${suffix}`;
    }

    /* ------------------------------------------------------------
       Toast & Modal UI
       ------------------------------------------------------------ */
    function showToast(message, type = 'default') {
        const container = document.getElementById('toast-container');
        const el = document.createElement('div');
        el.className = `toast ${type}`;
        el.textContent = message;
        container.appendChild(el);
        setTimeout(() => {
            el.style.opacity = '0';
            el.style.transition = 'opacity 0.2s ease';
            setTimeout(() => el.remove(), 220);
        }, 3000);
    }

    function openModal({ title, bodyHtml, buttons = [] }) {
        const backdrop = document.getElementById('modal-backdrop');
        const titleEl = document.getElementById('modal-title');
        const bodyEl = document.getElementById('modal-body');
        const footEl = document.getElementById('modal-foot');

        titleEl.textContent = title;
        bodyEl.innerHTML = bodyHtml;
        footEl.innerHTML = '';

        buttons.forEach(btnDef => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = btnDef.className || 'btn btn-secondary btn-sm';
            btn.textContent = btnDef.label;
            btn.addEventListener('click', () => {
                if (btnDef.onClick) btnDef.onClick();
                if (btnDef.close !== false) closeModal();
            });
            footEl.appendChild(btn);
        });

        backdrop.hidden = false;
    }

    function closeModal() {
        document.getElementById('modal-backdrop').hidden = true;
    }

    /* ------------------------------------------------------------
       Auto-Save
       ------------------------------------------------------------ */
    function setSaveStatus(mode, text) {
        const wrap = document.getElementById('save-status');
        const label = document.getElementById('save-status-text');
        wrap.classList.toggle('saving', mode === 'saving');
        label.textContent = text;
    }

    function scheduleSave() {
        setSaveStatus('saving', 'Saving…');
        clearTimeout(saveTimer);
        saveTimer = setTimeout(() => {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
                const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                setSaveStatus('saved', `Saved locally · ${now}`);
            } catch (err) {
                setSaveStatus('saving', 'Storage full (use JSON backup)');
                console.warn('localStorage save failed:', err);
            }
        }, 280);
    }

    function commitUpdate(opts = {}) {
        if (opts.renderLists) renderAllLists();
        renderCV();
        updateCompleteness();
        scheduleSave();
    }

    /* ------------------------------------------------------------
       Completeness Meter
       ------------------------------------------------------------ */
    function updateCompleteness() {
        const checks = [
            { ok: !!state.basics.name.trim(), tip: 'Add your full name.' },
            { ok: !!state.basics.headline.trim(), tip: 'Add a professional title or headline.' },
            { ok: !!state.basics.email.trim() && !!state.basics.phone.trim(), tip: 'Include both email and phone number.' },
            { ok: state.summary.text.trim().length >= 50, tip: 'Write a 2–3 sentence summary (50+ characters).' },
            { ok: state.work.some(w => w.company.trim() || w.role.trim()), tip: 'Add at least one work experience entry.' },
            { ok: state.education.some(e => e.degree.trim() || e.institution.trim()), tip: 'Add your academic qualification.' },
            { ok: state.skills.length >= 4, tip: 'Add at least 4 relevant skills.' },
            { ok: state.languages.some(l => l.language.trim()), tip: 'List the languages you know.' },
            { ok: state.projects.some(p => p.name.trim()) || state.certifications.some(c => c.title.trim()), tip: 'Add a project or certification to stand out.' },
            { ok: state.work.some(w => w.description.trim().split('\n').filter(Boolean).length >= 2), tip: 'Add 2+ bullet points describing achievements in a role.' },
        ];

        const done = checks.filter(c => c.ok).length;
        const pct = Math.round((done / checks.length) * 100);
        const firstMissing = checks.find(c => !c.ok);

        document.getElementById('completeness-score').textContent = `${pct}%`;
        const fill = document.getElementById('completeness-fill');
        fill.style.width = `${pct}%`;
        fill.style.backgroundColor = pct === 100 ? '#15803d' : 'var(--ui-accent)';
        document.getElementById('completeness-bar-wrap').setAttribute('aria-valuenow', String(pct));
        document.getElementById('completeness-hint').textContent = firstMissing
            ? `Next tip: ${firstMissing.tip}`
            : 'Looking great — your CV is complete and ready to export!';
    }

    /* ------------------------------------------------------------
       Sync Form Inputs <-> State
       ------------------------------------------------------------ */
    function bindStaticInputs() {
        const textBindings = [
            ['cv-title-input', v => { state.basics.cvTitle = v; }, () => state.basics.cvTitle],
            ['name', v => { state.basics.name = v; }, () => state.basics.name],
            ['headline', v => { state.basics.headline = v; }, () => state.basics.headline],
            ['email', v => { state.basics.email = v; }, () => state.basics.email],
            ['phone', v => { state.basics.phone = v; }, () => state.basics.phone],
            ['address', v => { state.basics.address = v; }, () => state.basics.address],
            ['website', v => { state.basics.website = v; }, () => state.basics.website],
            ['linkedin', v => { state.basics.linkedin = v; }, () => state.basics.linkedin],
            ['github', v => { state.basics.github = v; }, () => state.basics.github],
            ['summary-heading', v => { state.summary.heading = v; }, () => state.summary.heading],
            ['objective', v => { state.summary.text = v; updateObjectiveCounter(); }, () => state.summary.text],
            ['dob', v => { state.personalDetails.dob = v; }, () => state.personalDetails.dob],
            ['sex', v => { state.personalDetails.sex = v; }, () => state.personalDetails.sex],
            ['nationality', v => { state.personalDetails.nationality = v; }, () => state.personalDetails.nationality],
            ['citizenship-no', v => { state.personalDetails.citizenshipNo = v; }, () => state.personalDetails.citizenshipNo],
            ['marital-status', v => { state.personalDetails.maritalStatus = v; }, () => state.personalDetails.maritalStatus],
            ['contact-address', v => { state.personalDetails.contactAddress = v; }, () => state.personalDetails.contactAddress],
            ['skill-display-mode', v => { state.design.skillDisplayMode = v; }, () => state.design.skillDisplayMode],
            ['font-select', v => { state.design.font = v; }, () => state.design.font],
            ['page-size-select', v => { state.design.pageSize = v; syncPrintPageSize(); requestAnimationFrame(updateZoom); }, () => state.design.pageSize],
        ];

        textBindings.forEach(([id, setter]) => {
            const el = document.getElementById(id);
            if (!el) return;
            const evt = el.tagName === 'SELECT' ? 'change' : 'input';
            el.addEventListener(evt, () => {
                setter(el.value);
                commitUpdate();
            });
        });

        const toggleKeys = [
            'photo',
            'summary',
            'experience',
            'education',
            'skills',
            'languages',
            'projects',
            'certifications',
            'personalDetails',
            'references',
        ];
        toggleKeys.forEach(k => {
            const stateKey = k === 'experience' ? 'work' : k;
            const el = document.getElementById(`toggle-${k}`);
            if (!el) return;
            el.addEventListener('change', () => {
                state.visibility[stateKey] = el.checked;
                renderSectionOrderList();
                commitUpdate();
            });
        });

        document.getElementById('references-on-request').addEventListener('change', e => {
            state.referencesOnRequest = e.target.checked;
            commitUpdate();
        });
    }

    function updateObjectiveCounter() {
        const len = (state.summary.text || '').length;
        document.getElementById('objective-count').textContent = `${len} character${len === 1 ? '' : 's'}`;
    }

    function syncStaticInputsFromState() {
        document.getElementById('cv-title-input').value = state.basics.cvTitle;
        document.getElementById('name').value = state.basics.name;
        document.getElementById('headline').value = state.basics.headline;
        document.getElementById('email').value = state.basics.email;
        document.getElementById('phone').value = state.basics.phone;
        document.getElementById('address').value = state.basics.address;
        document.getElementById('website').value = state.basics.website;
        document.getElementById('linkedin').value = state.basics.linkedin;
        document.getElementById('github').value = state.basics.github;
        document.getElementById('summary-heading').value = state.summary.heading || 'Professional Summary';
        document.getElementById('objective').value = state.summary.text;
        updateObjectiveCounter();

        document.getElementById('dob').value = state.personalDetails.dob;
        document.getElementById('sex').value = state.personalDetails.sex;
        document.getElementById('nationality').value = state.personalDetails.nationality;
        document.getElementById('citizenship-no').value = state.personalDetails.citizenshipNo;
        document.getElementById('marital-status').value = state.personalDetails.maritalStatus;
        document.getElementById('contact-address').value = state.personalDetails.contactAddress;

        document.getElementById('skill-display-mode').value = state.design.skillDisplayMode || 'tags';
        document.getElementById('font-select').value = state.design.font || 'sans';
        document.getElementById('page-size-select').value = state.design.pageSize || 'a4';
        document.getElementById('references-on-request').checked = !!state.referencesOnRequest;

        const mapVis = {
            photo: 'photo',
            summary: 'summary',
            experience: 'work',
            education: 'education',
            skills: 'skills',
            languages: 'languages',
            projects: 'projects',
            certifications: 'certifications',
            personalDetails: 'personalDetails',
            references: 'references',
        };
        Object.entries(mapVis).forEach(([domKey, stateKey]) => {
            const el = document.getElementById(`toggle-${domKey}`);
            if (el) el.checked = !!state.visibility[stateKey];
        });

        // Template buttons
        document.querySelectorAll('.seg-btn[data-template]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.template === state.design.template);
        });

        // Photo shape buttons
        document.querySelectorAll('.shape-btn[data-shape]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.shape === state.design.photoShape);
        });

        // Accent swatches
        const accent = state.design.accent || '#1e3a5f';
        document.getElementById('custom-accent').value = accent;
        document.querySelectorAll('.swatch[data-color]').forEach(sw => {
            sw.classList.toggle('active', sw.dataset.color.toLowerCase() === accent.toLowerCase());
        });
        applyAccentVariables(accent);
        syncPhotoPreview();
        syncPrintPageSize();
    }

    function syncPhotoPreview() {
        const thumb = document.getElementById('photo-thumb');
        const placeholder = document.getElementById('photo-placeholder-icon');
        const removeBtn = document.getElementById('btn-remove-photo');
        const box = document.getElementById('photo-preview-box');

        box.classList.remove('shape-circle', 'shape-rounded', 'shape-square');
        box.classList.add(`shape-${state.design.photoShape || 'circle'}`);

        if (state.basics.photo) {
            thumb.src = state.basics.photo;
            thumb.hidden = false;
            placeholder.style.display = 'none';
            removeBtn.hidden = false;
        } else {
            thumb.removeAttribute('src');
            thumb.hidden = true;
            placeholder.style.display = 'block';
            removeBtn.hidden = true;
        }
    }

    /* ------------------------------------------------------------
       Repeatable Editor Lists
       ------------------------------------------------------------ */
    function moveItem(arr, index, delta) {
        const target = index + delta;
        if (target < 0 || target >= arr.length) return;
        const [item] = arr.splice(index, 1);
        arr.splice(target, 0, item);
    }

    function renderEntryActions(listKey, index, total) {
        return `
            <div class="entry-actions">
                <button type="button" class="icon-btn" data-action="move-up" data-list="${listKey}" data-index="${index}" title="Move up" aria-label="Move up" ${index === 0 ? 'disabled' : ''}>${ICONS.up}</button>
                <button type="button" class="icon-btn" data-action="move-down" data-list="${listKey}" data-index="${index}" title="Move down" aria-label="Move down" ${index === total - 1 ? 'disabled' : ''}>${ICONS.down}</button>
                <button type="button" class="icon-btn danger" data-action="remove" data-list="${listKey}" data-index="${index}" title="Remove entry" aria-label="Remove entry">${ICONS.trash}</button>
            </div>
        `;
    }

    function renderWorkList() {
        const container = document.getElementById('work-list');
        if (!state.work.length) {
            container.innerHTML = '<div class="empty-state-box">No work experience added yet. Click below to add your first role.</div>';
            return;
        }
        container.innerHTML = state.work.map((item, i) => `
            <div class="entry-card" data-index="${i}">
                <div class="entry-head">
                    <span class="entry-title-summary">${escapeHtml(item.role || item.company || `Experience #${i + 1}`)}</span>
                    ${renderEntryActions('work', i, state.work.length)}
                </div>
                <div class="entry-body">
                    <div class="field-grid">
                        <div class="field">
                            <label>Role / Position</label>
                            <input type="text" data-list="work" data-index="${i}" data-field="role" value="${escapeHtml(item.role)}" placeholder="e.g., Software Engineer">
                        </div>
                        <div class="field">
                            <label>Company / Organization</label>
                            <input type="text" data-list="work" data-index="${i}" data-field="company" value="${escapeHtml(item.company)}" placeholder="e.g., Acme Corp">
                        </div>
                        <div class="field">
                            <label>Duration</label>
                            <input type="text" data-list="work" data-index="${i}" data-field="duration" value="${escapeHtml(item.duration)}" placeholder="e.g., 2022 – Present">
                        </div>
                        <div class="field">
                            <label>Location</label>
                            <input type="text" data-list="work" data-index="${i}" data-field="location" value="${escapeHtml(item.location)}" placeholder="e.g., Kathmandu">
                        </div>
                        <div class="field field-full">
                            <label>Key Responsibilities &amp; Impact (one bullet per line)</label>
                            <textarea rows="3" data-list="work" data-index="${i}" data-field="description" placeholder="Led development of…&#10;Improved performance by…">${escapeHtml(item.description)}</textarea>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    function renderEducationList() {
        const container = document.getElementById('education-list');
        if (!state.education.length) {
            container.innerHTML = '<div class="empty-state-box">No education entries added yet.</div>';
            return;
        }
        container.innerHTML = state.education.map((item, i) => `
            <div class="entry-card" data-index="${i}">
                <div class="entry-head">
                    <span class="entry-title-summary">${escapeHtml(item.degree || item.institution || `Education #${i + 1}`)}</span>
                    ${renderEntryActions('education', i, state.education.length)}
                </div>
                <div class="entry-body">
                    <div class="field-grid">
                        <div class="field field-full">
                            <label>Degree / Program</label>
                            <input type="text" data-list="education" data-index="${i}" data-field="degree" value="${escapeHtml(item.degree)}" placeholder="e.g., B.E. in Computer Engineering">
                        </div>
                        <div class="field field-full">
                            <label>Institution / University</label>
                            <input type="text" data-list="education" data-index="${i}" data-field="institution" value="${escapeHtml(item.institution)}" placeholder="e.g., Tribhuvan University">
                        </div>
                        <div class="field">
                            <label>Year / Period</label>
                            <input type="text" data-list="education" data-index="${i}" data-field="year" value="${escapeHtml(item.year)}" placeholder="e.g., 2015 – 2019">
                        </div>
                        <div class="field">
                            <label>Grade / GPA / %</label>
                            <input type="text" data-list="education" data-index="${i}" data-field="grade" value="${escapeHtml(item.grade)}" placeholder="Optional">
                        </div>
                        <div class="field field-full">
                            <label>Location</label>
                            <input type="text" data-list="education" data-index="${i}" data-field="location" value="${escapeHtml(item.location)}" placeholder="Optional">
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    function renderSkillsList() {
        const container = document.getElementById('skills-list');
        if (!state.skills.length) {
            container.innerHTML = '<div class="empty-state-box">No skills added yet. Type above and press Enter.</div>';
            return;
        }
        container.innerHTML = state.skills.map((item, i) => `
            <div class="skill-item-row">
                <input type="text" class="skill-item-name" data-list="skills" data-index="${i}" data-field="name" value="${escapeHtml(item.name)}" aria-label="Skill name">
                <select class="skill-item-level" data-list="skills" data-index="${i}" data-field="level" aria-label="Skill proficiency level">
                    ${['Expert', 'Advanced', 'Intermediate', 'Beginner'].map(lvl => `<option value="${lvl}" ${item.level === lvl ? 'selected' : ''}>${lvl}</option>`).join('')}
                </select>
                <button type="button" class="icon-btn danger" data-action="remove" data-list="skills" data-index="${i}" title="Remove skill" aria-label="Remove skill">${ICONS.trash}</button>
            </div>
        `).join('');
    }

    function renderLanguagesList() {
        const container = document.getElementById('languages-list');
        if (!state.languages.length) {
            container.innerHTML = '<div class="empty-state-box">No languages added yet.</div>';
            return;
        }
        const levels = ['Native', 'Fluent', 'Professional', 'Intermediate', 'Basic'];
        container.innerHTML = state.languages.map((item, i) => `
            <div class="entry-card">
                <div class="entry-head">
                    <span class="entry-title-summary">${escapeHtml(item.language || `Language #${i + 1}`)}</span>
                    ${renderEntryActions('languages', i, state.languages.length)}
                </div>
                <div class="entry-body">
                    <div class="field-grid">
                        <div class="field">
                            <label>Language</label>
                            <input type="text" data-list="languages" data-index="${i}" data-field="language" value="${escapeHtml(item.language)}" placeholder="e.g., English">
                        </div>
                        <div class="field">
                            <label>Proficiency</label>
                            <select data-list="languages" data-index="${i}" data-field="proficiency">
                                ${levels.map(lvl => `<option value="${lvl}" ${item.proficiency === lvl ? 'selected' : ''}>${lvl}</option>`).join('')}
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    function renderProjectsList() {
        const container = document.getElementById('projects-list');
        if (!state.projects.length) {
            container.innerHTML = '<div class="empty-state-box">No projects added yet.</div>';
            return;
        }
        container.innerHTML = state.projects.map((item, i) => `
            <div class="entry-card">
                <div class="entry-head">
                    <span class="entry-title-summary">${escapeHtml(item.name || `Project #${i + 1}`)}</span>
                    ${renderEntryActions('projects', i, state.projects.length)}
                </div>
                <div class="entry-body">
                    <div class="field-grid">
                        <div class="field">
                            <label>Project Name</label>
                            <input type="text" data-list="projects" data-index="${i}" data-field="name" value="${escapeHtml(item.name)}" placeholder="e.g., Portfolio Website">
                        </div>
                        <div class="field">
                            <label>Tech / Role</label>
                            <input type="text" data-list="projects" data-index="${i}" data-field="tech" value="${escapeHtml(item.tech)}" placeholder="e.g., React, Node.js">
                        </div>
                        <div class="field field-full">
                            <label>Project URL (optional)</label>
                            <input type="url" data-list="projects" data-index="${i}" data-field="link" value="${escapeHtml(item.link)}" placeholder="https://github.com/...">
                        </div>
                        <div class="field field-full">
                            <label>Description</label>
                            <textarea rows="2" data-list="projects" data-index="${i}" data-field="description" placeholder="Brief summary of what you built and the outcome...">${escapeHtml(item.description)}</textarea>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    function renderCertificationsList() {
        const container = document.getElementById('certifications-list');
        if (!state.certifications.length) {
            container.innerHTML = '<div class="empty-state-box">No certifications or awards added yet.</div>';
            return;
        }
        container.innerHTML = state.certifications.map((item, i) => `
            <div class="entry-card">
                <div class="entry-head">
                    <span class="entry-title-summary">${escapeHtml(item.title || `Certification #${i + 1}`)}</span>
                    ${renderEntryActions('certifications', i, state.certifications.length)}
                </div>
                <div class="entry-body">
                    <div class="field-grid">
                        <div class="field field-full">
                            <label>Title / Award</label>
                            <input type="text" data-list="certifications" data-index="${i}" data-field="title" value="${escapeHtml(item.title)}" placeholder="e.g., AWS Certified Developer">
                        </div>
                        <div class="field">
                            <label>Issuer</label>
                            <input type="text" data-list="certifications" data-index="${i}" data-field="issuer" value="${escapeHtml(item.issuer)}" placeholder="e.g., Amazon Web Services">
                        </div>
                        <div class="field">
                            <label>Year</label>
                            <input type="text" data-list="certifications" data-index="${i}" data-field="year" value="${escapeHtml(item.year)}" placeholder="e.g., 2024">
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    function renderReferencesList() {
        const container = document.getElementById('references-list');
        if (!state.references.length) {
            container.innerHTML = '<div class="empty-state-box">No referees added yet.</div>';
            return;
        }
        container.innerHTML = state.references.map((item, i) => `
            <div class="entry-card">
                <div class="entry-head">
                    <span class="entry-title-summary">${escapeHtml(item.name || `Reference #${i + 1}`)}</span>
                    ${renderEntryActions('references', i, state.references.length)}
                </div>
                <div class="entry-body">
                    <div class="field-grid">
                        <div class="field">
                            <label>Full Name</label>
                            <input type="text" data-list="references" data-index="${i}" data-field="name" value="${escapeHtml(item.name)}" placeholder="e.g., Dr. Ramesh Adhikari">
                        </div>
                        <div class="field">
                            <label>Role / Title</label>
                            <input type="text" data-list="references" data-index="${i}" data-field="role" value="${escapeHtml(item.role)}" placeholder="e.g., Manager / Professor">
                        </div>
                        <div class="field">
                            <label>Organization</label>
                            <input type="text" data-list="references" data-index="${i}" data-field="company" value="${escapeHtml(item.company)}" placeholder="Company or University">
                        </div>
                        <div class="field">
                            <label>Email / Phone</label>
                            <input type="text" data-list="references" data-index="${i}" data-field="contact" value="${escapeHtml(item.contact)}" placeholder="Contact info">
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    function renderSectionOrderList() {
        const container = document.getElementById('section-order-list');
        container.innerHTML = state.sectionOrder.map((key, i) => {
            const isOn = !!state.visibility[key];
            return `
                <div class="order-row">
                    <div class="order-row-meta">
                        <span>${escapeHtml(SECTION_LABELS[key] || key)}</span>
                        <span class="order-badge ${isOn ? 'on' : ''}">${isOn ? 'Shown' : 'Hidden'}</span>
                    </div>
                    <div class="entry-actions">
                        <button type="button" class="icon-btn" data-order-action="up" data-index="${i}" title="Move up" ${i === 0 ? 'disabled' : ''}>${ICONS.up}</button>
                        <button type="button" class="icon-btn" data-order-action="down" data-index="${i}" title="Move down" ${i === state.sectionOrder.length - 1 ? 'disabled' : ''}>${ICONS.down}</button>
                    </div>
                </div>
            `;
        }).join('');
    }

    function renderAllLists() {
        renderWorkList();
        renderEducationList();
        renderSkillsList();
        renderLanguagesList();
        renderProjectsList();
        renderCertificationsList();
        renderReferencesList();
        renderSectionOrderList();
    }

    /* Delegated handlers inside #cv-form */
    function bindListDelegation() {
        const form = document.getElementById('cv-form');

        form.addEventListener('submit', e => e.preventDefault());

        form.addEventListener('input', e => {
            const el = e.target;
            if (!el.dataset.list || !el.dataset.field) return;
            const list = state[el.dataset.list];
            const idx = Number(el.dataset.index);
            if (!Array.isArray(list) || !list[idx]) return;
            list[idx][el.dataset.field] = el.value;

            // Update card header summary live without losing input focus
            const card = el.closest('.entry-card');
            if (card) {
                const summaryEl = card.querySelector('.entry-title-summary');
                if (summaryEl) {
                    const item = list[idx];
                    summaryEl.textContent = item.role || item.degree || item.name || item.title || item.language || item.company || `Entry #${idx + 1}`;
                }
            }
            commitUpdate();
        });

        form.addEventListener('change', e => {
            const el = e.target;
            if (el.tagName !== 'SELECT' || !el.dataset.list || !el.dataset.field) return;
            const list = state[el.dataset.list];
            const idx = Number(el.dataset.index);
            if (!Array.isArray(list) || !list[idx]) return;
            list[idx][el.dataset.field] = el.value;
            commitUpdate();
        });

        form.addEventListener('click', e => {
            const actionBtn = e.target.closest('button[data-action]');
            if (actionBtn) {
                const { action, list: listKey } = actionBtn.dataset;
                const idx = Number(actionBtn.dataset.index);
                const arr = state[listKey];
                if (!Array.isArray(arr)) return;
                if (action === 'move-up') moveItem(arr, idx, -1);
                if (action === 'move-down') moveItem(arr, idx, 1);
                if (action === 'remove') arr.splice(idx, 1);
                commitUpdate({ renderLists: true });
                return;
            }

            const orderBtn = e.target.closest('button[data-order-action]');
            if (orderBtn) {
                const idx = Number(orderBtn.dataset.index);
                moveItem(state.sectionOrder, idx, orderBtn.dataset.orderAction === 'up' ? -1 : 1);
                renderSectionOrderList();
                commitUpdate();
            }
        });

        // Add buttons
        document.getElementById('add-work').addEventListener('click', () => {
            state.work.push({ id: uid('work'), role: '', company: '', location: '', duration: '', description: '' });
            state.visibility.work = true;
            document.getElementById('toggle-experience').checked = true;
            commitUpdate({ renderLists: true });
        });

        document.getElementById('add-education').addEventListener('click', () => {
            state.education.push({ id: uid('edu'), degree: '', institution: '', location: '', year: '', grade: '' });
            state.visibility.education = true;
            document.getElementById('toggle-education').checked = true;
            commitUpdate({ renderLists: true });
        });

        document.getElementById('add-language').addEventListener('click', () => {
            state.languages.push({ id: uid('lang'), language: '', proficiency: 'Fluent' });
            state.visibility.languages = true;
            document.getElementById('toggle-languages').checked = true;
            commitUpdate({ renderLists: true });
        });

        document.getElementById('add-project').addEventListener('click', () => {
            state.projects.push({ id: uid('proj'), name: '', tech: '', link: '', description: '' });
            state.visibility.projects = true;
            document.getElementById('toggle-projects').checked = true;
            commitUpdate({ renderLists: true });
        });

        document.getElementById('add-certification').addEventListener('click', () => {
            state.certifications.push({ id: uid('cert'), title: '', issuer: '', year: '' });
            state.visibility.certifications = true;
            document.getElementById('toggle-certifications').checked = true;
            commitUpdate({ renderLists: true });
        });

        document.getElementById('add-reference').addEventListener('click', () => {
            state.references.push({ id: uid('ref'), name: '', role: '', company: '', contact: '' });
            state.visibility.references = true;
            document.getElementById('toggle-references').checked = true;
            commitUpdate({ renderLists: true });
        });

        // Quick skill composer (supports comma-separated skills)
        const skillInput = document.getElementById('skill-input');
        const addSkillsFromInput = () => {
            const raw = skillInput.value.trim();
            if (!raw) return;
            const parts = raw.split(',').map(s => s.trim()).filter(Boolean);
            parts.forEach(name => {
                state.skills.push({ id: uid('sk'), name, level: 'Advanced' });
            });
            skillInput.value = '';
            state.visibility.skills = true;
            document.getElementById('toggle-skills').checked = true;
            commitUpdate({ renderLists: true });
        };

        document.getElementById('add-skill').addEventListener('click', addSkillsFromInput);
        skillInput.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ',') {
                e.preventDefault();
                addSkillsFromInput();
            }
        });
    }

    /* ------------------------------------------------------------
       CV Section HTML Builders
       ------------------------------------------------------------ */
    function formatDescriptionHtml(text) {
        const lines = String(text || '').split('\n').map(l => l.replace(/^[•\-*]\s*/, '').trim()).filter(Boolean);
        if (!lines.length) return '';
        if (lines.length === 1) {
            return `<p class="cv-entry-desc">${escapeHtml(lines[0])}</p>`;
        }
        return `<ul class="cv-bullets">${lines.map(l => `<li>${escapeHtml(l)}</li>`).join('')}</ul>`;
    }

    function buildPhotoHtml() {
        if (!state.visibility.photo || !state.basics.photo) return '';
        const shape = state.design.photoShape || 'circle';
        return `<img class="cv-photo shape-${escapeHtml(shape)}" src="${escapeHtml(state.basics.photo)}" alt="${escapeHtml(state.basics.name || 'Profile photo')}">`;
    }

    function buildContactItemsHtml() {
        const b = state.basics;
        const items = [];
        if (b.email) items.push(`<div class="cv-contact-item">${ICONS.mail}<a href="mailto:${escapeHtml(b.email)}">${escapeHtml(b.email)}</a></div>`);
        if (b.phone) items.push(`<div class="cv-contact-item">${ICONS.phone}<a href="tel:${escapeHtml(b.phone.replace(/\s+/g, ''))}">${escapeHtml(b.phone)}</a></div>`);
        if (b.address) items.push(`<div class="cv-contact-item">${ICONS.pin}<span>${escapeHtml(b.address)}</span></div>`);
        if (b.website) {
            const url = safeUrl(b.website);
            items.push(`<div class="cv-contact-item">${ICONS.globe}${url ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(cleanDisplayUrl(b.website))}</a>` : `<span>${escapeHtml(b.website)}</span>`}</div>`);
        }
        if (b.linkedin) {
            const url = safeUrl(b.linkedin);
            items.push(`<div class="cv-contact-item">${ICONS.linkedin}${url ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(cleanDisplayUrl(b.linkedin))}</a>` : `<span>${escapeHtml(b.linkedin)}</span>`}</div>`);
        }
        if (b.github) {
            const url = safeUrl(b.github);
            items.push(`<div class="cv-contact-item">${ICONS.github}${url ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(cleanDisplayUrl(b.github))}</a>` : `<span>${escapeHtml(b.github)}</span>`}</div>`);
        }
        return items.join('');
    }

    function buildSkillsInnerHtml() {
        const valid = state.skills.filter(s => s.name && s.name.trim());
        if (!valid.length) return '';
        const mode = state.design.skillDisplayMode || 'tags';
        if (mode === 'list') {
            return `<ul class="cv-skills-list">${valid.map(s => `<li>${escapeHtml(s.name)}</li>`).join('')}</ul>`;
        }
        if (mode === 'bars') {
            return `<div class="cv-skills-bars">${valid.map(s => {
                const pct = SKILL_LEVEL_PCT[s.level] || 75;
                return `
                    <div class="cv-skill-bar-row">
                        <div class="cv-skill-bar-label"><span>${escapeHtml(s.name)}</span><span>${escapeHtml(s.level || '')}</span></div>
                        <div class="cv-skill-track"><div class="cv-skill-fill" style="width:${pct}%"></div></div>
                    </div>
                `;
            }).join('')}</div>`;
        }
        return `<div class="cv-skills-tags">${valid.map(s => `<span class="cv-skill-tag">${escapeHtml(s.name)}</span>`).join('')}</div>`;
    }

    function buildSkillsSection() {
        if (!state.visibility.skills) return '';
        const inner = buildSkillsInnerHtml();
        if (!inner) return '';
        return `<section class="cv-section"><h3 class="cv-section-title">Skills</h3>${inner}</section>`;
    }

    function buildLanguagesSection() {
        if (!state.visibility.languages) return '';
        const valid = state.languages.filter(l => l.language && l.language.trim());
        if (!valid.length) return '';
        return `
            <section class="cv-section">
                <h3 class="cv-section-title">Languages</h3>
                <div class="cv-lang-list">
                    ${valid.map(l => `
                        <div class="cv-lang-item">
                            <span class="cv-lang-name">${escapeHtml(l.language)}</span>
                            <span class="cv-lang-level">${escapeHtml(l.proficiency || '')}</span>
                        </div>
                    `).join('')}
                </div>
            </section>
        `;
    }

    function buildPersonalDetailsSection(singleCol = false) {
        if (!state.visibility.personalDetails) return '';
        const pd = state.personalDetails;
        const rows = [
            ['Date of Birth', formatDateReadable(pd.dob)],
            ['Sex / Gender', pd.sex],
            ['Nationality', pd.nationality],
            ['Citizenship No.', pd.citizenshipNo],
            ['Marital Status', pd.maritalStatus],
            ['Contact Address', pd.contactAddress],
        ].filter(([, val]) => val && val.trim());

        if (!rows.length) return '';
        return `
            <section class="cv-section">
                <h3 class="cv-section-title">Personal Details</h3>
                <div class="cv-personal-grid ${singleCol ? 'single-col' : ''}">
                    ${rows.map(([label, val]) => `
                        <div class="cv-pd-row">
                            <span class="cv-pd-label">${escapeHtml(label)}:</span>
                            <span class="cv-pd-val">${escapeHtml(val)}</span>
                        </div>
                    `).join('')}
                </div>
            </section>
        `;
    }

    function buildSummarySection() {
        if (!state.visibility.summary || !state.summary.text.trim()) return '';
        return `
            <section class="cv-section">
                <h3 class="cv-section-title">${escapeHtml(state.summary.heading || 'Professional Summary')}</h3>
                <p class="cv-summary-text">${escapeHtml(state.summary.text)}</p>
            </section>
        `;
    }

    function buildWorkSection(isMinimal = false) {
        if (!state.visibility.work) return '';
        const valid = state.work.filter(w => w.role || w.company || w.description);
        if (!valid.length) return '';
        const itemsHtml = valid.map(w => {
            const sub = [w.company, w.location ? `<span class="cv-entry-loc">· ${escapeHtml(w.location)}</span>` : '']
                .filter(Boolean)
                .map((part, i) => (i === 0 ? escapeHtml(part) : part))
                .join(' ');
            if (isMinimal) {
                return `
                    <div class="cv-entry cv-min-row">
                        <div class="cv-entry-date">${escapeHtml(w.duration || '')}</div>
                        <div>
                            <div class="cv-entry-role">${escapeHtml(w.role || '')}</div>
                            ${sub ? `<div class="cv-entry-sub">${sub}</div>` : ''}
                            ${formatDescriptionHtml(w.description)}
                        </div>
                    </div>
                `;
            }
            return `
                <div class="cv-entry">
                    <div class="cv-entry-header">
                        <div class="cv-entry-role">${escapeHtml(w.role || w.company || '')}</div>
                        ${w.duration ? `<div class="cv-entry-date">${escapeHtml(w.duration)}</div>` : ''}
                    </div>
                    ${sub ? `<div class="cv-entry-sub">${sub}</div>` : ''}
                    ${formatDescriptionHtml(w.description)}
                </div>
            `;
        }).join('');

        return `<section class="cv-section"><h3 class="cv-section-title">Work Experience</h3>${itemsHtml}</section>`;
    }

    function buildEducationSection(isMinimal = false) {
        if (!state.visibility.education) return '';
        const valid = state.education.filter(e => e.degree || e.institution);
        if (!valid.length) return '';
        const itemsHtml = valid.map(e => {
            const metaParts = [e.institution, e.location].filter(Boolean).map(escapeHtml).join(', ');
            const gradeHtml = e.grade ? `<p class="cv-entry-desc"><strong>Grade:</strong> ${escapeHtml(e.grade)}</p>` : '';
            if (isMinimal) {
                return `
                    <div class="cv-entry cv-min-row">
                        <div class="cv-entry-date">${escapeHtml(e.year || '')}</div>
                        <div>
                            <div class="cv-entry-role">${escapeHtml(e.degree || '')}</div>
                            ${metaParts ? `<div class="cv-entry-sub">${metaParts}</div>` : ''}
                            ${gradeHtml}
                        </div>
                    </div>
                `;
            }
            return `
                <div class="cv-entry">
                    <div class="cv-entry-header">
                        <div class="cv-entry-role">${escapeHtml(e.degree || '')}</div>
                        ${e.year ? `<div class="cv-entry-date">${escapeHtml(e.year)}</div>` : ''}
                    </div>
                    ${metaParts ? `<div class="cv-entry-sub">${metaParts}</div>` : ''}
                    ${gradeHtml}
                </div>
            `;
        }).join('');

        return `<section class="cv-section"><h3 class="cv-section-title">Academic Qualification</h3>${itemsHtml}</section>`;
    }

    function buildProjectsSection() {
        if (!state.visibility.projects) return '';
        const valid = state.projects.filter(p => p.name || p.description);
        if (!valid.length) return '';
        return `
            <section class="cv-section">
                <h3 class="cv-section-title">Projects</h3>
                ${valid.map(p => {
                    const url = safeUrl(p.link);
                    const linkHtml = url ? `<a class="cv-proj-link" href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(cleanDisplayUrl(p.link))}</a>` : '';
                    return `
                        <div class="cv-entry">
                            <div class="cv-entry-header">
                                <div class="cv-entry-role">${escapeHtml(p.name || '')}${linkHtml}</div>
                                ${p.tech ? `<div class="cv-entry-date">${escapeHtml(p.tech)}</div>` : ''}
                            </div>
                            ${formatDescriptionHtml(p.description)}
                        </div>
                    `;
                }).join('')}
            </section>
        `;
    }

    function buildCertificationsSection() {
        if (!state.visibility.certifications) return '';
        const valid = state.certifications.filter(c => c.title || c.issuer);
        if (!valid.length) return '';
        return `
            <section class="cv-section">
                <h3 class="cv-section-title">Certifications &amp; Awards</h3>
                ${valid.map(c => `
                    <div class="cv-entry">
                        <div class="cv-entry-header">
                            <div class="cv-entry-role">${escapeHtml(c.title || '')}</div>
                            ${c.year ? `<div class="cv-entry-date">${escapeHtml(c.year)}</div>` : ''}
                        </div>
                        ${c.issuer ? `<div class="cv-entry-sub">${escapeHtml(c.issuer)}</div>` : ''}
                    </div>
                `).join('')}
            </section>
        `;
    }

    function buildReferencesSection() {
        if (!state.visibility.references) return '';
        if (state.referencesOnRequest) {
            return `
                <section class="cv-section">
                    <h3 class="cv-section-title">References</h3>
                    <p class="cv-summary-text">Available upon request.</p>
                </section>
            `;
        }
        const valid = state.references.filter(r => r.name);
        if (!valid.length) return '';
        return `
            <section class="cv-section">
                <h3 class="cv-section-title">References</h3>
                <div class="cv-ref-grid">
                    ${valid.map(r => `
                        <div class="cv-ref-item">
                            <div class="cv-ref-name">${escapeHtml(r.name)}</div>
                            ${r.role ? `<div class="cv-ref-meta">${escapeHtml(r.role)}</div>` : ''}
                            ${r.company ? `<div class="cv-ref-meta">${escapeHtml(r.company)}</div>` : ''}
                            ${r.contact ? `<div class="cv-ref-meta">${escapeHtml(r.contact)}</div>` : ''}
                        </div>
                    `).join('')}
                </div>
            </section>
        `;
    }

    function buildOrderedMainSections(excludeKeys = [], isMinimal = false) {
        const builders = {
            summary: () => buildSummarySection(),
            work: () => buildWorkSection(isMinimal),
            education: () => buildEducationSection(isMinimal),
            projects: () => buildProjectsSection(),
            certifications: () => buildCertificationsSection(),
            personalDetails: () => buildPersonalDetailsSection(false),
            references: () => buildReferencesSection(),
        };
        return state.sectionOrder
            .filter(key => !excludeKeys.includes(key) && builders[key])
            .map(key => builders[key]())
            .join('');
    }

    /* ------------------------------------------------------------
       4 CV Template Renderers
       ------------------------------------------------------------ */
    function renderCV() {
        const sheet = document.getElementById('cv-output');
        const template = state.design.template || 'modern';
        const font = state.design.font || 'sans';
        const size = state.design.pageSize || 'a4';

        sheet.className = `cv-sheet template-${template} font-${font} size-${size}`;

        const hasAnyContent =
            state.basics.name.trim() ||
            state.basics.headline.trim() ||
            state.basics.email.trim() ||
            state.summary.text.trim() ||
            state.work.length ||
            state.education.length ||
            state.skills.length;

        if (!hasAnyContent) {
            sheet.innerHTML = `
                <div class="cv-empty-placeholder" style="grid-column: 1 / -1;">
                    <h2>Your CV preview will appear here</h2>
                    <p>Start typing in the editor on the left, or click <strong>Sample</strong> in the top bar to load an example CV.</p>
                </div>
            `;
            requestAnimationFrame(updateZoom);
            return;
        }

        const b = state.basics;
        const kickerHtml = b.cvTitle.trim() ? `<div class="cv-doc-kicker">${escapeHtml(b.cvTitle)}</div>` : '';
        const photoHtml = buildPhotoHtml();
        const contactHtml = buildContactItemsHtml();

        if (template === 'modern') {
            const sidePersonal = buildPersonalDetailsSection(true);
            sheet.innerHTML = `
                <aside class="cv-sidebar">
                    ${photoHtml ? `<div class="cv-sidebar-photo">${photoHtml}</div>` : ''}
                    ${contactHtml ? `<section class="cv-section"><h3 class="cv-section-title">Contact</h3><div class="cv-contact-list">${contactHtml}</div></section>` : ''}
                    ${buildSkillsSection()}
                    ${buildLanguagesSection()}
                    ${sidePersonal}
                </aside>
                <div class="cv-main">
                    <header class="cv-header-main">
                        ${kickerHtml}
                        <h1 class="cv-name">${escapeHtml(b.name || 'Your Name')}</h1>
                        ${b.headline ? `<p class="cv-headline">${escapeHtml(b.headline)}</p>` : ''}
                    </header>
                    ${buildOrderedMainSections(['personalDetails'], false)}
                </div>
            `;
        } else if (template === 'executive') {
            sheet.innerHTML = `
                <header class="cv-exec-header">
                    <div class="cv-exec-identity">
                        ${kickerHtml}
                        <h1 class="cv-name">${escapeHtml(b.name || 'Your Name')}</h1>
                        ${b.headline ? `<p class="cv-headline">${escapeHtml(b.headline)}</p>` : ''}
                        ${contactHtml ? `<div class="cv-contact-inline">${contactHtml}</div>` : ''}
                    </div>
                    ${photoHtml}
                </header>
                ${buildOrderedMainSections([], false)}
                ${buildSkillsSection()}
                ${buildLanguagesSection()}
            `;
        } else if (template === 'minimal') {
            sheet.innerHTML = `
                <header class="cv-min-header">
                    <div>
                        ${kickerHtml}
                        <h1 class="cv-name">${escapeHtml(b.name || 'Your Name')}</h1>
                        ${b.headline ? `<p class="cv-headline">${escapeHtml(b.headline)}</p>` : ''}
                        ${contactHtml ? `<div class="cv-contact-inline">${contactHtml}</div>` : ''}
                    </div>
                    ${photoHtml}
                </header>
                ${buildOrderedMainSections([], true)}
                ${buildSkillsSection()}
                ${buildLanguagesSection()}
            `;
        } else if (template === 'accent') {
            sheet.innerHTML = `
                <header class="cv-banner-header">
                    ${photoHtml}
                    <div class="cv-banner-identity">
                        ${kickerHtml}
                        <h1 class="cv-name">${escapeHtml(b.name || 'Your Name')}</h1>
                        ${b.headline ? `<p class="cv-headline">${escapeHtml(b.headline)}</p>` : ''}
                        ${contactHtml ? `<div class="cv-banner-contact">${contactHtml}</div>` : ''}
                    </div>
                </header>
                <div class="cv-banner-body">
                    <div class="cv-banner-main">
                        ${buildOrderedMainSections(['personalDetails'], false)}
                    </div>
                    <aside class="cv-banner-side">
                        ${buildSkillsSection()}
                        ${buildLanguagesSection()}
                        ${buildPersonalDetailsSection(true)}
                    </aside>
                </div>
            `;
        }

        requestAnimationFrame(updateZoom);
    }

    /* ------------------------------------------------------------
       Zoom & Fit-to-Width
       ------------------------------------------------------------ */
    function updateZoom() {
        const viewport = document.getElementById('preview-viewport');
        const stage = document.getElementById('paper-stage');
        const sheet = document.getElementById('cv-output');
        if (!viewport || !stage || !sheet) return;

        const baseW = state.design.pageSize === 'letter' ? 816 : 794;
        const baseH = Math.max(sheet.scrollHeight, state.design.pageSize === 'letter' ? 1056 : 1123);

        if (zoomMode === 'fit') {
            const availW = viewport.clientWidth - 48;
            if (availW > 120) {
                zoomScale = Math.min(1, Math.max(0.38, availW / baseW));
            }
        }

        sheet.style.transform = `scale(${zoomScale})`;
        stage.style.width = `${Math.round(baseW * zoomScale)}px`;
        stage.style.height = `${Math.round(baseH * zoomScale)}px`;
        document.getElementById('zoom-readout').textContent = `${Math.round(zoomScale * 100)}%`;
    }

    function syncPrintPageSize() {
        if (!printPageStyleEl) {
            printPageStyleEl = document.createElement('style');
            printPageStyleEl.id = 'dynamic-print-page';
            document.head.appendChild(printPageStyleEl);
        }
        const sz = state.design.pageSize === 'letter' ? 'letter' : 'A4';
        printPageStyleEl.textContent = `@media print { @page { size: ${sz} portrait; margin: 0; } }`;
    }

    /* ------------------------------------------------------------
       Photo Upload with Client-Side Compression
       ------------------------------------------------------------ */
    function handlePhotoFile(file) {
        if (!file || !file.type.startsWith('image/')) {
            showToast('Please select a valid image file (PNG, JPG, or WebP).', 'error');
            return;
        }
        const reader = new FileReader();
        reader.onload = ev => {
            const img = new Image();
            img.onload = () => {
                const maxSide = 440;
                const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
                const canvas = document.createElement('canvas');
                canvas.width = Math.round(img.width * scale);
                canvas.height = Math.round(img.height * scale);
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                state.basics.photo = canvas.toDataURL('image/jpeg', 0.88);
                state.visibility.photo = true;
                document.getElementById('toggle-photo').checked = true;
                syncPhotoPreview();
                commitUpdate();
                showToast('Photo uploaded and saved locally.', 'success');
            };
            img.onerror = () => showToast('Could not read image file.', 'error');
            img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
    }

    /* ------------------------------------------------------------
       Exports: PDF, PNG, Print, JSON Backup
       ------------------------------------------------------------ */
    async function exportPdf() {
        if (typeof window.html2pdf === 'undefined') {
            showToast('PDF library is still loading. Try Print → Save as PDF or retry shortly.', 'error');
            return;
        }
        const btn = document.getElementById('btn-download-pdf');
        const originalText = btn.querySelector('span').textContent;
        btn.disabled = true;
        btn.querySelector('span').textContent = 'Generating…';

        const sheet = document.getElementById('cv-output');
        const prevTransform = sheet.style.transform;
        const format = state.design.pageSize === 'letter' ? 'letter' : 'a4';

        try {
            sheet.classList.add('exporting');
            sheet.style.transform = 'none';
            const opt = {
                margin: 0,
                filename: `${slugFilename('CV')}.pdf`,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2, useCORS: true, logging: false, scrollY: 0 },
                jsPDF: { unit: 'mm', format, orientation: 'portrait' },
                pagebreak: { mode: ['css', 'legacy'] },
            };
            await window.html2pdf().set(opt).from(sheet).save();
            showToast('PDF downloaded successfully!', 'success');
        } catch (err) {
            console.error(err);
            showToast('PDF export failed. Try using the Print button for vector PDF.', 'error');
        } finally {
            sheet.classList.remove('exporting');
            sheet.style.transform = prevTransform;
            btn.disabled = false;
            btn.querySelector('span').textContent = originalText;
            updateZoom();
        }
    }

    async function exportPng() {
        if (typeof window.html2pdf === 'undefined') {
            showToast('Export library is still loading. Please try again in a moment.', 'error');
            return;
        }
        const btn = document.getElementById('btn-download-png');
        btn.disabled = true;
        const sheet = document.getElementById('cv-output');
        const prevTransform = sheet.style.transform;
        try {
            sheet.classList.add('exporting');
            sheet.style.transform = 'none';
            const worker = window.html2pdf()
                .set({ html2canvas: { scale: 2, useCORS: true, logging: false, scrollY: 0 } })
                .from(sheet)
                .toCanvas();
            const canvas = await worker.get('canvas');
            const link = document.createElement('a');
            link.download = `${slugFilename('CV')}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
            showToast('PNG image downloaded!', 'success');
        } catch (err) {
            console.error(err);
            showToast('Could not generate PNG image.', 'error');
        } finally {
            sheet.classList.remove('exporting');
            sheet.style.transform = prevTransform;
            btn.disabled = false;
            updateZoom();
        }
    }

    function exportJson() {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${slugFilename('Backup')}.json`;
        link.click();
        URL.revokeObjectURL(url);
        showToast('CV backup exported as JSON.', 'success');
    }

    function importJsonFile(file) {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = ev => {
            try {
                const parsed = JSON.parse(ev.target.result);
                if (!parsed || typeof parsed !== 'object' || !parsed.basics) {
                    throw new Error('Invalid CV JSON format');
                }
                state = mergeWithDefaults(parsed);
                syncStaticInputsFromState();
                commitUpdate({ renderLists: true });
                showToast('CV imported successfully!', 'success');
            } catch {
                showToast('Invalid JSON backup file.', 'error');
            }
        };
        reader.readAsText(file);
    }

    /* ------------------------------------------------------------
       UI Chrome Event Bindings
       ------------------------------------------------------------ */
    function bindChromeEvents() {
        // Editor section tabs
        document.querySelectorAll('.editor-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                const target = tab.dataset.tab;
                document.querySelectorAll('.editor-tab').forEach(t => {
                    const active = t === tab;
                    t.classList.toggle('active', active);
                    t.setAttribute('aria-selected', String(active));
                });
                document.querySelectorAll('.tab-pane').forEach(pane => {
                    pane.classList.toggle('active', pane.dataset.pane === target);
                });
                document.getElementById('cv-form').scrollTop = 0;
            });
        });

        // Mobile view switcher
        document.querySelectorAll('.mobile-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                const view = tab.dataset.view;
                document.querySelector('.workspace').dataset.mobileView = view;
                document.querySelectorAll('.mobile-tab').forEach(t => t.classList.toggle('active', t === tab));
                if (view === 'preview') requestAnimationFrame(updateZoom);
            });
        });

        // Template switcher
        document.querySelectorAll('.seg-btn[data-template]').forEach(btn => {
            btn.addEventListener('click', () => {
                state.design.template = btn.dataset.template;
                document.querySelectorAll('.seg-btn[data-template]').forEach(b => b.classList.toggle('active', b === btn));
                commitUpdate();
            });
        });

        // Accent color swatches + custom picker
        document.querySelectorAll('.swatch[data-color]').forEach(sw => {
            sw.addEventListener('click', () => {
                const hex = sw.dataset.color;
                state.design.accent = hex;
                document.getElementById('custom-accent').value = hex;
                document.querySelectorAll('.swatch[data-color]').forEach(s => s.classList.toggle('active', s === sw));
                applyAccentVariables(hex);
                scheduleSave();
            });
        });
        document.getElementById('custom-accent').addEventListener('input', e => {
            const hex = e.target.value;
            state.design.accent = hex;
            document.querySelectorAll('.swatch[data-color]').forEach(s => {
                s.classList.toggle('active', s.dataset.color.toLowerCase() === hex.toLowerCase());
            });
            applyAccentVariables(hex);
            scheduleSave();
        });

        // Photo shape
        document.querySelectorAll('.shape-btn[data-shape]').forEach(btn => {
            btn.addEventListener('click', () => {
                state.design.photoShape = btn.dataset.shape;
                document.querySelectorAll('.shape-btn[data-shape]').forEach(b => b.classList.toggle('active', b === btn));
                syncPhotoPreview();
                commitUpdate();
            });
        });

        // Photo file input & drag/drop
        const photoInput = document.getElementById('photo-input');
        photoInput.addEventListener('change', e => {
            if (e.target.files[0]) handlePhotoFile(e.target.files[0]);
            photoInput.value = '';
        });

        document.getElementById('btn-remove-photo').addEventListener('click', () => {
            state.basics.photo = '';
            syncPhotoPreview();
            commitUpdate();
            showToast('Photo removed.');
        });

        const dropzone = document.getElementById('photo-dropzone');
        ['dragenter', 'dragover'].forEach(evName => {
            dropzone.addEventListener(evName, e => {
                e.preventDefault();
                dropzone.classList.add('dragover');
            });
        });
        ['dragleave', 'drop'].forEach(evName => {
            dropzone.addEventListener(evName, e => {
                e.preventDefault();
                dropzone.classList.remove('dragover');
            });
        });
        dropzone.addEventListener('drop', e => {
            const file = e.dataTransfer?.files?.[0];
            if (file) handlePhotoFile(file);
        });

        // Zoom controls
        document.getElementById('zoom-in').addEventListener('click', () => {
            zoomMode = 'manual';
            zoomScale = Math.min(1.4, Math.round((zoomScale + 0.1) * 100) / 100);
            updateZoom();
        });
        document.getElementById('zoom-out').addEventListener('click', () => {
            zoomMode = 'manual';
            zoomScale = Math.max(0.35, Math.round((zoomScale - 0.1) * 100) / 100);
            updateZoom();
        });
        document.getElementById('zoom-fit').addEventListener('click', () => {
            zoomMode = 'fit';
            updateZoom();
        });

        // Top bar actions
        document.getElementById('btn-sample').addEventListener('click', () => {
            openModal({
                title: 'Load sample CV?',
                bodyHtml: '<p>This will replace your current fields with polished example content so you can quickly preview templates and customize from there.</p>',
                buttons: [
                    { label: 'Cancel', className: 'btn btn-secondary btn-sm' },
                    {
                        label: 'Load Sample',
                        className: 'btn btn-primary btn-sm',
                        onClick: () => {
                            const currentPhoto = state.basics.photo;
                            state = createSampleState();
                            if (currentPhoto) state.basics.photo = currentPhoto;
                            syncStaticInputsFromState();
                            commitUpdate({ renderLists: true });
                            showToast('Sample CV loaded!', 'success');
                        },
                    },
                ],
            });
        });

        document.getElementById('btn-reset').addEventListener('click', () => {
            openModal({
                title: 'Clear all fields?',
                bodyHtml: '<p>This will erase all your current CV content from the editor and local auto-save. Consider exporting a JSON backup first.</p>',
                buttons: [
                    { label: 'Cancel', className: 'btn btn-secondary btn-sm' },
                    {
                        label: 'Clear Everything',
                        className: 'btn btn-danger btn-sm',
                        onClick: () => {
                            state = createEmptyState();
                            syncStaticInputsFromState();
                            commitUpdate({ renderLists: true });
                            showToast('All fields cleared.');
                        },
                    },
                ],
            });
        });

        document.getElementById('btn-export-json').addEventListener('click', exportJson);
        document.getElementById('btn-import').addEventListener('click', () => {
            document.getElementById('import-file-input').click();
        });
        document.getElementById('import-file-input').addEventListener('change', e => {
            if (e.target.files[0]) importJsonFile(e.target.files[0]);
            e.target.value = '';
        });

        document.getElementById('btn-download-pdf').addEventListener('click', exportPdf);
        document.getElementById('btn-download-png').addEventListener('click', exportPng);
        document.getElementById('btn-print').addEventListener('click', () => {
            syncPrintPageSize();
            window.print();
        });

        // About modal (replaces the old mismatched Nepali Radio Player popup)
        document.getElementById('btn-about').addEventListener('click', () => {
            openModal({
                title: 'About CV Maker',
                bodyHtml: `
                    <p><strong>CV Maker</strong> is a privacy-first, browser-based resume and curriculum vitae builder created by <strong>PR Chapagain</strong>.</p>
                    <p>All your data stays locally in your browser via <code>localStorage</code>. Nothing is uploaded to any server.</p>
                    <p>Visit the project repository on <a href="https://github.com/prchapagain/cv-maker" target="_blank" rel="noopener">GitHub</a> for updates, issues, and contributions.</p>
                `,
                buttons: [{ label: 'Close', className: 'btn btn-primary btn-sm' }],
            });
        });

        // Modal dismissal
        document.getElementById('modal-close').addEventListener('click', closeModal);
        document.getElementById('modal-backdrop').addEventListener('click', e => {
            if (e.target === e.currentTarget) closeModal();
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') closeModal();
        });

        // Responsive zoom recalculation
        if (typeof ResizeObserver !== 'undefined') {
            const ro = new ResizeObserver(() => {
                if (zoomMode === 'fit') updateZoom();
            });
            ro.observe(document.getElementById('preview-viewport'));
        } else {
            window.addEventListener('resize', () => {
                if (zoomMode === 'fit') updateZoom();
            });
        }
    }

    /* ------------------------------------------------------------
       Initialize Application
       ------------------------------------------------------------ */
    function init() {
        syncStaticInputsFromState();
        bindStaticInputs();
        bindListDelegation();
        bindChromeEvents();
        renderAllLists();
        renderCV();
        updateCompleteness();
        setSaveStatus('saved', 'Auto-save enabled');
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
