(() => {
  'use strict';

  // Konfigurasi identitas aplikasi & penerima WhatsApp
  const APP_CONFIG = {
    appName: 'Website LSP Keuangan Jagadhita Nusantara (LSP KJN)',
    designerGroup: 'Kelompok Perancang LSP KJN',
    waNumber: '6282147836034'
  };

  const STORAGE_KEY = 'usability_hub_state_v3';
  const THEME_KEY = 'usability_hub_theme';
  const DEFAULT_FIGMA_URL = 'https://www.figma.com/proto/SDp90eO4p0Gk1um3l5e2Gd/Tugas-2---Wireframe---Prototype?node-id=0-1&p=f&t=LgzAAaDR8Iwy6gmq-0&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A558';

  const HEURISTIC_PRINCIPLES = [
    {
      id: 1,
      name: 'Visibility of System Status',
      titleId: 'Kejelasan Status Sistem',
      hint: 'Sistem memberi tanda yang jelas kepada pengguna tentang halaman atau proses yang sedang aktif.',
      check: 'Apakah menu navigasi memberi tanda halaman yang sedang dibuka? Apakah tombol tampak merespons saat diklik?',
      example: 'Contoh masalah: Menu "Tentang Kami" di atas tidak berubah warna saat halaman tersebut dibuka.'
    },
    {
      id: 2,
      name: 'Match Between System and the Real World',
      titleId: 'Kesesuaian dengan Dunia Nyata',
      hint: 'Bahasa, istilah, dan ikon mudah dipahami pengguna awam sesuai kebiasaan sehari-hari.',
      check: 'Apakah semua teks sudah berbahasa jelas (bukan teks dummy/Lorem ipsum) dan istilahnya familiar?',
      example: 'Contoh masalah: Masih ditemukan teks dummy "Lorem ipsum" pada deskripsi beranda dan berita.'
    },
    {
      id: 3,
      name: 'User Control and Freedom',
      titleId: 'Kendali & Kebebasan Pengguna',
      hint: 'Tersedia jalan keluar yang mudah (tombol kembali, tutup, atau batal) saat pengguna salah klik.',
      check: 'Jika masuk ke halaman detail skema/pendaftaran, apakah mudah kembali ke halaman sebelumnya?',
      example: 'Contoh masalah: Tidak tersedia tombol "Kembali" atau breadcrumb pada halaman detail.'
    },
    {
      id: 4,
      name: 'Consistency and Standards',
      titleId: 'Konsistensi & Standar',
      hint: 'Warna, bentuk tombol, ukuran teks, dan istilah seragam di seluruh halaman.',
      check: 'Apakah gaya tombol, kartu, warna aksen, dan nama menu di header & footer sudah konsisten?',
      example: 'Contoh masalah: Istilah menu di bagian atas ("Sertifikasi") berbeda dengan di bagian footer.'
    },
    {
      id: 5,
      name: 'Error Prevention',
      titleId: 'Pencegahan Kesalahan',
      hint: 'Desain membantu mencegah pengguna melakukan salah input atau salah aksi sejak awal.',
      check: 'Apakah form memiliki label/placeholder jelas, tanda wajib isi, atau konfirmasi sebelum kirim?',
      example: 'Contoh masalah: Kolom formulir tidak memberi petunjuk format nomor telepon/email yang benar.'
    },
    {
      id: 6,
      name: 'Recognition Rather Than Recall',
      titleId: 'Mudah Dikenali Tanpa Menghafal',
      hint: 'Informasi penting dan fungsi ikon langsung terlihat jelas tanpa memaksa pengguna menebak.',
      check: 'Apakah setiap ikon, angka statistik, dan kartu skema memiliki keterangan yang jelas?',
      example: 'Contoh masalah: Ikon atau singkatan istilah ditampilkan tanpa penjelasan singkat.'
    },
    {
      id: 7,
      name: 'Flexibility and Efficiency of Use',
      titleId: 'Fleksibilitas & Efisiensi Penggunaan',
      hint: 'Navigasi cepat dan efisien untuk menemukan informasi penting tanpa langkah berbelit.',
      check: 'Apakah pengguna bisa menemukan skema sertifikasi atau kontak dengan cepat (mis. tombol pintas/pencarian)?',
      example: 'Contoh masalah: Belum ada kotak pencarian atau filter kategori pada daftar skema sertifikasi.'
    },
    {
      id: 8,
      name: 'Aesthetic and Minimalist Design',
      titleId: 'Desain Estetis & Minimalis',
      hint: 'Tampilan rapi, kontras teks terbaca tajam, dan tidak dipenuhi informasi yang bertumpuk.',
      check: 'Apakah jarak antar elemen lega, ukuran teks mudah dibaca, dan warna teks kontras dengan latar?',
      example: 'Contoh masalah: Teks putih di atas latar hijau muda pada kartu berita kurang kontras sehingga sulit dibaca.'
    },
    {
      id: 9,
      name: 'Help Users Recognize, Diagnose, and Recover from Errors',
      titleId: 'Bantuan Mengenali & Mengatasi Error',
      hint: 'Pesan kesalahan (jika ada) ditulis dengan bahasa manusia yang jelas beserta solusinya.',
      check: 'Apakah sudah dirancang tampilan pesan error/validasi saat pengguna salah mengisi data?',
      example: 'Contoh masalah: Belum ada rancangan state/pesan validasi ketika input formulir kosong atau salah.'
    },
    {
      id: 10,
      name: 'Help and Documentation',
      titleId: 'Bantuan & Dokumentasi',
      hint: 'Tersedia panduan alur, FAQ, atau kontak bantuan yang mudah ditemukan pengguna baru.',
      check: 'Apakah calon peserta sertifikasi bisa melihat alur pendaftaran, syarat, atau kontak bantuan?',
      example: 'Contoh masalah: Belum tersedia bagian FAQ atau panduan langkah-langkah mengikuti sertifikasi.'
    }
  ];

  const SEVERITY_LEVELS = [
    { score: 0, label: 'No Problem', desc: 'Tidak ditemukan masalah usability.' },
    { score: 1, label: 'Cosmetic', desc: 'Masalah kosmetik, tidak mengganggu penggunaan secara berarti.' },
    { score: 2, label: 'Minor', desc: 'Masalah kecil yang dapat mengganggu kenyamanan.' },
    { score: 3, label: 'Major', desc: 'Masalah serius yang menghambat penyelesaian tugas.' },
    { score: 4, label: 'Catastrophe', desc: 'Masalah sangat serius yang menyebabkan tugas penting tidak dapat diselesaikan.' }
  ];

  // Sesuai persis dengan kalimat pada dokumen resmi KUESIONER SYSTEM USABILITY SCALE (SUS)
  const SUS_STATEMENTS = [
    'Saya berpikir akan menggunakan sistem ini lagi.',
    'Saya merasa sistem ini terlalu rumit untuk digunakan.',
    'Saya merasa sistem ini mudah digunakan.',
    'Saya membutuhkan bantuan orang lain atau tenaga teknis untuk dapat menggunakan sistem ini.',
    'Saya merasa fitur-fitur dalam sistem ini terintegrasi dengan baik.',
    'Saya merasa terdapat terlalu banyak ketidakkonsistenan dalam sistem ini.',
    'Saya membayangkan kebanyakan orang akan mudah mempelajari penggunaan sistem ini dengan cepat.',
    'Saya merasa sistem ini sangat sulit digunakan.',
    'Saya merasa sangat percaya diri saat menggunakan sistem ini.',
    'Saya perlu mempelajari banyak hal terlebih dahulu sebelum dapat menggunakan sistem ini.'
  ];

  const LIKERT_LABELS = [
    { val: 1, short: 'STS', full: 'Sangat Tidak Setuju' },
    { val: 2, short: 'TS', full: 'Tidak Setuju' },
    { val: 3, short: 'N', full: 'Netral' },
    { val: 4, short: 'S', full: 'Setuju' },
    { val: 5, short: 'SS', full: 'Sangat Setuju' }
  ];

  const todayISO = () => new Date().toISOString().slice(0, 10);

  function createDefaultState() {
    return {
      step: 'intro', // 'intro' | 'workspace'
      completed: false,
      firstMethod: 'sus', // 'sus' | 'heuristic'
      mode: 'sus', // active stage: 'sus' | 'heuristic'
      susFileName: '',
      heuristicFileName: '',
      mobilePane: 'figma',
      figmaExpanded: false,
      heuristicStep: 1, // 1..10 = principles, 11 = conclusion
      profile: {
        name: '',
        nim: '',
        group: ''
      },
      heuristic: {
        date: todayISO(),
        priorityFix: '',
        items: HEURISTIC_PRINCIPLES.map((p) => ({
          id: p.id,
          decision: null, // null | 'ok' | 'issue'
          noIssue: false,
          issue: '',
          location: '',
          evidenceImage: '',
          severity: null
        }))
      },
      sus: {
        date: todayISO(),
        answers: Array(10).fill(null)
      }
    };
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const def = createDefaultState();
      return {
        ...def,
        ...parsed,
        profile: { ...def.profile, ...(parsed.profile || {}) },
        heuristic: {
          ...def.heuristic,
          ...(parsed.heuristic || {}),
          items: def.heuristic.items.map((item, idx) => ({
            ...item,
            ...(parsed.heuristic?.items?.[idx] || {})
          }))
        },
        sus: {
          ...def.sus,
          ...(parsed.sus || {}),
          answers: Array.isArray(parsed.sus?.answers) && parsed.sus.answers.length === 10
            ? parsed.sus.answers
            : def.sus.answers
        }
      };
    } catch {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ---------- Theme ----------
  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.querySelectorAll('.theme-icon-label').forEach((el) => {
      el.textContent = isDark ? '☀' : '☾';
    });
    document.querySelectorAll('.theme-text-label').forEach((el) => {
      el.textContent = isDark ? 'Terang' : 'Gelap';
    });
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || 'light';
    applyTheme(saved);
    document.querySelectorAll('.btn-theme-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
      });
    });
  }

  // ---------- Figma Embed ----------
  function toFigmaEmbedUrl(rawUrl) {
    try {
      const u = new URL(rawUrl.trim());
      if (u.pathname.startsWith('/embed')) return rawUrl;
      u.searchParams.set('scaling', 'scale-down-width');
      u.searchParams.set('content-scaling', 'fixed');
      return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(u.toString())}`;
    } catch {
      return '';
    }
  }

  function initFigmaEmbed() {
    const iframe = document.getElementById('figma-iframe');
    const loading = document.getElementById('figma-loading');
    const statusDot = document.getElementById('figma-status-dot');
    const statusText = document.getElementById('figma-status-text');
    const openExt = document.getElementById('figma-open-external');

    openExt.href = DEFAULT_FIGMA_URL;

    iframe.addEventListener('load', () => {
      if (!iframe.dataset.src) return;
      loading.classList.add('hidden');
      statusDot.className = 'w-2 h-2 rounded-full bg-emerald-500 shrink-0';
      statusText.textContent = 'Prototype aktif — silakan klik menu & scroll halaman';
    });

    document.getElementById('btn-expand-figma').addEventListener('click', () => {
      state.figmaExpanded = !state.figmaExpanded;
      saveState();
      renderSplitWidths();
    });
  }

  function ensureFigmaLoaded() {
    const iframe = document.getElementById('figma-iframe');
    const embedUrl = toFigmaEmbedUrl(DEFAULT_FIGMA_URL);
    if (embedUrl && iframe.dataset.src !== embedUrl) {
      iframe.src = embedUrl;
      iframe.dataset.src = embedUrl;
    }
    renderSplitWidths();
  }

  function renderSplitWidths() {
    const figmaPane = document.getElementById('figma-pane');
    const expandBtn = document.getElementById('btn-expand-figma');
    figmaPane.classList.toggle('lg:w-[60%]', !state.figmaExpanded);
    figmaPane.classList.toggle('lg:w-[72%]', state.figmaExpanded);
    if (expandBtn) {
      expandBtn.textContent = state.figmaExpanded ? 'Perkecil Prototype' : 'Perlebar Prototype';
    }
  }

  function renderMobilePane() {
    const figmaPane = document.getElementById('figma-pane');
    const formPane = document.getElementById('form-pane');
    const showFigma = state.mobilePane === 'figma';

    figmaPane.classList.toggle('hidden', !showFigma);
    figmaPane.classList.toggle('flex', showFigma);
    figmaPane.classList.add('lg:flex');

    formPane.classList.toggle('hidden', showFigma);
    formPane.classList.toggle('flex', !showFigma);
    formPane.classList.add('lg:flex');

    document.querySelectorAll('.mobile-pane-tab').forEach((btn) => {
      const active = btn.dataset.mobilePane === state.mobilePane;
      btn.className = active
        ? 'mobile-pane-tab py-1 px-2 rounded bg-white text-slate-900 shadow-sm'
        : 'mobile-pane-tab py-1 px-2 rounded text-white/90';
    });
  }

  // ---------- Stage 1: Intro ----------
  function bindIntroEvents() {
    const form = document.getElementById('intro-form');
    const nameEl = document.getElementById('intro-name');
    const nimEl = document.getElementById('intro-nim');
    const groupEl = document.getElementById('intro-group');

    nameEl.value = state.profile.name || '';
    nimEl.value = state.profile.nim || '';
    groupEl.value = state.profile.group || '';

    const methodRadio = form.querySelector(`input[name="intro-method"][value="${state.firstMethod}"]`);
    if (methodRadio) methodRadio.checked = true;

    const pairs = [
      [nameEl, 'err-intro-name'],
      [nimEl, 'err-intro-nim'],
      [groupEl, 'err-intro-group']
    ];

    pairs.forEach(([input, errId]) => {
      input.addEventListener('input', () => {
        if (input.value.trim()) {
          document.getElementById(errId).classList.add('hidden');
          input.classList.remove('border-rose-500');
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let firstInvalid = null;

      pairs.forEach(([input, errId]) => {
        const empty = !input.value.trim();
        document.getElementById(errId).classList.toggle('hidden', !empty);
        input.classList.toggle('border-rose-500', empty);
        if (empty && !firstInvalid) firstInvalid = input;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const chosenFirst = form.querySelector('input[name="intro-method"]:checked')?.value || 'sus';
      state.profile = {
        name: nameEl.value.trim(),
        nim: nimEl.value.trim(),
        group: groupEl.value.trim()
      };
      state.firstMethod = chosenFirst;
      state.mode = chosenFirst;
      state.completed = false;
      state.step = 'workspace';
      state.mobilePane = 'form';
      state.heuristic.date = todayISO();
      state.sus.date = todayISO();
      saveState();
      const appShell = document.getElementById('app-shell');
    appShell.addEventListener('scroll', () => {
      appShell.scrollTop = 0;
      appShell.scrollLeft = 0;
    });

    renderApp();
    });
  }

  // ---------- Completion Checkers ----------
  function isHeuristicItemComplete(it) {
    if (it.decision === 'ok' || it.noIssue) return true;
    if (it.decision === 'issue') {
      return it.issue.trim().length > 0 && it.severity !== null && it.severity > 0;
    }
    return false;
  }

  function isHeuristicAllComplete() {
    return state.heuristic.items.every(isHeuristicItemComplete) && state.heuristic.priorityFix.trim().length > 0;
  }

  function isSusAllComplete() {
    return computeSusScore(state.sus.answers) !== null;
  }

  function computeHeuristicSummary() {
    const items = state.heuristic.items;
    const completedPrinciples = items.filter(isHeuristicItemComplete).length;
    const conclusionDone = state.heuristic.priorityFix.trim().length > 0 ? 1 : 0;
    const problemItems = items.filter((it) => !it.noIssue && it.decision === 'issue' && (it.severity ?? 0) > 0);

    const maxSeverity = problemItems.reduce((max, it) => Math.max(max, it.severity ?? 0), 0);
    const highestItems = problemItems.filter((it) => it.severity === maxSeverity && maxSeverity > 0);
    const sevMeta = SEVERITY_LEVELS.find((s) => s.score === maxSeverity);

    const highestText = highestItems.length > 0
      ? `Severity ${maxSeverity} (${sevMeta.label}) — ` +
        highestItems.map((it) => `#${it.id} ${HEURISTIC_PRINCIPLES[it.id - 1].name}`).join(', ')
      : 'Tidak ditemukan masalah (Severity 0)';

    return {
      completedPrinciples,
      totalDone: completedPrinciples + conclusionDone,
      totalSteps: 11,
      problemCount: problemItems.length,
      maxSeverity,
      highestText,
      problemItems
    };
  }

  function computeSusScore(answers) {
    if (!Array.isArray(answers) || answers.some((v) => v === null || v === undefined)) return null;
    let sum = 0;
    for (let i = 0; i < 10; i++) {
      const s = Number(answers[i]);
      sum += i % 2 === 0 ? s - 1 : 5 - s;
    }
    return Number((sum * 2.5).toFixed(1));
  }

  function interpretSusScore(score) {
    if (score === null) return '';
    if (score >= 85) return 'Grade A · Sangat Baik (Acceptable)';
    if (score >= 72) return 'Grade B · Baik (Acceptable)';
    if (score >= 68) return 'Grade C · Cukup Baik (Acceptable)';
    if (score >= 51) return 'Grade D · Kurang (Marginal)';
    return 'Grade F · Buruk (Not Acceptable)';
  }

  // ---------- Render Dual-Stage Tabs & Stepper ----------
  function renderStageTabs() {
    const tabsEl = document.getElementById('stage-tabs');
    const secondMethod = state.firstMethod === 'sus' ? 'heuristic' : 'sus';
    const order = [state.firstMethod, secondMethod];

    tabsEl.innerHTML = order.map((m, idx) => {
      const isSus = m === 'sus';
      const done = isSus ? isSusAllComplete() : isHeuristicAllComplete();
      const active = !state.completed && state.mode === m;
      const label = isSus ? 'SUS Test' : 'Heuristic';

      let cls = 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400';
      if (active) {
        cls = 'border-[#438EB9] bg-[#438EB9] text-white font-semibold';
      } else if (done) {
        cls = 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-medium';
      }

      return `
        <button type="button" data-switch-mode="${m}" class="stage-tab-btn h-8 px-2.5 rounded-md border text-xs flex items-center justify-center gap-1.5 transition-colors ${cls}">
          <span>Tahap ${idx + 1}: ${label}</span>
          ${done ? '<span>✓</span>' : ''}
        </button>
      `;
    }).join('');
  }

  function renderHeuristicStepper() {
    const stepperEl = document.getElementById('heuristic-stepper');
    if (state.mode !== 'heuristic' || state.completed) {
      stepperEl.classList.add('hidden');
      return;
    }
    stepperEl.classList.remove('hidden');

    const pills = HEURISTIC_PRINCIPLES.map((p, idx) => {
      const it = state.heuristic.items[idx];
      const active = state.heuristicStep === p.id;
      const done = isHeuristicItemComplete(it);
      const hasIssue = done && it.decision === 'issue';

      let cls = 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900';
      let suffix = '';
      if (active) {
        cls = 'border-[#438EB9] bg-[#438EB9] text-white font-semibold';
      } else if (done && !hasIssue) {
        cls = 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300';
        suffix = ' ✓';
      } else if (hasIssue) {
        cls = 'border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300';
        suffix = ` (${it.severity})`;
      }

      return `
        <button type="button" data-h-step="${p.id}" title="${p.id}. ${escapeHtml(p.name)}" class="h-step-pill shrink-0 h-7 px-2.5 rounded text-[11px] border transition-colors ${cls}">
          ${p.id}${suffix}
        </button>
      `;
    });

    const summaryActive = state.heuristicStep === 11;
    const summaryDone = state.heuristic.priorityFix.trim().length > 0;
    const sumCls = summaryActive
      ? 'border-[#438EB9] bg-[#438EB9] text-white font-semibold'
      : summaryDone
        ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
        : 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900';

    pills.push(`
      <button type="button" data-h-step="11" class="h-step-pill shrink-0 h-7 px-2.5 rounded text-[11px] border transition-colors ${sumCls}">
        Kesimpulan${summaryDone && !summaryActive ? ' ✓' : ''}
      </button>
    `);

    stepperEl.innerHTML = pills.join('');
  }

  // ---------- Render Heuristic Current Step ----------
  function renderHeuristicCurrentStep() {
    const container = document.getElementById('heuristic-step-container');
    const step = state.heuristicStep;

    if (step === 11) {
      const summary = computeHeuristicSummary();
      const suggestedLocations = summary.problemItems
        .filter((it) => it.location.trim())
        .map((it) => it.location.trim());
      const uniqueLocs = [...new Set(suggestedLocations)];

      container.innerHTML = `
        <div class="space-y-5">
          <div>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-[#438EB9] dark:text-sky-400">Kesimpulan Heuristic Evaluation</span>
            <h2 class="text-base font-semibold text-slate-900 dark:text-white mt-0.5">Ringkasan &amp; Prioritas Perbaikan</h2>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Periksa kembali hasil 10 prinsip Anda dan isi prioritas perbaikan di bawah.</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
              <span class="block text-xs text-slate-500 dark:text-slate-400">1. Jumlah masalah ditemukan</span>
              <span class="text-xl font-bold text-slate-900 dark:text-white mt-0.5 block">${summary.problemCount} Masalah</span>
            </div>
            <div class="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
              <span class="block text-xs text-slate-500 dark:text-slate-400">2. Masalah severity tertinggi</span>
              <span class="text-xs font-medium text-slate-800 dark:text-slate-200 mt-1 block leading-snug">${escapeHtml(summary.highestText)}</span>
            </div>
          </div>

          <div class="space-y-1.5">
            <label for="h-priority-fix" class="block text-xs font-semibold text-slate-800 dark:text-slate-200">
              3. Bagian prototype yang paling perlu diperbaiki <span class="text-rose-500">*</span>
            </label>
            ${uniqueLocs.length > 0 ? `
              <p class="text-[11px] text-slate-500 dark:text-slate-400">
                Lokasi temuan Anda: <em>${escapeHtml(uniqueLocs.join(', '))}</em>
              </p>
            ` : ''}
            <textarea
              id="h-priority-fix"
              rows="3"
              placeholder="${summary.problemCount === 0 ? 'Tuliskan "Secara keseluruhan sudah baik, tidak ada perbaikan mendesak" atau saran pengembangan...' : 'Sebutkan halaman/bagian yang paling mendesak diperbaiki...'}"
              class="w-full p-3 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:border-brand"
            >${escapeHtml(state.heuristic.priorityFix)}</textarea>
          </div>

          <div class="space-y-2">
            <span class="block text-xs font-semibold text-slate-700 dark:text-slate-300">Rekap 10 Prinsip (Klik untuk mengedit)</span>
            <div class="border border-slate-200 dark:border-slate-800 rounded-lg divide-y divide-slate-200 dark:divide-slate-800 text-xs">
              ${HEURISTIC_PRINCIPLES.map((p, idx) => {
                const it = state.heuristic.items[idx];
                const ok = isHeuristicItemComplete(it);
                let badge = '<span class="text-rose-600 dark:text-rose-400 font-medium">Belum lengkap</span>';
                if (ok && it.decision === 'ok') {
                  badge = '<span class="text-emerald-600 dark:text-emerald-400">Aman (0)</span>';
                } else if (ok && it.decision === 'issue') {
                  badge = `<span class="text-amber-600 dark:text-amber-400 font-medium">Severity ${it.severity}</span>`;
                }
                return `
                  <button type="button" data-jump-step="${p.id}" class="w-full px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-slate-50 dark:hover:bg-slate-900">
                    <span class="truncate text-slate-700 dark:text-slate-200">${p.id}. ${escapeHtml(p.name)}</span>
                    <span class="shrink-0">${badge}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
      return;
    }

    const p = HEURISTIC_PRINCIPLES[step - 1];
    const item = state.heuristic.items[step - 1];
    const isOk = item.decision === 'ok';
    const isIssue = item.decision === 'issue';

    container.innerHTML = `
      <div class="space-y-5">
        <div class="space-y-1.5">
          <span class="text-[11px] font-semibold uppercase tracking-wider text-[#438EB9] dark:text-sky-400">Prinsip ${p.id} dari 10</span>
          <h2 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
            ${escapeHtml(p.name)}
          </h2>
          <p class="text-xs font-medium text-slate-600 dark:text-slate-300">${escapeHtml(p.titleId)} — ${escapeHtml(p.hint)}</p>
        </div>

        <div class="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs">
          <p class="text-slate-800 dark:text-slate-200"><strong>Apa yang perlu dicek?</strong><br/>${escapeHtml(p.check)}</p>
          <p class="text-slate-500 dark:text-slate-400 text-[11px]">${escapeHtml(p.example)}</p>
        </div>

        <div class="space-y-2">
          <span class="block text-xs font-semibold text-slate-800 dark:text-slate-200">Apakah ditemukan masalah pada prinsip ini?</span>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              data-decision="ok"
              class="h-decision-btn p-3 rounded-lg border text-left transition-colors ${isOk ? 'border-emerald-600 bg-emerald-50/80 dark:bg-emerald-950/40 dark:border-emerald-500' : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900'}"
            >
              <span class="block text-xs font-semibold ${isOk ? 'text-emerald-800 dark:text-emerald-300' : 'text-slate-800 dark:text-slate-200'}">✓ Tidak Ada Masalah</span>
              <span class="block text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Sudah sesuai (Severity 0)</span>
            </button>

            <button
              type="button"
              data-decision="issue"
              class="h-decision-btn p-3 rounded-lg border text-left transition-colors ${isIssue ? 'border-amber-500 bg-amber-50/80 dark:bg-amber-950/30 dark:border-amber-500' : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900'}"
            >
              <span class="block text-xs font-semibold ${isIssue ? 'text-amber-900 dark:text-amber-300' : 'text-slate-800 dark:text-slate-200'}">⚠ Ada Masalah</span>
              <span class="block text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Catat temuan, bukti &amp; severity 1–4</span>
            </button>
          </div>
        </div>

        ${isOk ? `
          <div class="p-3.5 rounded-lg border border-emerald-200 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/20 flex items-center justify-between gap-3">
            <span class="text-xs text-emerald-800 dark:text-emerald-300">Tercatat: <strong>Tidak ditemukan masalah</strong> (Severity 0).</span>
            <button type="button" id="btn-quick-next" class="shrink-0 h-8 px-3 text-xs font-medium rounded bg-emerald-600 hover:bg-emerald-700 text-white">
              Lanjut →
            </button>
          </div>
        ` : ''}

        ${isIssue ? `
          <div class="space-y-4 pt-1 border-t border-slate-200 dark:border-slate-800">
            <div>
              <label for="h-issue-textarea" class="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1">
                1. Temuan Permasalahan <span class="text-rose-500">*</span>
              </label>
              <textarea
                id="h-issue-textarea"
                rows="3"
                placeholder="Jelaskan masalah usability yang Anda temukan pada prototype..."
                class="w-full p-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:border-brand"
              >${escapeHtml(item.issue === 'Tidak ditemukan masalah' ? '' : item.issue)}</textarea>
            </div>

            <div>
              <label for="h-location-text" class="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1">
                2. Lokasi / Bukti (Nama Halaman &amp; Screenshot)
              </label>
              <input
                id="h-location-text"
                type="text"
                value="${escapeHtml(item.location)}"
                placeholder="Contoh: Halaman Beranda — Section Berita Terbaru"
                class="w-full h-9 px-3 text-xs sm:text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:border-brand mb-2"
              />

              <div class="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  id="btn-capture-evidence"
                  class="h-8 px-3 text-xs font-medium rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200"
                >
                  📷 Tangkap Layar Prototype
                </button>
                <label class="relative overflow-hidden h-8 px-3 text-xs font-medium rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 inline-flex items-center cursor-pointer">
                  📎 Upload Gambar
                  <input type="file" id="file-upload-evidence" accept="image/*" class="sr-only" />
                </label>
                <span class="text-[11px] text-slate-400">atau <kbd class="px-1 py-0.5 border rounded">Ctrl/Cmd+V</kbd> tempel screenshot</span>
              </div>

              ${item.evidenceImage ? `
                <div class="mt-2.5 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex items-start justify-between gap-3">
                  <img src="${item.evidenceImage}" alt="Bukti temuan" class="max-h-36 rounded border border-slate-200 dark:border-slate-700 object-contain" />
                  <button type="button" id="btn-remove-evidence" class="text-xs text-rose-600 dark:text-rose-400 hover:underline shrink-0">Hapus</button>
                </div>
              ` : ''}
            </div>

            <div>
              <span class="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                3. Tingkat Keparahan / Severity (1–4) <span class="text-rose-500">*</span>
              </span>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                ${SEVERITY_LEVELS.slice(1).map((sev) => {
                  const checked = item.severity === sev.score;
                  return `
                    <label class="p-2.5 rounded-lg border text-xs cursor-pointer flex items-start gap-2 transition-colors ${checked ? 'border-brand bg-sky-50/80 dark:bg-sky-950/40 dark:border-sky-600' : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900'}">
                      <input
                        type="radio"
                        name="active-severity"
                        value="${sev.score}"
                        class="h-severity-radio mt-0.5 text-brand focus:ring-0"
                        ${checked ? 'checked' : ''}
                      />
                      <span>
                        <strong class="block text-slate-900 dark:text-white">${sev.score} — ${sev.label}</strong>
                        <span class="text-[11px] text-slate-500 dark:text-slate-400 leading-snug block mt-0.5">${sev.desc}</span>
                      </span>
                    </label>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  // ---------- Evidence Capture ----------
  function compressImageSource(source, sx, sy, sw, sh) {
    const maxWidth = 720;
    const scale = sw > maxWidth ? maxWidth / sw : 1;
    const targetW = Math.max(1, Math.round(sw * scale));
    const targetH = Math.max(1, Math.round(sh * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(source, sx, sy, sw, sh, 0, 0, targetW, targetH);
    return canvas.toDataURL('image/jpeg', 0.78);
  }

  function saveEvidenceFromFile(principleId, file) {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        state.heuristic.items[principleId - 1].evidenceImage = compressImageSource(img, 0, 0, img.width, img.height);
        saveState();
        renderHeuristicCurrentStep();
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  async function captureFigmaEvidence(principleId) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
      Swal.fire({
        icon: 'info',
        title: 'Gunakan Paste atau Upload',
        text: 'Browser membatasi tangkap layar otomatis pada mode file lokal. Ambil screenshot layar Anda lalu tekan Ctrl/Cmd + V di halaman ini, atau klik Upload Gambar.',
        confirmButtonColor: '#438EB9'
      });
      return;
    }

    let stream = null;
    try {
      stream = await navigator.mediaDevices.getDisplayMedia({
        video: { displaySurface: 'browser' },
        audio: false,
        preferCurrentTab: true
      });

      const video = document.createElement('video');
      video.srcObject = stream;
      video.muted = true;
      await video.play();
      await new Promise((r) => setTimeout(r, 150));

      const figmaPane = document.getElementById('figma-pane');
      const rect = figmaPane && !figmaPane.classList.contains('hidden')
        ? figmaPane.getBoundingClientRect()
        : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };

      const scaleX = video.videoWidth / window.innerWidth;
      const scaleY = video.videoHeight / window.innerHeight;
      const dataUrl = compressImageSource(
        video,
        Math.max(0, Math.round(rect.left * scaleX)),
        Math.max(0, Math.round(rect.top * scaleY)),
        Math.max(1, Math.round(rect.width * scaleX)),
        Math.max(1, Math.round(rect.height * scaleY))
      );

      state.heuristic.items[principleId - 1].evidenceImage = dataUrl;
      saveState();
      renderHeuristicCurrentStep();
    } catch (err) {
      if (err?.name !== 'AbortError' && err?.name !== 'NotAllowedError') {
        Swal.fire({
          icon: 'info',
          title: 'Gagal Menangkap Layar',
          text: 'Silakan ambil screenshot manual lalu tekan Ctrl/Cmd + V atau gunakan tombol Upload Gambar.',
          confirmButtonColor: '#438EB9'
        });
      }
    } finally {
      if (stream) stream.getTracks().forEach((t) => t.stop());
    }
  }

  function bindHeuristicWorkspaceEvents() {
    document.getElementById('stage-tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('.stage-tab-btn');
      if (!btn) return;
      state.completed = false;
      state.mode = btn.dataset.switchMode;
      saveState();
      renderWorkspace();
      document.getElementById('form-scroll-body').scrollTop = 0;
    });

    document.getElementById('heuristic-stepper').addEventListener('click', (e) => {
      const btn = e.target.closest('.h-step-pill');
      if (!btn) return;
      state.heuristicStep = Number(btn.dataset.hStep);
      saveState();
      renderWorkspace();
      document.getElementById('form-scroll-body').scrollTop = 0;
    });

    const stepContainer = document.getElementById('heuristic-step-container');

    stepContainer.addEventListener('click', (e) => {
      const decisionBtn = e.target.closest('.h-decision-btn');
      if (decisionBtn) {
        const decision = decisionBtn.dataset.decision;
        const item = state.heuristic.items[state.heuristicStep - 1];
        item.decision = decision;
        if (decision === 'ok') {
          item.noIssue = true;
          item.issue = 'Tidak ditemukan masalah';
          item.severity = 0;
        } else {
          item.noIssue = false;
          if (item.issue === 'Tidak ditemukan masalah') item.issue = '';
          if (item.severity === 0) item.severity = null;
        }
        saveState();
        renderWorkspace();
        return;
      }

      if (e.target.closest('#btn-quick-next')) {
        state.heuristicStep = Math.min(11, state.heuristicStep + 1);
        saveState();
        renderWorkspace();
        document.getElementById('form-scroll-body').scrollTop = 0;
        return;
      }

      if (e.target.closest('#btn-capture-evidence')) {
        captureFigmaEvidence(state.heuristicStep);
        return;
      }

      if (e.target.closest('#btn-remove-evidence')) {
        state.heuristic.items[state.heuristicStep - 1].evidenceImage = '';
        saveState();
        renderHeuristicCurrentStep();
        return;
      }

      const jumpBtn = e.target.closest('[data-jump-step]');
      if (jumpBtn) {
        state.heuristicStep = Number(jumpBtn.dataset.jumpStep);
        saveState();
        renderWorkspace();
        document.getElementById('form-scroll-body').scrollTop = 0;
      }
    });

    stepContainer.addEventListener('input', (e) => {
      if (e.target.id === 'h-issue-textarea') {
        const item = state.heuristic.items[state.heuristicStep - 1];
        item.issue = e.target.value;
        saveState();
        renderProgressHeader();
        renderStageTabs();
        renderHeuristicStepper();
        renderWorkspaceFooter();
      } else if (e.target.id === 'h-location-text') {
        const item = state.heuristic.items[state.heuristicStep - 1];
        item.location = e.target.value;
        saveState();
      } else if (e.target.id === 'h-priority-fix') {
        state.heuristic.priorityFix = e.target.value;
        saveState();
        renderProgressHeader();
        renderStageTabs();
        renderHeuristicStepper();
        renderWorkspaceFooter();
      }
    });

    stepContainer.addEventListener('change', (e) => {
      if (e.target.classList.contains('h-severity-radio')) {
        const item = state.heuristic.items[state.heuristicStep - 1];
        item.severity = Number(e.target.value);
        saveState();
        renderWorkspace();
      } else if (e.target.id === 'file-upload-evidence') {
        const file = e.target.files?.[0];
        if (file) saveEvidenceFromFile(state.heuristicStep, file);
      }
    });

    document.addEventListener('paste', (e) => {
      if (state.step !== 'workspace' || state.mode !== 'heuristic' || state.completed) return;
      if (state.heuristicStep < 1 || state.heuristicStep > 10) return;
      const item = state.heuristic.items[state.heuristicStep - 1];
      if (item.decision !== 'issue') return;

      const clipItems = e.clipboardData?.items;
      if (!clipItems) return;
      for (const ci of clipItems) {
        if (ci.type.startsWith('image/')) {
          e.preventDefault();
          saveEvidenceFromFile(state.heuristicStep, ci.getAsFile());
          break;
        }
      }
    });
  }

  // ---------- Render SUS ----------
  function renderSusQuestions() {
    const scrollBody = document.getElementById('form-scroll-body');
    const prevScrollTop = scrollBody ? scrollBody.scrollTop : 0;
    const container = document.getElementById('sus-questions');

    container.innerHTML = SUS_STATEMENTS.map((stmt, idx) => {
      const val = state.sus.answers[idx];
      const answered = val !== null;
      return `
        <div id="sus-card-${idx}" class="relative p-3.5 rounded-lg border transition-colors ${answered ? 'border-emerald-300/80 dark:border-emerald-800/70 bg-white dark:bg-slate-950' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950'} space-y-3">
          <div class="flex items-start justify-between gap-2">
            <p class="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 leading-snug">
              <span class="font-semibold text-slate-500 dark:text-slate-400 mr-1">${idx + 1}.</span>${escapeHtml(stmt)}
            </p>
            ${answered ? '<span class="shrink-0 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">✓</span>' : ''}
          </div>

          <div class="grid grid-cols-5 gap-1.5" role="radiogroup" aria-label="Pernyataan ${idx + 1}">
            ${LIKERT_LABELS.map((opt) => {
              const checked = val === opt.val;
              return `
                <button
                  type="button"
                  role="radio"
                  aria-checked="${checked}"
                  data-idx="${idx}"
                  data-val="${opt.val}"
                  class="sus-opt-btn py-2 px-1 rounded-md border text-center transition-colors focus:outline-none ${checked ? 'bg-[#438EB9] text-white border-[#438EB9]' : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-400'}"
                >
                  <span class="block text-xs font-bold">${opt.val}</span>
                  <span class="block text-[10px] opacity-85 truncate">${opt.short}</span>
                </button>
              `;
            }).join('')}
          </div>

          <div class="flex justify-between text-[10px] text-slate-400">
            <span>1 = Sangat Tidak Setuju</span>
            <span>3 = Netral</span>
            <span>5 = Sangat Setuju</span>
          </div>
        </div>
      `;
    }).join('');

    if (scrollBody) {
      scrollBody.scrollTop = prevScrollTop;
    }
  }

  function bindSusEvents() {
    document.getElementById('sus-questions').addEventListener('click', (e) => {
      const btn = e.target.closest('.sus-opt-btn');
      if (!btn) return;
      const idx = Number(btn.dataset.idx);
      state.sus.answers[idx] = Number(btn.dataset.val);
      saveState();
      renderSusQuestions();
      renderProgressHeader();
      renderStageTabs();
      renderWorkspaceFooter();
    });
  }

  // ---------- Workspace Header, Footer & Completion View ----------
  function renderProgressHeader() {
    const profEl = document.getElementById('workspace-profile');
    const progCountEl = document.getElementById('progress-count');
    const progBarEl = document.getElementById('progress-bar-fill');

    const { name, nim, group } = state.profile;
    profEl.textContent = `${name} (${nim}) · ${group}`;

    if (state.completed) {
      progCountEl.textContent = '2 / 2 metode selesai ✓';
      progBarEl.style.width = '100%';
      return;
    }

    if (state.mode === 'heuristic') {
      const sum = computeHeuristicSummary();
      const pct = Math.round((sum.totalDone / sum.totalSteps) * 100);
      progCountEl.textContent = `Heuristic: ${sum.completedPrinciples}/10 prinsip`;
      progBarEl.style.width = `${pct}%`;
    } else {
      const answered = state.sus.answers.filter((v) => v !== null).length;
      const pct = Math.round((answered / 10) * 100);
      progCountEl.textContent = `SUS: ${answered}/10 pernyataan`;
      progBarEl.style.width = `${pct}%`;
    }
  }

  function renderWorkspaceFooter() {
    const footer = document.getElementById('workspace-footer');

    if (state.completed) {
      footer.classList.add('hidden');
      return;
    }
    footer.classList.remove('hidden');

    const susDone = isSusAllComplete();
    const heuDone = isHeuristicAllComplete();

    if (state.mode === 'heuristic') {
      const step = state.heuristicStep;
      const nextBtnHtml = step < 11
        ? `<button type="button" id="btn-next-step" class="h-9 px-4 text-xs font-medium rounded-md bg-[#438EB9] hover:bg-[#367599] text-white">
             ${step === 10 ? 'Ke Kesimpulan →' : 'Selanjutnya →'}
           </button>`
        : !susDone
          ? `<button type="button" id="btn-proceed-other" class="h-9 px-4 text-xs sm:text-sm font-semibold rounded-md bg-[#438EB9] hover:bg-[#367599] text-white">
               Simpan &amp; Lanjut ke SUS Test →
             </button>`
          : `<button type="button" id="btn-finish-both" class="h-9 px-5 text-xs sm:text-sm font-semibold rounded-md bg-emerald-600 hover:bg-emerald-700 text-white">
               Selesai &amp; Unduh 2 PDF
             </button>`;

      footer.innerHTML = `
        <button
          type="button"
          id="btn-prev-step"
          ${step === 1 ? 'disabled' : ''}
          class="h-9 px-3.5 text-xs font-medium rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-900"
        >
          ← Sebelumnya
        </button>
        <span class="text-xs text-slate-500 dark:text-slate-400">
          ${step <= 10 ? `Prinsip ${step} / 10` : 'Kesimpulan Heuristic'}
        </span>
        ${nextBtnHtml}
      `;
    } else {
      const answered = state.sus.answers.filter((v) => v !== null).length;
      const actionBtnHtml = !heuDone
        ? `<button type="button" id="btn-proceed-other" class="h-9 px-4 text-xs sm:text-sm font-semibold rounded-md bg-[#438EB9] hover:bg-[#367599] text-white">
             Simpan &amp; Lanjut ke Heuristic →
           </button>`
        : `<button type="button" id="btn-finish-both" class="h-9 px-5 text-xs sm:text-sm font-semibold rounded-md bg-emerald-600 hover:bg-emerald-700 text-white">
             Selesai &amp; Unduh 2 PDF
           </button>`;

      footer.innerHTML = `
        <span class="text-xs text-slate-500 dark:text-slate-400">
          ${answered === 10 ? 'SUS lengkap ✓' : `Sisa ${10 - answered} pernyataan`}
        </span>
        ${actionBtnHtml}
      `;
    }
  }

  function renderCompletedView() {
    const box = document.getElementById('completed-card-content');
    const waUrl = buildCombinedWhatsAppUrl();
    const hSum = computeHeuristicSummary();
    const susScore = computeSusScore(state.sus.answers);

    box.innerHTML = `
      <div class="space-y-1.5 border-b border-slate-200 dark:border-slate-800 pb-4">
        <span class="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">✓ Kedua Pengujian Selesai</span>
        <h2 class="text-lg font-bold text-slate-900 dark:text-white">Terima Kasih, ${escapeHtml(state.profile.name)}!</h2>
        <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
          Kedua dokumen PDF resmi (<strong>Kuesioner SUS</strong> dan <strong>Form Heuristic Evaluation</strong>) telah diunduh ke perangkat Anda.
        </p>
      </div>

      <!-- Ringkasan Kedua Hasil -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div class="p-3.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
          <span class="font-semibold text-[#438EB9] dark:text-sky-400 block">1. Hasil Kuesioner SUS</span>
          <p class="text-lg font-bold text-slate-900 dark:text-white">${susScore}</p>
          <p class="text-[11px] text-slate-500 dark:text-slate-400">${escapeHtml(interpretSusScore(susScore))}</p>
          <button type="button" id="btn-dl-sus" class="mt-2 w-full h-8 px-2.5 rounded border border-slate-300 dark:border-slate-700 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-200">
            Unduh PDF SUS
          </button>
        </div>

        <div class="p-3.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
          <span class="font-semibold text-[#438EB9] dark:text-sky-400 block">2. Hasil Heuristic Evaluation</span>
          <p class="text-lg font-bold text-slate-900 dark:text-white">${hSum.problemCount} Masalah</p>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">${escapeHtml(hSum.highestText)}</p>
          <button type="button" id="btn-dl-heuristic" class="mt-2 w-full h-8 px-2.5 rounded border border-slate-300 dark:border-slate-700 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-200">
            Unduh PDF Heuristic
          </button>
        </div>
      </div>

      <!-- Tombol Utama Kirim Keduanya ke WhatsApp -->
      <div class="space-y-2.5 pt-1">
        <div class="p-3 rounded-lg bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-900 dark:text-emerald-200 leading-relaxed">
          <strong>Langkah Terakhir:</strong> Klik tombol WhatsApp di bawah, lalu <strong>lampirkan kedua file PDF</strong> (<code>${escapeHtml(state.susFileName)}</code> dan <code>${escapeHtml(state.heuristicFileName)}</code>) pada chat yang terbuka.
        </div>
        <a
          href="${waUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="w-full h-11 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
        >
          Kirim Kedua Hasil ke WhatsApp (082147836034) ↗
        </a>
      </div>

      <div class="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
        <button type="button" id="btn-back-to-edit" class="text-slate-600 dark:text-slate-400 hover:underline">
          ← Edit Jawaban
        </button>
        <button type="button" id="btn-new-tester" class="text-rose-600 dark:text-rose-400 font-medium hover:underline">
          Mulai Penguji Baru
        </button>
      </div>
    `;
  }

  function renderWorkspace() {
    renderStageTabs();
    renderProgressHeader();
    renderHeuristicStepper();

    const viewH = document.getElementById('view-heuristic');
    const viewS = document.getElementById('view-sus');
    const viewC = document.getElementById('view-completed');

    if (state.completed) {
      viewH.classList.add('hidden');
      viewS.classList.add('hidden');
      viewC.classList.remove('hidden');
      renderCompletedView();
    } else {
      viewC.classList.add('hidden');
      const isH = state.mode === 'heuristic';
      viewH.classList.toggle('hidden', !isH);
      viewS.classList.toggle('hidden', isH);
      if (isH) renderHeuristicCurrentStep();
      else renderSusQuestions();
    }

    renderWorkspaceFooter();
  }

  function renderApp() {
    const isIntro = state.step !== 'workspace';
    document.documentElement.classList.toggle('workspace-locked', !isIntro);
    window.scrollTo(0, 0);

    document.getElementById('page-intro').classList.toggle('hidden', !isIntro);
    const shell = document.getElementById('app-shell');
    shell.classList.toggle('hidden', isIntro);
    shell.classList.toggle('flex', !isIntro);

    if (!isIntro) {
      ensureFigmaLoaded();
      renderMobilePane();
      renderWorkspace();
    }
  }

  // =========================================================================
  // NATIVE VECTOR PDF GENERATORS (jsPDF + AutoTable — 100% Anti-Blank Putih)
  // =========================================================================

  function safeSlug(text, fallback) {
    return (text || fallback).trim().replace(/[^a-zA-Z0-9_-]+/g, '_');
  }

  function generateSusPdf() {
    const jsPDFCtor = window.jspdf?.jsPDF;
    if (!jsPDFCtor) {
      window.print();
      return 'Kuesioner_SUS.pdf';
    }

    const doc = new jsPDFCtor({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const p = state.profile;
    const answers = state.sus.answers;
    const marginX = 18;
    let cursorY = 20;

    // Judul
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.text('KUESIONER SYSTEM USABILITY SCALE (SUS)', 105, cursorY, { align: 'center' });
    cursorY += 10;

    // A. Identitas Pengujian
    doc.setFontSize(10.5);
    doc.text('A. Identitas Pengujian', marginX, cursorY);
    cursorY += 3;

    const respondentIdentity = p.nim ? `${p.name} (${p.nim})` : (p.name || '-');
    doc.autoTable({
      startY: cursorY,
      margin: { left: marginX, right: marginX },
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 10,
        textColor: [0, 0, 0],
        lineColor: [40, 40, 40],
        lineWidth: 0.25,
        cellPadding: 2.8
      },
      headStyles: {
        fillColor: [255, 255, 255],
        textColor: [0, 0, 0],
        fontStyle: 'bold',
        halign: 'center'
      },
      columnStyles: {
        0: { cellWidth: 44 },
        1: { cellWidth: 'auto' }
      },
      head: [['Keterangan', 'Isian']],
      body: [
        ['Nama aplikasi', APP_CONFIG.appName],
        ['Kelompok perancang', APP_CONFIG.designerGroup],
        ['Nama responden', respondentIdentity],
        ['Kelompok responden', p.group || '-']
      ]
    });

    cursorY = doc.lastAutoTable.finalY + 9;

    // B. Petunjuk Pengisian
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.text('B. Petunjuk Pengisian', marginX, cursorY);
    cursorY += 6;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    const intro1 = doc.splitTextToSize(
      'Silakan mencoba prototype aplikasi yang diberikan terlebih dahulu sesuai dengan skenario tugas.',
      174
    );
    doc.text(intro1, marginX, cursorY);
    cursorY += intro1.length * 5 + 2;

    const intro2 = doc.splitTextToSize(
      'Setelah mencoba prototype, berikan penilaian terhadap setiap pernyataan berdasarkan pengalaman Anda.',
      174
    );
    doc.text(intro2, marginX, cursorY);
    cursorY += intro2.length * 5 + 3;

    const scaleLines = [
      'Skala penilaian:',
      '1 = Sangat Tidak Setuju',
      '2 = Tidak Setuju',
      '3 = Netral',
      '4 = Setuju',
      '5 = Sangat Setuju'
    ];
    scaleLines.forEach((line, idx) => {
      doc.text(line, marginX, cursorY);
      cursorY += idx === 0 ? 5.5 : 5;
    });

    cursorY += 4;

    // C. Pernyataan SUS
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.text('C. Pernyataan SUS', marginX, cursorY);
    cursorY += 3;

    doc.autoTable({
      startY: cursorY,
      margin: { left: marginX, right: marginX },
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 9.8,
        textColor: [0, 0, 0],
        lineColor: [40, 40, 40],
        lineWidth: 0.25,
        cellPadding: 2.8,
        valign: 'middle'
      },
      headStyles: {
        fillColor: [255, 255, 255],
        textColor: [0, 0, 0],
        fontStyle: 'bold',
        halign: 'center'
      },
      columnStyles: {
        0: { cellWidth: 11, halign: 'left' },
        1: { cellWidth: 118, halign: 'left' },
        2: { cellWidth: 9, halign: 'center' },
        3: { cellWidth: 9, halign: 'center' },
        4: { cellWidth: 9, halign: 'center' },
        5: { cellWidth: 9, halign: 'center' },
        6: { cellWidth: 9, halign: 'center' }
      },
      head: [['No.', 'Pernyataan', '1', '2', '3', '4', '5']],
      body: SUS_STATEMENTS.map((stmt, idx) => [String(idx + 1), stmt, '', '', '', '', '']),
      didDrawCell: (data) => {
        // Gambar kotak checkbox vektor tajam pada kolom skor 1..5 (index 2..6)
        if (data.section === 'body' && data.column.index >= 2 && data.column.index <= 6) {
          const scoreCol = data.column.index - 1; // 1..5
          const selected = answers[data.row.index] === scoreCol;
          const size = 3.5;
          const bx = data.cell.x + (data.cell.width - size) / 2;
          const by = data.cell.y + (data.cell.height - size) / 2;

          doc.setDrawColor(30, 30, 30);
          doc.setLineWidth(0.28);
          doc.rect(bx, by, size, size);

          if (selected) {
            doc.setDrawColor(0, 0, 0);
            doc.setLineWidth(0.6);
            doc.line(bx + 0.65, by + 1.85, bx + 1.5, by + 2.75);
            doc.line(bx + 1.5, by + 2.75, bx + 2.95, by + 0.75);
          }
        }
      }
    });

    let endY = doc.lastAutoTable.finalY + 9;
    if (endY > 278) {
      doc.addPage();
      endY = 20;
    }
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text('Terima kasih atas partisipasi Anda.', marginX, endY);

    const filename = `1_Kuesioner_SUS_${safeSlug(p.name, 'Responden')}_${safeSlug(p.nim, todayISO())}.pdf`;
    doc.save(filename);
    return filename;
  }

  function generateHeuristicPdf() {
    const jsPDFCtor = window.jspdf?.jsPDF;
    if (!jsPDFCtor) {
      window.print();
      return 'Form_Heuristic_Evaluation.pdf';
    }

    const doc = new jsPDFCtor({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const p = state.profile;
    const h = state.heuristic;
    const summary = computeHeuristicSummary();
    const marginX = 18;
    let cursorY = 20;

    // Judul
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.text('FORM HEURISTIC EVALUATION', 105, cursorY, { align: 'center' });
    cursorY += 10;

    // A. Identitas Pengujian
    doc.setFontSize(10.5);
    doc.text('A. Identitas Pengujian', marginX, cursorY);
    cursorY += 3;

    const evaluatorIdentity = p.nim ? `${p.name} (${p.nim})` : (p.name || '-');
    doc.autoTable({
      startY: cursorY,
      margin: { left: marginX, right: marginX },
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 10,
        textColor: [0, 0, 0],
        lineColor: [40, 40, 40],
        lineWidth: 0.25,
        cellPadding: 2.8
      },
      headStyles: {
        fillColor: [255, 255, 255],
        textColor: [0, 0, 0],
        fontStyle: 'bold',
        halign: 'center'
      },
      columnStyles: {
        0: { cellWidth: 44 },
        1: { cellWidth: 'auto' }
      },
      head: [['Keterangan', 'Isian']],
      body: [
        ['Nama aplikasi', APP_CONFIG.appName],
        ['Kelompok perancang', APP_CONFIG.designerGroup],
        ['Kelompok evaluator', p.group || '-'],
        ['Nama evaluator', evaluatorIdentity],
        ['Tanggal pengujian', h.date || todayISO()]
      ]
    });

    cursorY = doc.lastAutoTable.finalY + 9;

    // B. Petunjuk Pengisian
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.text('B. Petunjuk Pengisian', marginX, cursorY);
    cursorY += 6;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    const petunjuk1 = doc.splitTextToSize(
      'Periksa prototype berdasarkan 10 prinsip heuristik Nielsen. Jika ditemukan masalah, tuliskan permasalahan dan lokasi pada prototype, kemudian tentukan tingkat keparahannya (severity rating).',
      174
    );
    doc.text(petunjuk1, marginX, cursorY);
    cursorY += petunjuk1.length * 5 + 2;

    doc.text('Jika tidak ditemukan masalah, tuliskan "Tidak ditemukan masalah".', marginX, cursorY);
    cursorY += 8;

    // C. Tabel Evaluasi
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.text('C. Tabel Evaluasi', marginX, cursorY);
    cursorY += 3;

    // Hitung ukuran gambar bukti per baris sebelum render tabel
    const imageLayouts = h.items.map((it) => {
      if (!it.evidenceImage) return null;
      try {
        const props = doc.getImageProperties(it.evidenceImage);
        const maxW = 33;
        const maxH = 25;
        const ratio = Math.min(maxW / props.width, maxH / props.height);
        return {
          w: Math.max(8, props.width * ratio),
          h: Math.max(6, props.height * ratio)
        };
      } catch {
        return null;
      }
    });

    doc.autoTable({
      startY: cursorY,
      margin: { left: marginX, right: marginX },
      theme: 'grid',
      rowPageBreak: 'avoid',
      styles: {
        font: 'helvetica',
        fontSize: 9.5,
        textColor: [0, 0, 0],
        lineColor: [40, 40, 40],
        lineWidth: 0.25,
        cellPadding: 2.5,
        valign: 'top'
      },
      headStyles: {
        fillColor: [255, 255, 255],
        textColor: [0, 0, 0],
        fontStyle: 'bold',
        halign: 'center'
      },
      columnStyles: {
        0: { cellWidth: 11, halign: 'left' },
        1: { cellWidth: 46, halign: 'left' },
        2: { cellWidth: 56, halign: 'left' },
        3: { cellWidth: 39, halign: 'left' },
        4: { cellWidth: 22, halign: 'center' }
      },
      head: [['No.', 'Prinsip Heuristik Nielsen', 'Temuan Permasalahan', 'Lokasi/Bukti', 'Severity\n(0-4)']],
      body: h.items.map((it, idx) => [
        String(it.id),
        HEURISTIC_PRINCIPLES[idx].name,
        it.issue || 'Tidak ditemukan masalah',
        it.location || (it.evidenceImage ? '' : '-'),
        String(it.severity ?? 0)
      ]),
      didParseCell: (data) => {
        if (data.section === 'body' && data.column.index === 3) {
          const layout = imageLayouts[data.row.index];
          if (layout) {
            const locText = h.items[data.row.index].location || '';
            const lines = locText ? doc.splitTextToSize(locText, 34) : [];
            const offsetY = lines.length > 0 ? lines.length * 4.2 + 3.5 : 2.5;
            data.cell.styles.minCellHeight = Math.max(data.cell.styles.minCellHeight || 0, offsetY + layout.h + 3);
          }
        }
      },
      didDrawCell: (data) => {
        if (data.section === 'body' && data.column.index === 3) {
          const it = h.items[data.row.index];
          const layout = imageLayouts[data.row.index];
          if (it.evidenceImage && layout) {
            const locText = it.location || '';
            const lines = locText ? doc.splitTextToSize(locText, data.cell.width - 5) : [];
            const offsetY = lines.length > 0 ? lines.length * 4.2 + 3.5 : 2.5;
            const imgX = data.cell.x + 2.5;
            const imgY = data.cell.y + offsetY;
            try {
              doc.addImage(it.evidenceImage, 'JPEG', imgX, imgY, layout.w, layout.h);
            } catch {
              // Abaikan jika format gambar tidak didukung
            }
          }
        }
      }
    });

    cursorY = doc.lastAutoTable.finalY + 8;
    if (cursorY > 235) {
      doc.addPage();
      cursorY = 20;
    }

    // D. Skala Severity Rating
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.text('D. Skala Severity Rating', marginX, cursorY);
    cursorY += 3;

    doc.autoTable({
      startY: cursorY,
      margin: { left: marginX, right: marginX },
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 9.5,
        textColor: [0, 0, 0],
        lineColor: [40, 40, 40],
        lineWidth: 0.25,
        cellPadding: 2.5
      },
      headStyles: {
        fillColor: [255, 255, 255],
        textColor: [0, 0, 0],
        fontStyle: 'bold',
        halign: 'center'
      },
      columnStyles: {
        0: { cellWidth: 14, halign: 'left' },
        1: { cellWidth: 28, halign: 'left' },
        2: { cellWidth: 'auto', halign: 'left' }
      },
      head: [['Skor', 'Tingkat', 'Keterangan']],
      body: SEVERITY_LEVELS.map((s) => [String(s.score), s.label, s.desc])
    });

    cursorY = doc.lastAutoTable.finalY + 9;
    if (cursorY > 245) {
      doc.addPage();
      cursorY = 20;
    }

    // E. Kesimpulan Evaluasi
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.text('E. Kesimpulan Evaluasi', marginX, cursorY);
    cursorY += 6;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);

    const conclusions = [
      `1.  Jumlah masalah yang ditemukan: ${summary.problemCount}`,
      `2.  Masalah dengan severity tertinggi: ${summary.highestText}`,
      `3.  Bagian prototype yang paling perlu diperbaiki: ${h.priorityFix || '-'}`
    ];

    conclusions.forEach((itemText) => {
      const wrapped = doc.splitTextToSize(itemText, 170);
      if (cursorY + wrapped.length * 5 > 280) {
        doc.addPage();
        cursorY = 20;
      }
      doc.text(wrapped, marginX + 3, cursorY);
      cursorY += wrapped.length * 5 + 2;
    });

    const filename = `2_Form_Heuristic_Evaluation_${safeSlug(p.name, 'Evaluator')}_${safeSlug(p.nim, todayISO())}.pdf`;
    doc.save(filename);
    return filename;
  }

  function buildCombinedWhatsAppUrl() {
    const p = state.profile;
    const susScore = computeSusScore(state.sus.answers);
    const hSum = computeHeuristicSummary();

    const lines = [
      'Halo, berikut hasil *Pengujian Usability (SUS & Heuristic Evaluation)* Prototype LSP KJN:',
      '',
      '*Identitas Penguji*',
      `- Nama: ${p.name}`,
      `- NIM: ${p.nim}`,
      `- Kelompok: ${p.group}`,
      '',
      '*1. Hasil Kuesioner SUS*',
      `- Skor SUS: ${susScore} (${interpretSusScore(susScore)})`,
      '',
      '*2. Hasil Heuristic Evaluation*',
      `- Jumlah Masalah: ${hSum.problemCount}`,
      `- Severity Tertinggi: ${hSum.highestText}`,
      `- Prioritas Perbaikan: ${state.heuristic.priorityFix}`,
      '',
      '(Kedua file PDF — Form SUS & Form Heuristic Evaluation — terlampir)'
    ];

    return `https://wa.me/${APP_CONFIG.waNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  // ---------- Stage Transition & Final Submit ----------
  function validateSusOrScroll() {
    const missingIdx = state.sus.answers.findIndex((v) => v === null);
    if (missingIdx !== -1) {
      state.mode = 'sus';
      saveState();
      renderWorkspace();
      const card = document.getElementById(`sus-card-${missingIdx}`);
      const scrollBody = document.getElementById('form-scroll-body');
      if (card && scrollBody) {
        const targetTop = card.offsetTop - scrollBody.offsetTop - 16;
        scrollBody.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
      }
      card?.classList.add('border-rose-500');
      Swal.fire({
        heightAuto: false,
        icon: 'warning',
        title: `Pernyataan SUS #${missingIdx + 1} Belum Dijawab`,
        text: 'Harap jawab seluruh 10 pernyataan SUS terlebih dahulu.',
        confirmButtonColor: '#438EB9'
      });
      return false;
    }
    return true;
  }

  function validateHeuristicOrJump() {
    const firstIncomplete = state.heuristic.items.find((it) => !isHeuristicItemComplete(it));
    if (firstIncomplete) {
      state.mode = 'heuristic';
      state.heuristicStep = firstIncomplete.id;
      saveState();
      renderWorkspace();
      document.getElementById('form-scroll-body').scrollTop = 0;
      Swal.fire({
        icon: 'warning',
        title: `Prinsip Heuristic #${firstIncomplete.id} Belum Lengkap`,
        text: 'Pilih "Tidak Ada Masalah" atau lengkapi temuan beserta tingkat keparahan (Severity 1–4).',
        confirmButtonColor: '#438EB9'
      });
      return false;
    }

    if (!state.heuristic.priorityFix.trim()) {
      state.mode = 'heuristic';
      state.heuristicStep = 11;
      saveState();
      renderWorkspace();
      document.getElementById('h-priority-fix')?.focus();
      Swal.fire({
        icon: 'warning',
        title: 'Kesimpulan Heuristic Belum Diisi',
        text: 'Harap isi bagian prototype yang paling perlu diperbaiki pada langkah Kesimpulan.',
        confirmButtonColor: '#438EB9'
      });
      return false;
    }
    return true;
  }

  function proceedToOtherMethod() {
    if (state.mode === 'sus') {
      if (!validateSusOrScroll()) return;
      state.mode = 'heuristic';
      saveState();
      renderWorkspace();
      document.getElementById('form-scroll-body').scrollTop = 0;
      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'success',
        title: 'SUS selesai! Lanjut ke Heuristic Evaluation.',
        showConfirmButton: false,
        timer: 2400
      });
    } else {
      if (!validateHeuristicOrJump()) return;
      state.mode = 'sus';
      saveState();
      renderWorkspace();
      document.getElementById('form-scroll-body').scrollTop = 0;
      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'success',
        title: 'Heuristic selesai! Lanjut ke Kuesioner SUS.',
        showConfirmButton: false,
        timer: 2400
      });
    }
  }

  async function finishBothAndDownloadPdfs() {
    if (!validateSusOrScroll()) return;
    if (!validateHeuristicOrJump()) return;

    const susFile = generateSusPdf();
    await new Promise((r) => setTimeout(r, 450));
    const heuFile = generateHeuristicPdf();

    state.susFileName = susFile;
    state.heuristicFileName = heuFile;
    state.completed = true;
    saveState();
    renderWorkspace();
    document.getElementById('form-scroll-body').scrollTop = 0;
  }

  // ---------- Guide & Reset ----------
  function showGuideModal() {
    if (state.mode === 'heuristic') {
      Swal.fire({
        title: 'Panduan Heuristic Evaluation',
        width: 540,
        confirmButtonColor: '#438EB9',
        confirmButtonText: 'Mengerti',
        html: `
          <div style="text-align:left; font-size:13px; line-height:1.65;" class="space-y-2.5 text-slate-700">
            <p><strong>1. Coba Prototype di Kiri:</strong> Klik navigasi dan gulir halaman prototype Figma.</p>
            <p><strong>2. Nilai Prinsip 1–10:</strong> Pilih <strong>✓ Tidak Ada Masalah</strong> jika sudah baik, atau <strong>⚠ Ada Masalah</strong> untuk mencatat temuan &amp; memilih Severity 1–4.</p>
            <p><strong>3. Lampirkan Bukti:</strong> Klik <strong>📷 Tangkap Layar Prototype</strong> atau tempel screenshot (<code>Ctrl/Cmd + V</code>).</p>
            <p><strong>4. Selesaikan Kedua Metode:</strong> Setelah SUS &amp; Heuristic selesai, kedua PDF resmi akan diunduh untuk dikirim ke WhatsApp.</p>
          </div>
        `
      });
    } else {
      Swal.fire({
        title: 'Panduan Kuesioner SUS',
        width: 500,
        confirmButtonColor: '#438EB9',
        confirmButtonText: 'Mengerti',
        html: `
          <div style="text-align:left; font-size:13px; line-height:1.65;" class="space-y-2.5 text-slate-700">
            <p><strong>1. Coba Prototype:</strong> Jelajahi prototype Figma di sebelah kiri terlebih dahulu.</p>
            <p><strong>2. Pilih Skala 1–5:</strong> Jawab 10 pernyataan sesuai pengalaman Anda (1 = Sangat Tidak Setuju s.d. 5 = Sangat Setuju).</p>
            <p><strong>3. Lanjut ke Tahap Berikutnya:</strong> Setelah SUS selesai, lanjutkan ke Heuristic Evaluation hingga kedua PDF siap diunduh &amp; dikirim ke WhatsApp.</p>
          </div>
        `
      });
    }
  }

  function confirmResetToNewTester() {
    Swal.fire({
      icon: 'warning',
      title: 'Mulai Penguji Baru?',
      text: 'Seluruh jawaban SUS dan Heuristic di browser ini akan dikosongkan dan kembali ke halaman identitas.',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      confirmButtonText: 'Ya, Mulai Baru',
      cancelButtonText: 'Batal'
    }).then((res) => {
      if (res.isConfirmed) {
        localStorage.removeItem(STORAGE_KEY);
        state = createDefaultState();
        document.getElementById('intro-name').value = '';
        document.getElementById('intro-nim').value = '';
        document.getElementById('intro-group').value = '';
        const appShell = document.getElementById('app-shell');
    appShell.addEventListener('scroll', () => {
      appShell.scrollTop = 0;
      appShell.scrollLeft = 0;
    });

    renderApp();
      }
    });
  }

  // ---------- Init ----------
  function init() {
    initTheme();
    initFigmaEmbed();
    bindIntroEvents();
    bindHeuristicWorkspaceEvents();
    bindSusEvents();

    document.querySelectorAll('.mobile-pane-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mobilePane = btn.dataset.mobilePane;
        saveState();
        renderMobilePane();
      });
    });

    document.getElementById('btn-open-guide').addEventListener('click', showGuideModal);
    document.getElementById('btn-restart-session').addEventListener('click', confirmResetToNewTester);

    document.getElementById('workspace-footer').addEventListener('click', (e) => {
      if (e.target.closest('#btn-prev-step')) {
        state.heuristicStep = Math.max(1, state.heuristicStep - 1);
        saveState();
        renderWorkspace();
        document.getElementById('form-scroll-body').scrollTop = 0;
      } else if (e.target.closest('#btn-next-step')) {
        state.heuristicStep = Math.min(11, state.heuristicStep + 1);
        saveState();
        renderWorkspace();
        document.getElementById('form-scroll-body').scrollTop = 0;
      } else if (e.target.closest('#btn-proceed-other')) {
        proceedToOtherMethod();
      } else if (e.target.closest('#btn-finish-both')) {
        finishBothAndDownloadPdfs();
      }
    });

    document.getElementById('view-completed').addEventListener('click', (e) => {
      if (e.target.closest('#btn-dl-sus')) {
        generateSusPdf();
      } else if (e.target.closest('#btn-dl-heuristic')) {
        generateHeuristicPdf();
      } else if (e.target.closest('#btn-back-to-edit')) {
        state.completed = false;
        saveState();
        renderWorkspace();
      } else if (e.target.closest('#btn-new-tester')) {
        confirmResetToNewTester();
      }
    });

    const appShell = document.getElementById('app-shell');
    appShell.addEventListener('scroll', () => {
      appShell.scrollTop = 0;
      appShell.scrollLeft = 0;
    });

    renderApp();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
