/* ==========================================================================
   MSC POESIA — Best Rejs WWW v01 Multi-Page Application Engine
   Implements Modern Web Guidance patterns & fallbacks:
   - Cross-Document View Transitions (directional next/previous via pagereveal)
   - Persistent PL/EN language & WCAG 2.2.2 Pause/Play motion via localStorage
   - Deep-linking via URL params (?deck=, ?q=, ?tier=, ?inspect=)
   - Scroll-driven animations + rAF / IntersectionObserver fallbacks
   - Native <dialog> top-layer exit animation & closedby fallbacks
   - 3D Isometric Exploded Ship Disassembly (13 levels & 4 functional zones)
   ========================================================================== */

(() => {
  'use strict';

  const DATA = window.MSC_POESIA_DATA;
  if (!DATA) return;

  const PAGE_ID = document.body?.dataset?.page || 'home';

  function readStorage(key, fallback) {
    try {
      const val = window.localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      /* ignore storage restrictions */
    }
  }

  const savedLang = readStorage('mscPoesiaLang', 'pl');
  const savedMotion = readStorage('mscPoesiaMotion', null);
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const initialPaused = savedMotion !== null ? savedMotion === 'paused' : prefersReduced;

  const state = {
    lang: savedLang === 'en' ? 'en' : 'pl',
    motionPaused: initialPaused,
    activeProfileDeck: 13,
    activeVenueCat: 'all',
    venueSearch: '',
    venueDeckFilter: 'all',
    activeCabinTier: 'all',
    activeDeckNum: 13,
    deckZoom: 1,
    deckHorizontal: false,
    modalDeckZoom: 440,
    anatomy: {
      progress: initialPaused ? 100 : 0,
      mode: 'levels',
      selectedDeck: 13,
      selectedZone: null,
      rx: 58,
      rz: -48,
      camPreset: 'iso',
      autoSpin: false,
      hasAutoUnfolded: false,
      animRaf: null
    }
  };

  /* ------------------------------------------------------------------------
     Cross-Document Directional View Transitions (Modern Web Guidance)
     ------------------------------------------------------------------------ */
  if ('onpagereveal' in window) {
    window.addEventListener('pagereveal', (e) => {
      if (!e.viewTransition || !window.navigation?.activation?.from) return;
      const fromUrl = window.navigation.activation.from.url || '';
      const toUrl = window.navigation.activation.entry?.url || window.location.href;
      const getPageIndex = (urlStr) => {
        const clean = urlStr.split('?')[0].split('#')[0];
        const file = clean.endsWith('/') ? 'index.html' : clean.split('/').pop();
        return DATA.pages.findIndex((p) => p.href === file);
      };
      const fromIdx = getPageIndex(fromUrl);
      const toIdx = getPageIndex(toUrl);
      if (fromIdx !== -1 && toIdx !== -1 && fromIdx !== toIdx) {
        e.viewTransition.types.add(toIdx > fromIdx ? 'next' : 'previous');
      }
    });
  }

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const t = (key) => (DATA.i18n[state.lang] && DATA.i18n[state.lang][key]) || key;
  const pick = (obj) => (obj && typeof obj === 'object' ? (obj[state.lang] ?? obj.pl ?? obj.en) : obj);

  function fmtNum(val) {
    if (val === null || val === undefined) return '—';
    if (typeof val === 'number') {
      return val.toLocaleString(state.lang === 'pl' ? 'pl-PL' : 'en-US').replace(/,/g, '.');
    }
    return String(val);
  }

  function fmtArea(val) {
    if (val === null || val === undefined) return '—';
    if (typeof val === 'number') {
      if (!Number.isInteger(val)) return val.toFixed(2).replace('.', ',');
      return val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }
    return String(val);
  }

  function extractFirstDeckNum(deckStr) {
    const m = String(deckStr || '').match(/\b(1[0-6]|[4-9])\b/);
    return m ? Number(m[1]) : 13;
  }

  function syncTableLabels(table) {
    if (!table) return;
    $$('thead th', table).forEach((th, idx) => {
      const text = th.textContent.trim().replace(/"/g, '\\"');
      table.style.setProperty(`--label-${idx + 1}`, `"${text}"`);
    });
  }

  /* ------------------------------------------------------------------------
     Native <dialog> Top-Layer Exit Animation & closedby Fallback
     ------------------------------------------------------------------------ */
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
  }

  async function closeTopLayer(dialog) {
    if (!dialog || !dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 600))
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  }

  function setupDialogs() {
    const dialogs = $$('dialog');
    const needsClosedByFallback = !('closedBy' in HTMLDialogElement.prototype);
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    dialogs.forEach((dialog) => {
      dialog.addEventListener('cancel', (event) => {
        event.preventDefault();
        closeTopLayer(dialog);
      });
      dialog.addEventListener('close', () => {
        dialog.returnValue = '';
      });

      if (needsClosedByFallback && dialog.getAttribute('closedby') === 'any') {
        let pressedOutside = false;
        dialog.addEventListener('pointerdown', (e) => {
          pressedOutside = isOutside(e, dialog);
        });
        dialog.addEventListener('pointerup', (e) => {
          if (pressedOutside && isOutside(e, dialog)) closeTopLayer(dialog);
        });
      }
    });

    document.addEventListener('click', (e) => {
      const closeBtn = e.target.closest('[data-close-dialog]');
      if (closeBtn) {
        closeTopLayer(document.getElementById(closeBtn.dataset.closeDialog));
      }
    });
  }

  /* ------------------------------------------------------------------------
     Global Motion Pause/Play Control (Persisted via localStorage)
     ------------------------------------------------------------------------ */
  function applyMotionState() {
    document.documentElement.dataset.motion = state.motionPaused ? 'paused' : 'running';
    const icon = $('#motion-toggle-icon');
    const label = $('#motion-toggle-label');
    const btn = $('#motion-toggle-btn');
    const text = state.motionPaused ? t('playMotion') : t('pauseMotion');
    if (icon) icon.textContent = state.motionPaused ? '▶' : '⏸';
    if (label) label.textContent = text;
    if (btn) btn.setAttribute('aria-label', text);
  }

  /* ------------------------------------------------------------------------
     Mobile Bottom Touch Quick-Dock (<= 768px)
     ------------------------------------------------------------------------ */
  function renderMobileBottomDock() {
    const dock = $('#mobile-bottom-dock');
    if (!dock) return;

    const isPl = state.lang === 'pl';
    const items = [
      { id: 'home', href: 'index.html', icon: '⚓', label: isPl ? 'Start' : 'Home' },
      { id: 'anatomy', href: 'anatomia-3d.html', icon: '❖', label: isPl ? '3D' : '3D' },
      { id: 'cabins', href: 'kabiny.html', icon: '🛏', label: isPl ? 'Kabiny' : 'Cabins' },
      { id: 'decks', href: 'plany-pokladow.html', icon: '🗺', label: isPl ? 'Plany' : 'Decks' }
    ];

    const linksHtml = items
      .map(
        (it) => `
        <a class="dock-item" href="${it.href}" ${PAGE_ID === it.id ? 'aria-current="page"' : ''}>
          <span class="dock-icon" aria-hidden="true">${it.icon}</span>
          <span>${it.label}</span>
        </a>`
      )
      .join('');

    dock.innerHTML = `
      ${linksHtml}
      <button type="button" class="dock-item" id="dock-menu-trigger" aria-label="${isPl ? 'Wszystkie podstrony' : 'All pages'}">
        <span class="dock-icon" aria-hidden="true">☰</span>
        <span>${isPl ? 'Więcej' : 'Menu'}</span>
      </button>
    `;

    const menuTrigger = $('#dock-menu-trigger');
    const mobileDialog = $('#mobile-nav-dialog');
    if (menuTrigger && mobileDialog) {
      menuTrigger.addEventListener('click', () => mobileDialog.showModal());
    }
  }

  /* ------------------------------------------------------------------------
     Nautical Ocean & Starlight Particle Canvas (Home Hero)
     ------------------------------------------------------------------------ */
  function initOceanCanvas() {
    const canvas = $('#ocean-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let heroVisible = true;
    let time = 0;

    const particles = Array.from({ length: 46 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.00024,
      vy: -0.00012 - Math.random() * 0.00028,
      gold: Math.random() > 0.55,
      phase: Math.random() * Math.PI * 2
    }));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      for (let w = 0; w < 3; w++) {
        ctx.beginPath();
        const baseY = height * (0.64 + w * 0.09);
        const amp = 12 + w * 6;
        for (let x = 0; x <= width; x += 28) {
          const y = baseY + Math.sin(x * 0.0045 + time * (0.65 + w * 0.22) + w * 1.8) * amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = w === 1 ? 'rgba(229, 198, 135, 0.16)' : 'rgba(59, 230, 209, 0.14)';
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      for (const p of particles) {
        if (!state.motionPaused) {
          p.x = (p.x + p.vx + 1) % 1;
          p.y = (p.y + p.vy + 1) % 1;
        }
        const alpha = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(time * 1.8 + p.phase));
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(229, 198, 135, ${alpha.toFixed(3)})`
          : `rgba(59, 230, 209, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    }

    function tick() {
      if (!state.motionPaused && heroVisible) {
        time += 0.016;
        drawFrame();
      }
      requestAnimationFrame(tick);
    }

    const heroEl = $('.hero');
    if (heroEl && 'IntersectionObserver' in window) {
      new IntersectionObserver(
        (entries) => { heroVisible = entries[0].isIntersecting; },
        { threshold: 0.05 }
      ).observe(heroEl);
    }

    resize();
    drawFrame();
    window.addEventListener('resize', resize, { passive: true });
    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     Scroll-Driven Animation Fallbacks & Counters & Pointer Sheen
     ------------------------------------------------------------------------ */
  function initScrollFallbacks() {
    if (!CSS.supports('animation-timeline', 'scroll()')) {
      const progress = $('#scroll-progress');
      if (progress) {
        let ticking = false;
        const update = () => {
          const scrollable = document.documentElement.scrollHeight - window.innerHeight;
          const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
          progress.style.transform = `scaleX(${pct})`;
          ticking = false;
        };
        window.addEventListener('scroll', () => {
          if (!ticking) {
            requestAnimationFrame(update);
            ticking = true;
          }
        }, { passive: true });
        update();
      }
    }

    const nativeViewSupport = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
    const wantsMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

    if (!nativeViewSupport && wantsMotion && 'IntersectionObserver' in window) {
      const els = $$('.reveal');
      els.forEach((el) => el.classList.add('js-reveal-pending'));
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
      );
      els.forEach((el) => obs.observe(el));
    }
  }

  function initCounters() {
    if (state.motionPaused) return;
    const counters = $$('[data-count]');
    if (!counters.length || !('IntersectionObserver' in window)) return;

    const animateCounter = (el) => {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      if (Number.isNaN(target)) return;
      const duration = 1200;
      const start = performance.now();

      function step(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 4);
        const current = target * eased;
        el.textContent = decimals > 0
          ? current.toFixed(decimals).replace('.', ',')
          : Math.round(current).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        if (p < 1 && !state.motionPaused) requestAnimationFrame(step);
        else {
          el.textContent = decimals > 0
            ? target.toFixed(decimals).replace('.', ',')
            : Math.round(target).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        }
      }
      requestAnimationFrame(step);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    counters.forEach((el) => obs.observe(el));
  }

  function initInteractivePolish() {
    document.addEventListener('pointermove', (e) => {
      if (state.motionPaused) return;
      const card = e.target.closest('.glass-card');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     HOME PAGE: Clickable Marquee, 8 Portal Hub Cards & Quick Jump Bar
     ------------------------------------------------------------------------ */
  function renderHomeSection() {
    const track = $('#deck-marquee-track');
    if (track) {
      const decksAsc = [...DATA.decks].reverse();
      const itemsHtml = decksAsc
        .map(
          (d) => `<a class="marquee-item" href="plany-pokladow.html?deck=${d.num}"><span class="marquee-num">${d.num}</span>${d.name.toUpperCase()} DECK</a>`
        )
        .join('');
      track.innerHTML = itemsHtml + itemsHtml;
    }

    const hubGrid = $('#home-hub-grid');
    if (hubGrid) {
      const subpages = DATA.pages.filter((p) => p.id !== 'home');
      hubGrid.innerHTML = subpages
        .map(
          (p) => `
          <a class="hub-card" href="${p.href}">
            <div class="hub-card-media ${p.thumbFit === 'contain' ? 'is-contain' : p.thumbFit === 'rotated-blueprint' ? 'is-contain is-rotated-blueprint' : ''}">
              <img src="${p.thumb}" alt="${pick(p.title)}" loading="lazy">
              <span class="hub-card-badge">${pick(p.pdfPages)}</span>
            </div>
            <div class="hub-card-body">
              <h3 class="hub-card-title">${pick(p.title)}</h3>
              <p class="hub-card-desc">${pick(p.desc)}</p>
              <div class="hub-card-foot">
                <span class="hub-card-metric">${pick(p.metric)}</span>
                <span class="hub-card-cta">${t('hubOpenPage')} →</span>
              </div>
            </div>
          </a>`
        )
        .join('');
    }

    const jumpInput = $('#home-jump-input');
    if (jumpInput) jumpInput.placeholder = t('cabinFinderPlaceholder');
  }

  /* ------------------------------------------------------------------------
     SHARED CHAPTER PAGINATION (Previous / Next Subpage)
     ------------------------------------------------------------------------ */
  function renderChapterNav() {
    const nav = $('#chapter-nav');
    if (!nav) return;
    const idx = DATA.pages.findIndex((p) => p.id === PAGE_ID);
    if (idx === -1) return;

    const prevPage = DATA.pages[(idx - 1 + DATA.pages.length) % DATA.pages.length];
    const nextPage = DATA.pages[(idx + 1) % DATA.pages.length];

    nav.innerHTML = `
      <a class="chapter-link" href="${prevPage.href}">
        <span class="chapter-kicker">← ${t('chapterPrevLabel')}</span>
        <span class="chapter-name">${pick(prevPage.title)}</span>
      </a>
      <a class="chapter-link is-next" href="${nextPage.href}">
        <span class="chapter-kicker">${t('chapterNextLabel')} →</span>
        <span class="chapter-name">${pick(nextPage.title)}</span>
      </a>
    `;
  }

  /* ------------------------------------------------------------------------
     3D EXPLODED SHIP DISASSEMBLY ENGINE (anatomia-3d.html)
     ------------------------------------------------------------------------ */
  function getZoneForDeck(deckNum) {
    return DATA.shipZones.find((z) => z.decks.includes(deckNum)) || DATA.shipZones[0];
  }

  function syncExplodeSliderUI() {
    const slider = $('#explode-range-slider');
    const output = $('#explode-range-output');
    const playLabel = $('#anatomy-play-label');
    const val = Math.round(state.anatomy.progress);

    if (slider) {
      slider.value = String(val);
      slider.style.setProperty('--attr-min', slider.min || 0);
      slider.style.setProperty('--attr-max', slider.max || 100);
      slider.style.setProperty('--control-value', val);
      slider.setAttribute('aria-valuetext', `${val}%`);
    }
    if (output) output.textContent = `${val}%`;
    if (playLabel) {
      playLabel.textContent = val >= 50 ? t('anatomyAnimateAssemble') : t('anatomyAnimateExplode');
    }

    $$('[data-explode-mode]').forEach((btn) => {
      const m = btn.dataset.explodeMode;
      const isPressed = (m === 'assembled' && val === 0)
        || (m !== 'assembled' && val > 0 && state.anatomy.mode === m);
      btn.setAttribute('aria-pressed', isPressed ? 'true' : 'false');
    });
  }

  function buildAnatomyPlatesOnce() {
    const container = $('#ship-3d-plates');
    if (!container || container.childElementCount > 0) return;
    const decksAsc = [...DATA.decks].reverse();
    container.innerHTML = decksAsc
      .map((d, idx) => {
        const zone = getZoneForDeck(d.num);
        return `
          <button
            type="button"
            class="deck-plate-3d"
            data-anatomy-deck="${d.num}"
            data-deck-index="${idx}"
            style="--zone-color:${zone.color};"
            aria-label="${d.fullName}"
          >
            <img src="${d.planImg}" alt="${d.fullName}">
            <span class="plate-edge-tag">${d.num} · ${d.name.toUpperCase()}</span>
          </button>`;
      })
      .join('');
  }

  function updateAnatomy3DTransforms(useStagger = false) {
    const rig = $('#ship-3d-rig');
    const base = $('#ship-waterline-base');
    const angleOut = $('#ship-3d-angle-readout');
    const plates = $$('.deck-plate-3d');
    if (!rig || !plates.length) return;

    rig.style.setProperty('--rx', `${state.anatomy.rx.toFixed(1)}deg`);
    rig.style.setProperty('--rz', `${state.anatomy.rz.toFixed(1)}deg`);
    if (angleOut) angleOut.textContent = `RX ${Math.round(state.anatomy.rx)}° · RZ ${Math.round(state.anatomy.rz)}°`;

    const p = Math.max(0, Math.min(1, state.anatomy.progress / 100));
    const isZonesMode = state.anatomy.mode === 'zones';
    const zoneZMap = [-172, -158, -144, -130, -62, -48, -34, -20, -6, 68, 138, 154, 170];

    let minZ = 999;
    let maxZ = -999;

    plates.forEach((plate) => {
      const idx = Number(plate.dataset.deckIndex);
      const deckNum = Number(plate.dataset.anatomyDeck);
      const zone = getZoneForDeck(deckNum);
      const compactZ = (idx - 6) * 4.5;
      const expandedZ = isZonesMode ? zoneZMap[idx] : (idx - 6) * 28.5;
      const tz = compactZ + (expandedZ - compactZ) * p;
      if (tz < minZ) minZ = tz;
      if (tz > maxZ) maxZ = tz;

      const isSelectedDeck = deckNum === state.anatomy.selectedDeck;
      const isInSelectedZone = state.anatomy.selectedZone && zone.id === state.anatomy.selectedZone;
      const shouldHighlight = isSelectedDeck || isInSelectedZone;
      const shouldDim = p > 0.15 && ((state.anatomy.selectedZone && !isInSelectedZone) || (!state.anatomy.selectedZone && state.anatomy.selectedDeck && !isSelectedDeck));

      let tx = 0;
      let sc = 1;
      if (p > 0.12) {
        if (isSelectedDeck) { tx = 66 * Math.min(1, p * 1.25); sc = 1.07; }
        else if (isInSelectedZone) { tx = 32 * Math.min(1, p * 1.25); sc = 1.03; }
      }

      const tagOpacity = p > 0.25 ? Math.min(1, (p - 0.2) * 1.4) : 0;
      plate.style.setProperty('--tx', `${tx.toFixed(1)}px`);
      plate.style.setProperty('--ty', '0px');
      plate.style.setProperty('--tz', `${tz.toFixed(1)}px`);
      plate.style.setProperty('--sc', String(sc));
      plate.style.setProperty('--tag-opacity', tagOpacity.toFixed(2));
      plate.style.setProperty('--stagger', useStagger ? `${(12 - idx) * 22}ms` : '0ms');

      plate.classList.toggle('is-selected', shouldHighlight && p > 0.08);
      plate.classList.toggle('is-dimmed', Boolean(shouldDim));
    });

    if (base) base.style.setProperty('--keel-z', `${(minZ - 28).toFixed(1)}px`);
    const shaftHeight = Math.max(0, maxZ - minZ);
    $$('.lift-shaft').forEach((shaft) => {
      shaft.style.setProperty('--shaft-h', `${shaftHeight.toFixed(1)}px`);
      shaft.style.setProperty('--shaft-base-y', `${(-minZ).toFixed(1)}px`);
      shaft.style.setProperty('--shaft-opacity', (p > 0.08 ? p * 0.78 : 0).toFixed(2));
    });

    syncExplodeSliderUI();
  }

  function renderAnatomyInspector() {
    const pillsWrap = $('#anatomy-deck-pills');
    const body = $('#anatomy-inspector-body');
    const zonesGrid = $('#zones-legend-grid');
    if (!pillsWrap && !body && !zonesGrid) return;

    if (pillsWrap) {
      pillsWrap.innerHTML = DATA.decks
        .map((d) => {
          const z = getZoneForDeck(d.num);
          return `
            <button
              type="button"
              class="anatomy-deck-chip"
              data-anatomy-deck="${d.num}"
              style="--zone-color:${z.color};"
              aria-pressed="${d.num === state.anatomy.selectedDeck ? 'true' : 'false'}"
            >
              ${d.num} · ${d.name}
            </button>`;
        })
        .join('');
    }

    const deck = DATA.decks.find((d) => d.num === state.anatomy.selectedDeck) || DATA.decks[3];
    const zone = getZoneForDeck(deck.num);

    if (body) {
      const catChips = deck.categories.length
        ? `<div class="deck-cat-chips">${deck.categories
            .map((code) => {
              const c = DATA.cabins.find((item) => item.code === code);
              return `<button type="button" class="deck-cat-chip" style="background:${c ? c.color : '#224d8f'};" data-inspect-cabin="${code}">${code}</button>`;
            })
            .join('')}</div>`
        : '';

      body.innerHTML = `
        <span class="inspector-zone-pill" style="background:${zone.bg}; color:${zone.color}; border:1px solid ${zone.color};">
          ${t('anatomySelectedZone')} ${zone.badge} · ${pick(zone.name)}
        </span>
        <div>
          <h3 style="margin:0; font-family:var(--font-display); font-size:1.75rem; color:var(--gold-300); line-height:1.1;">
            ${deck.fullName}
          </h3>
          <p style="margin:0.3rem 0 0; font-size:0.86rem; color:var(--text-muted);">${pick(deck.poetNote)}</p>
        </div>
        <div class="inspector-preview-frame">
          <img src="${deck.planImg}" alt="${deck.fullName}">
        </div>
        <ul class="deck-highlights-list">
          ${deck.highlights.slice(0, 4).map((h) => `<li>${pick(h)}</li>`).join('')}
        </ul>
        ${deck.cabinRange ? `<div style="font-family:var(--font-mono); font-size:0.82rem; color:var(--teal-300);">${state.lang === 'pl' ? 'Zakres kabin' : 'Cabin range'}: <strong>${deck.cabinRange.text}</strong></div>` : ''}
        ${catChips}
        <div style="margin-top:auto; padding-top:0.4rem;">
          <button type="button" class="btn btn-primary btn-sm" style="width:100%;" data-jump-deck="${deck.num}">
            ${t('anatomyOpenBlueprint')} (${deck.num}) →
          </button>
        </div>
      `;
    }

    if (zonesGrid) {
      zonesGrid.innerHTML = DATA.shipZones
        .map((z) => {
          const minD = Math.min(...z.decks);
          const maxD = Math.max(...z.decks);
          const spanLabel = minD === maxD ? `DECK ${minD}` : `DECKS ${minD}–${maxD}`;
          const isActive = state.anatomy.selectedZone === z.id || (!state.anatomy.selectedZone && zone.id === z.id);
          return `
            <button
              type="button"
              class="zone-legend-card ${isActive ? 'is-active' : ''}"
              data-anatomy-zone="${z.id}"
              style="--zone-color:${z.color};"
            >
              <div class="zone-legend-top">
                <span class="zone-roman">${z.badge}</span>
                <span class="zone-decks-span">${spanLabel}</span>
              </div>
              <h4>${pick(z.name)}</h4>
              <p>${pick(z.summary)}</p>
            </button>`;
        })
        .join('');
    }
  }

  function animateExplodeTo(targetVal, durationMs = 1350) {
    if (state.anatomy.animRaf) {
      cancelAnimationFrame(state.anatomy.animRaf);
      state.anatomy.animRaf = null;
    }
    if (state.motionPaused || durationMs <= 0) {
      state.anatomy.progress = targetVal;
      updateAnatomy3DTransforms(false);
      return;
    }

    const startVal = state.anatomy.progress;
    const startTime = performance.now();

    function step(now) {
      const tNorm = Math.min(1, (now - startTime) / durationMs);
      const eased = tNorm < 0.5 ? 4 * tNorm * tNorm * tNorm : 1 - Math.pow(-2 * tNorm + 2, 3) / 2;
      state.anatomy.progress = startVal + (targetVal - startVal) * eased;
      updateAnatomy3DTransforms(false);

      if (tNorm < 1 && !state.motionPaused) {
        state.anatomy.animRaf = requestAnimationFrame(step);
      } else {
        state.anatomy.progress = targetVal;
        state.anatomy.animRaf = null;
        updateAnatomy3DTransforms(false);
      }
    }
    state.anatomy.animRaf = requestAnimationFrame(step);
  }

  function renderAnatomySection() {
    if (!$('#ship-3d-plates')) return;
    buildAnatomyPlatesOnce();
    renderAnatomyInspector();
    updateAnatomy3DTransforms(false);
  }

  function initAnatomyInteractions() {
    const viewport = $('#ship-3d-viewport');
    const rig = $('#ship-3d-rig');
    const slider = $('#explode-range-slider');
    const playBtn = $('#anatomy-play-btn');
    const spinBtn = $('#cam-spin-btn');
    if (!viewport || !rig) return;

    if (slider) {
      slider.addEventListener('input', () => {
        if (state.anatomy.animRaf) {
          cancelAnimationFrame(state.anatomy.animRaf);
          state.anatomy.animRaf = null;
        }
        state.anatomy.progress = Number(slider.value);
        if (state.anatomy.progress > 0 && state.anatomy.mode === 'assembled') {
          state.anatomy.mode = 'levels';
        }
        updateAnatomy3DTransforms(false);
      });
    }

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        const shouldAssemble = state.anatomy.progress >= 50;
        if (!shouldAssemble && state.anatomy.mode === 'assembled') state.anatomy.mode = 'levels';
        animateExplodeTo(shouldAssemble ? 0 : 100, 1400);
      });
    }

    let spinPhase = 0;
    function spinTick() {
      if (state.anatomy.autoSpin && !state.motionPaused) {
        spinPhase += 0.012;
        state.anatomy.rz = -44 + Math.sin(spinPhase) * 26;
        state.anatomy.rx = 56 + Math.cos(spinPhase * 0.7) * 8;
        rig.classList.add('is-spinning');
        updateAnatomy3DTransforms(false);
      } else {
        rig.classList.remove('is-spinning');
      }
      requestAnimationFrame(spinTick);
    }
    requestAnimationFrame(spinTick);

    if (spinBtn) {
      spinBtn.addEventListener('click', () => {
        state.anatomy.autoSpin = !state.anatomy.autoSpin;
        spinBtn.setAttribute('aria-pressed', state.anatomy.autoSpin ? 'true' : 'false');
      });
    }

    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    viewport.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      dragging = true;
      state.anatomy.autoSpin = false;
      if (spinBtn) spinBtn.setAttribute('aria-pressed', 'false');
      lastX = e.clientX;
      lastY = e.clientY;
      rig.classList.add('is-dragging');
      viewport.setPointerCapture(e.pointerId);
    });
    viewport.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      state.anatomy.rz = Math.max(-88, Math.min(48, state.anatomy.rz + (e.clientX - lastX) * 0.42));
      state.anatomy.rx = Math.max(18, Math.min(78, state.anatomy.rx - (e.clientY - lastY) * 0.36));
      lastX = e.clientX;
      lastY = e.clientY;
      updateAnatomy3DTransforms(false);
    });
    const stopDrag = () => { dragging = false; rig.classList.remove('is-dragging'); };
    viewport.addEventListener('pointerup', stopDrag);
    viewport.addEventListener('pointercancel', stopDrag);

    // On dedicated anatomia-3d.html page, automatically animate dramatic unfold right after load
    if (!state.anatomy.hasAutoUnfolded) {
      state.anatomy.hasAutoUnfolded = true;
      if (!state.motionPaused && state.anatomy.progress < 10) {
        setTimeout(() => animateExplodeTo(92, 1600), 260);
      }
    }
  }

  /* ------------------------------------------------------------------------
     TECHNICAL SPECS (dane-techniczne.html)
     ------------------------------------------------------------------------ */
  function renderSpecsSection() {
    const kpiStrip = $('#specs-kpi-strip');
    if (kpiStrip) {
      const kpiData = [
        { label: { pl: 'Rok budowy', en: 'Year Built' }, value: '2008', sub: { pl: 'Klasa Musica · MSC Cruises', en: 'Musica Class · MSC Cruises' }, fill: '72%', icon: '⚓' },
        { label: { pl: 'Wymiary statku', en: 'Dimensions' }, value: '293,8 × 32,2 m', sub: { pl: 'Wysokość całkowita: 59,64 m', en: 'Total height: 59,64 m' }, fill: '92%', icon: '📐' },
        { label: { pl: 'Załoga i obsługa', en: 'Crew Members' }, value: '~1.039', sub: { pl: '3.223 pasażerów · 13 wind', en: '3.223 guests · 13 lifts' }, fill: '84%', icon: '🧭' },
        { label: { pl: 'Baseny i jacuzzi', en: 'Pools & Whirlpools' }, value: '3 / 9', sub: { pl: '1 dla dzieci · 2 jacuzzi w Yacht Club', en: '1 for children · 2 in Yacht Club' }, fill: '78%', icon: '🌊' },
        { label: { pl: 'Stabilizacja i napęd', en: 'Stabilizers & Speed' }, value: '23 kn', sub: { pl: '2 płetwy stabilizacyjne · 110/220 V', en: 'Stabilized with 2 fins · 110/220 V' }, fill: '88%', icon: '⚡' }
      ];
      kpiStrip.innerHTML = kpiData
        .map(
          (k) => `
          <article class="kpi-tile">
            <div class="kpi-tile-top">
              <span style="font-family:var(--font-mono); font-size:0.72rem; letter-spacing:0.12em; text-transform:uppercase; color:var(--teal-300);">${pick(k.label)}</span>
              <span class="kpi-icon" aria-hidden="true">${k.icon}</span>
            </div>
            <div class="kpi-num">${k.value}</div>
            <div class="kpi-caption">${pick(k.sub)}</div>
            <div class="kpi-bar"><div class="kpi-bar-fill" style="--fill:${k.fill}"></div></div>
          </article>`
        )
        .join('');
    }

    const tbody = $('#specs-table-body');
    if (tbody) {
      tbody.innerHTML = DATA.technicalSpecs
        .map(
          (row) => `
          <tr>
            <th scope="row">${pick(row.param)}</th>
            <td class="num-cell" style="white-space:normal;">${pick(row.value)}</td>
          </tr>`
        )
        .join('');
      syncTableLabels($('#specs-table'));
    }

    renderShipProfile();
  }

  function renderShipProfile() {
    const picker = $('#profile-deck-picker');
    const readout = $('#profile-deck-readout');
    const band = $('#profile-highlight-band');
    if (!picker || !readout) return;

    picker.innerHTML = DATA.decks
      .map(
        (d) => `
        <button
          type="button"
          class="profile-deck-btn"
          data-profile-deck="${d.num}"
          aria-pressed="${d.num === state.activeProfileDeck ? 'true' : 'false'}"
        >
          <span>${d.name}</span>
          <span class="profile-deck-num">${d.num}</span>
        </button>`
      )
      .join('');

    const active = DATA.decks.find((d) => d.num === state.activeProfileDeck) || DATA.decks[3];
    if (band) band.style.setProperty('--band-y', `${active.profileBandY}%`);

    const rangeNote = active.cabinRange
      ? `<div style="font-family:var(--font-mono); font-size:0.78rem; color:var(--teal-300); margin-bottom:0.65rem;">Cabins: ${active.cabinRange.text} (${active.categories.join(', ')})</div>`
      : '';

    readout.innerHTML = `
      <h4>${active.fullName}</h4>
      <p>${pick(active.poetNote)}</p>
      ${rangeNote}
      <button type="button" class="btn btn-primary btn-sm" data-jump-deck="${active.num}">
        ${t('openDeckBtn')} (${active.num}) →
      </button>
    `;
  }

  /* ------------------------------------------------------------------------
     COMMON SERVICES & CONFERENCE ROOMS (uslugi.html)
     ------------------------------------------------------------------------ */
  function renderServicesSection() {
    const vsBody = $('#various-services-body');
    if (vsBody) {
      vsBody.innerHTML = DATA.variousServices
        .map(
          (r) => `
          <tr>
            <th scope="row">${r.name}</th>
            <td>${pick(r.use)}</td>
            <td class="num-cell">${fmtNum(r.seats)}</td>
            <td class="num-cell">${fmtArea(r.surface)}</td>
            <td><button type="button" class="deck-badge" data-jump-deck="${extractFirstDeckNum(r.deck)}">${r.deck}</button></td>
          </tr>`
        )
        .join('');
      syncTableLabels($('#various-services-table'));
    }

    const crBody = $('#conf-rooms-body');
    if (crBody) {
      crBody.innerHTML = DATA.conferenceRooms
        .map((r) => {
          const deckLabel = pick(r.deck);
          const jumpNum = r.name === 'PIGALLE LOUNGE' ? 7 : extractFirstDeckNum(deckLabel);
          return `
            <tr>
              <th scope="row">${r.name}</th>
              <td class="num-cell">${fmtArea(r.stage)}</td>
              <td class="num-cell">${fmtArea(r.danceFloor)}</td>
              <td class="num-cell">${fmtNum(r.seats)}</td>
              <td class="num-cell">${fmtArea(r.surface)}</td>
              <td><button type="button" class="deck-badge" data-jump-deck="${jumpNum}">${deckLabel}</button></td>
            </tr>`;
        })
        .join('');
      syncTableLabels($('#conf-rooms-table'));
    }
  }

  /* ------------------------------------------------------------------------
     VENUES DIRECTORY & 20-PHOTO GALLERY (gastronomia-i-rozrywka.html)
     ------------------------------------------------------------------------ */
  function renderVenuesSection() {
    const tablist = $('#venue-tablist');
    if (tablist) {
      tablist.innerHTML = DATA.venueCategories
        .map((cat) => {
          const count = cat.id === 'all' ? DATA.venues.length : DATA.venues.filter((v) => v.cat === cat.id).length;
          const selected = cat.id === state.activeVenueCat;
          return `
            <button
              type="button"
              role="tab"
              class="tab-btn"
              id="vtab-${cat.id}"
              data-venue-cat="${cat.id}"
              aria-selected="${selected ? 'true' : 'false'}"
              tabindex="${selected ? '0' : '-1'}"
            >
              <span>${pick(cat.label)}</span>
              <span class="tab-count">${count}</span>
            </button>`;
        })
        .join('');
    }

    const select = $('#venue-deck-filter');
    if (select) {
      const uniqueDecks = [
        { val: 'all', label: t('filterDeckAll') },
        { val: '5', label: '5 Petrarca' },
        { val: '6', label: '6 Dante' },
        { val: '7', label: '7 Manzoni' },
        { val: '13', label: '13 Foscolo' },
        { val: '14', label: '14 Pascoli' },
        { val: '15', label: '15 Alfieri' },
        { val: '16', label: '16 Sport' }
      ];
      select.innerHTML = uniqueDecks
        .map((d) => `<option value="${d.val}" ${d.val === state.venueDeckFilter ? 'selected' : ''}>${d.label}</option>`)
        .join('');
    }

    const searchInput = $('#venue-search');
    if (searchInput) searchInput.placeholder = t('searchPlaceholder');

    renderVenuesTableRows();
    renderPhotoGallery();
  }

  function renderVenuesTableRows() {
    const tbody = $('#venues-table-body');
    if (!tbody) return;
    const q = state.venueSearch.trim().toLowerCase();

    const filtered = DATA.venues.filter((v) => {
      if (state.activeVenueCat !== 'all' && v.cat !== state.activeVenueCat) return false;
      if (state.venueDeckFilter !== 'all') {
        const dNum = Number(state.venueDeckFilter);
        if (!(v.deckNum === dNum || v.deck.includes(String(dNum)))) return false;
      }
      if (q) {
        const hay = `${v.name} ${v.use.pl} ${v.use.en} ${v.deck}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const catObj = DATA.venueCategories.find((c) => c.id === state.activeVenueCat);
    const cap = $('#venues-table-cap');
    if (cap && catObj) cap.textContent = `MSC Poesia — ${pick(catObj.label)} (${filtered.length})`;

    let totalSeats = 0;
    let totalArea = 0;
    filtered.forEach((v) => {
      if (typeof v.seats === 'number') totalSeats += v.seats;
      if (typeof v.surface === 'number') totalArea += v.surface;
    });

    const statCount = $('#stat-venues-count');
    const statSeats = $('#stat-venues-seats');
    const statArea = $('#stat-venues-area');
    if (statCount) statCount.textContent = String(filtered.length);
    if (statSeats) statSeats.textContent = fmtNum(totalSeats);
    if (statArea) statArea.textContent = `${fmtArea(totalArea)} m²`;

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:2rem; color:var(--ink-500);">${state.lang === 'pl' ? 'Brak wyników spełniających kryteria wyszukiwania.' : 'No matching venues found.'}</td></tr>`;
    } else {
      tbody.innerHTML = filtered
        .map((v) => {
          const areaDisplay = v.surface !== null
            ? fmtArea(v.surface)
            : v.surfaceGroup
              ? `<span style="opacity:0.72; font-size:0.8rem;">${state.lang === 'pl' ? 'część 1.160' : 'part of 1.160'}</span>`
              : '—';
          return `
            <tr>
              <th scope="row">${v.name}</th>
              <td>${pick(v.use)}</td>
              <td class="num-cell">${fmtNum(v.seats)}</td>
              <td class="num-cell">${areaDisplay}</td>
              <td><button type="button" class="deck-badge" data-jump-deck="${v.deckNum}">${v.deck}</button></td>
            </tr>`;
        })
        .join('');
    }
    syncTableLabels($('#venues-table'));
  }

  function renderPhotoGallery() {
    const grid = $('#photo-gallery-grid');
    if (!grid) return;
    grid.innerHTML = DATA.galleryPhotos
      .map(
        (p) => `
        <button
          type="button"
          class="gallery-card"
          data-lightbox-src="${p.src}"
          data-lightbox-title="${p.title} · Deck ${p.deck} (PDF p. ${p.page})"
        >
          <img src="${p.src}" alt="${p.title} — MSC Poesia" loading="lazy">
          <span class="photo-tile-caption">
            <span class="photo-tile-title">${p.title}</span>
            <span class="photo-tile-deck">${p.deck}</span>
          </span>
        </button>`
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     CABIN CARD TEMPLATE HELPER (Used by both yacht-club.html & kabiny.html)
     ------------------------------------------------------------------------ */
  function buildCabinCardHtml(c) {
    const bullets = c.highlights
      ? `<ul class="cabin-highlights">${c.highlights[state.lang].map((h) => `<li>${h}</li>`).join('')}</ul>`
      : '';

    return `
      <article class="cabin-card" data-view="photo" data-cabin-code="${c.code}" style="--cabin-color:${c.color};">
        <div class="cabin-card-header">
          <h3 class="cabin-card-name">${pick(c.name)}</h3>
          <span class="cabin-code-badge">${c.code}</span>
        </div>

        <div class="cabin-visual-stage">
          <img class="cabin-visual-photo" src="${c.photo}" alt="${pick(c.name)} (${c.code})" loading="lazy">
          <img class="cabin-visual-plan" src="${c.plan}" alt="Rzut 2D kabiny ${c.code}" loading="lazy">
          <button type="button" class="cabin-view-toggle" data-toggle-cabin-view="${c.code}">
            📐 ${t('viewFloorplanBtn')}
          </button>
        </div>

        <div class="cabin-metrics-row">
          <div class="cabin-metric">
            <span class="cabin-metric-val">${c.cabinSize} m²</span>
            <span class="cabin-metric-lbl">${state.lang === 'pl' ? 'Kabina' : 'Cabin'}</span>
          </div>
          <div class="cabin-metric">
            <span class="cabin-metric-val">${c.balconySize ? `${c.balconySize} m²` : '—'}</span>
            <span class="cabin-metric-lbl">${state.lang === 'pl' ? 'Balkon' : 'Balcony'}</span>
          </div>
          <div class="cabin-metric">
            <span class="cabin-metric-val">${c.decks}</span>
            <span class="cabin-metric-lbl">${state.lang === 'pl' ? 'Pokład' : 'Deck'}</span>
          </div>
          <div class="cabin-metric">
            <span class="cabin-metric-val">${c.code === 'YC3' ? '5–6' : c.maxGuests}</span>
            <span class="cabin-metric-lbl">${state.lang === 'pl' ? 'Maks.' : 'Up to'}</span>
          </div>
        </div>

        <div class="cabin-card-body">
          ${bullets}
          <div class="cabin-card-actions">
            <button type="button" class="btn btn-primary btn-sm" data-inspect-cabin="${c.code}">
              ${t('inspectCabinBtn')}
            </button>
            <button type="button" class="btn btn-ghost btn-sm" data-jump-deck="${c.primaryDeck}">
              ${t('showOnDeckBtn')} (${c.primaryDeck})
            </button>
          </div>
        </div>
      </article>`;
  }

  /* ------------------------------------------------------------------------
     MSC YACHT CLUB (yacht-club.html)
     ------------------------------------------------------------------------ */
  function renderYachtClubSection() {
    const list = $('#yc-included-list');
    if (list) {
      list.innerHTML = DATA.cabinTiers.yacht_club.facilities[state.lang]
        .map((item) => `<li>${item}</li>`)
        .join('');
    }

    const tbody = $('#yc-services-body');
    if (tbody) {
      tbody.innerHTML = DATA.yachtClubServices
        .map(
          (s) => `
          <tr>
            <th scope="row">${s.name}</th>
            <td>${pick(s.use)}</td>
            <td class="num-cell">${fmtNum(s.seats)}</td>
            <td class="num-cell">${pick(s.surface)}</td>
            <td><button type="button" class="deck-badge" data-jump-deck="${extractFirstDeckNum(s.deck)}">${s.deck}</button></td>
          </tr>`
        )
        .join('');
      syncTableLabels($('#yc-services-table'));
    }

    const ycSuitesGrid = $('#yc-suites-grid');
    if (ycSuitesGrid) {
      const ycCabins = DATA.cabins.filter((c) => c.tier === 'yacht_club');
      ycSuitesGrid.innerHTML = ycCabins.map(buildCabinCardHtml).join('');
    }
  }

  /* ------------------------------------------------------------------------
     ALL 15 CABIN CATEGORIES (kabiny.html)
     ------------------------------------------------------------------------ */
  function renderCabinsSection() {
    const barsWrap = $('#cabin-tier-bars');
    if (barsWrap) {
      const tierButtons = [
        { id: 'all', label: state.lang === 'pl' ? 'Wszystkie kategorie (15)' : 'All Categories (15)', color: '#0d254d' },
        { id: 'yacht_club', label: 'MSC YACHT CLUB (4)', color: '#766D62' },
        { id: 'balcony', label: 'BALCONY & AUREA (6)', color: '#064E40' },
        { id: 'ocean_view', label: 'OCEAN VIEW (3)', color: '#124899' },
        { id: 'interior', label: 'INTERIOR (2)', color: '#D45A84' }
      ];
      barsWrap.innerHTML = tierButtons
        .map(
          (b) => `
          <button
            type="button"
            class="tier-bar-chip ${state.activeCabinTier === b.id ? 'is-active' : ''}"
            style="background:${b.color};"
            data-cabin-tier="${b.id}"
            aria-pressed="${state.activeCabinTier === b.id ? 'true' : 'false'}"
          >
            <span>${b.label}</span>
          </button>`
        )
        .join('');
    }

    const incBox = $('#cabin-included-box');
    if (incBox) {
      const tiersToShow = state.activeCabinTier === 'all'
        ? Object.values(DATA.cabinTiers)
        : [DATA.cabinTiers[state.activeCabinTier]];

      incBox.innerHTML = tiersToShow
        .map((tier) => {
          const pills = tier.facilities[state.lang].map((f) => `<li>${f}</li>`).join('');
          const fn = tier.footnote ? `<p class="footnote-note">${pick(tier.footnote)}</p>` : '';
          return `
            <div style="margin-bottom:${tiersToShow.length > 1 ? '1.15rem' : '0'};">
              <h3><span class="cat-swatch" style="background:${tier.color};"></span>${t('includedFacilitiesTitle')} — ${pick(tier.name)}</h3>
              <ul class="included-pills">${pills}</ul>
              ${fn}
            </div>`;
        })
        .join('');
    }

    const grid = $('#cabins-grid');
    if (grid) {
      const filtered = state.activeCabinTier === 'all'
        ? DATA.cabins
        : DATA.cabins.filter((c) => c.tier === state.activeCabinTier);
      grid.innerHTML = filtered.map(buildCabinCardHtml).join('');
    }

    const matBody = $('#all-categories-body');
    if (matBody) {
      matBody.innerHTML = DATA.cabins
        .map(
          (c) => `
          <tr>
            <th scope="row">
              <span class="cat-swatch" style="background:${c.color};"></span>
              <button type="button" style="background:none; border:none; padding:0; text-align:left; font-weight:700; cursor:pointer; text-decoration:underline; text-underline-offset:3px;" data-inspect-cabin="${c.code}">
                ${pick(c.name)}
              </button>
            </th>
            <td class="num-cell"><strong>${c.code}</strong></td>
            <td class="num-cell">${c.cabinSize} m²</td>
            <td class="num-cell">${c.balconySize ? `${c.balconySize} m²` : '—'}</td>
            <td><button type="button" class="deck-badge" data-jump-deck="${c.primaryDeck}">${c.decks}</button></td>
            <td class="num-cell">${state.lang === 'pl' ? c.maxGuests : c.maxGuestsEn}</td>
          </tr>`
        )
        .join('');
      syncTableLabels($('#all-categories-table'));
    }

    const notesList = $('#cabin-notes-list');
    if (notesList) {
      notesList.innerHTML = DATA.cabinNotes[state.lang].map((n) => `<li>${n}</li>`).join('');
    }
  }

  function openCabinInspector(code) {
    const c = DATA.cabins.find((item) => item.code === code);
    const modal = $('#cabin-modal');
    const title = $('#cabin-modal-title');
    const body = $('#cabin-modal-body');
    if (!c) return;

    // If current subpage doesn't host #cabin-modal, deep-link to kabiny.html?inspect=CODE
    if (!modal || !title || !body) {
      window.location.href = `kabiny.html?inspect=${encodeURIComponent(code)}`;
      return;
    }

    const tier = DATA.cabinTiers[c.tier];
    title.textContent = `${c.code} · ${pick(c.name)}`;

    const highlightsHtml = c.highlights
      ? `
        <h2 style="font-family:var(--font-display); font-size:1.4rem; color:var(--gold-300); margin:1.2rem 0 0.5rem;">
          ${state.lang === 'pl' ? 'Cechy szczególne apartamentu' : 'Suite Highlights'}
        </h2>
        <ul class="cabin-highlights" style="font-size:0.92rem;">
          ${c.highlights[state.lang].map((h) => `<li>${h}</li>`).join('')}
        </ul>`
      : '';

    const facilitiesHtml = tier.facilities[state.lang].map((f) => `<li>${f}</li>`).join('');
    const fnHtml = tier.footnote ? `<p class="footnote-note">${pick(tier.footnote)}</p>` : '';

    body.innerHTML = `
      <div class="cabin-modal-media">
        <figure>
          <img src="${c.photo}" alt="${pick(c.name)}">
          <figcaption>${state.lang === 'pl' ? 'Zdjęcie wnętrza (poglądowe)' : 'Interior Photography (Representative)'}</figcaption>
        </figure>
        <figure>
          <img class="is-plan" src="${c.plan}" alt="Rzut 2D ${c.code}">
          <figcaption>${state.lang === 'pl' ? 'Architektoniczny rzut 2D' : 'Architectural 2D Floor Plan'}</figcaption>
        </figure>
      </div>

      <div class="cabin-metrics-row" style="border-radius:var(--radius-sm); overflow:hidden; margin-bottom:1.1rem;">
        <div class="cabin-metric">
          <span class="cabin-metric-val">${c.cabinSize} m²</span>
          <span class="cabin-metric-lbl">${t('cabinSizeLabel')}</span>
        </div>
        <div class="cabin-metric">
          <span class="cabin-metric-val">${c.balconySize ? `${c.balconySize} m²` : '—'}</span>
          <span class="cabin-metric-lbl">${t('balconySizeLabel')}</span>
        </div>
        <div class="cabin-metric">
          <span class="cabin-metric-val">${c.decks}</span>
          <span class="cabin-metric-lbl">${t('deckLocationLabel')}</span>
        </div>
        <div class="cabin-metric">
          <span class="cabin-metric-val">${state.lang === 'pl' ? c.maxGuests : c.maxGuestsEn}</span>
          <span class="cabin-metric-lbl">${t('accommodatingLabel')}</span>
        </div>
      </div>

      ${highlightsHtml}

      <h2 style="font-family:var(--font-display); font-size:1.4rem; color:var(--gold-300); margin:1.25rem 0 0.65rem;">
        ${t('includedFacilitiesTitle')} (${pick(tier.name)})
      </h2>
      <ul class="included-pills">${facilitiesHtml}</ul>
      ${fnHtml}

      <div style="margin-top:1.4rem; display:flex; gap:0.75rem; flex-wrap:wrap; align-items:center; justify-content:space-between;">
        <button type="button" class="btn btn-primary btn-sm" data-modal-jump-deck="${c.primaryDeck}">
          ${t('showOnDeckBtn')} (Deck ${c.primaryDeck}) →
        </button>
        <span style="font-size:0.78rem; color:var(--text-muted);">${t('ycRepNote')}</span>
      </div>
    `;

    modal.showModal();
  }

  /* ------------------------------------------------------------------------
     ACCESSIBILITY (dostepnosc.html)
     ------------------------------------------------------------------------ */
  function renderAccessibilitySection() {
    const cardsGrid = $('#acc-cards-grid');
    if (cardsGrid) {
      cardsGrid.innerHTML = DATA.accessibleGroups
        .map(
          (g) => `
          <article class="acc-card">
            <div class="acc-card-head" style="background:${g.color};">${g.tier}</div>
            <div class="acc-dual-media">
              <img src="${g.photo}" alt="Accessible ${g.tier} interior" loading="lazy" style="cursor:zoom-in;" data-lightbox-src="${g.photo}" data-lightbox-title="${g.tier} · Accessible Cabin Photo">
              <img class="acc-plan" src="${g.plan}" alt="Accessible ${g.tier} floor plan" loading="lazy" style="cursor:zoom-in;" data-lightbox-src="${g.plan}" data-lightbox-title="${g.tier} · Accessible 2D Floor Plan">
            </div>
            <div style="padding:0.75rem 1.15rem 0; font-family:var(--font-mono); font-size:0.72rem; text-transform:uppercase; color:var(--ink-500); font-weight:700;">
              ${t('accAvailableIn')}
            </div>
            <ul class="acc-card-list">
              ${g.items.map((it) => `<li>${pick(it)}</li>`).join('')}
            </ul>
          </article>`
        )
        .join('');
    }

    const tbody = $('#acc-table-body');
    if (tbody) {
      tbody.innerHTML = DATA.accessibilitySpecs
        .map(
          (row) => `
          <tr>
            <th scope="row">${pick(row.param)}</th>
            <td style="font-weight:600;">${pick(row.value)}</td>
          </tr>`
        )
        .join('');
      syncTableLabels($('#acc-table'));
    }
  }

  /* ------------------------------------------------------------------------
     INTERACTIVE DECK PLANS EXPLORER (plany-pokladow.html)
     ------------------------------------------------------------------------ */
  function getLegendSymbolSvg(id) {
    switch (id) {
      case 'sofa': return '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><polygon points="8,2 14,13 2,13" fill="#0a1830"/></svg>';
      case 'double_sofa': return '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><polygon points="8,1 15,8 8,15 1,8" fill="#0a1830"/></svg>';
      case 'pullman_3': return '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="4" width="8" height="8" fill="#0a1830"/></svg>';
      case 'pullman_34': return '<svg width="24" height="16" viewBox="0 0 24 16" aria-hidden="true"><rect x="2" y="4" width="8" height="8" fill="#0a1830"/><rect x="13" y="4" width="8" height="8" fill="#0a1830"/></svg>';
      case 'connecting': return '<svg width="24" height="16" viewBox="0 0 24 16" aria-hidden="true"><path d="M2,3 L7,8 L2,13 M7,8 L17,8 M22,3 L17,8 L22,13" stroke="#0a1830" stroke-width="2" fill="none"/></svg>';
      case 'mobility': return '<span>H</span>';
      case 'bathtub': return '<span>B</span>';
      case 'obstructed': return '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="none" stroke="#0a1830" stroke-width="1.8"/><path d="M8,2 A6,6 0 0,1 8,14 Z" fill="#0a1830"/></svg>';
      case 'side_shadow': return '<svg width="24" height="16" viewBox="0 0 24 16" aria-hidden="true"><rect x="2" y="3" width="20" height="10" fill="#d9dfe8" stroke="#0a1830" stroke-width="1.5"/><line x1="2" y1="3" x2="22" y2="13" stroke="#5a6f8e" stroke-width="1"/></svg>';
      default: return '';
    }
  }

  function renderDecksExplorer() {
    const selectorList = $('#deck-selector-list');
    if (!selectorList) return;

    selectorList.innerHTML = DATA.decks
      .map(
        (d) => `
        <button
          type="button"
          class="deck-selector-btn"
          data-select-deck="${d.num}"
          aria-pressed="${d.num === state.activeDeckNum ? 'true' : 'false'}"
        >
          <span class="deck-num-pill">${d.num}</span>
          <span style="flex:1;">${d.name}</span>
          ${d.cabinRange ? '<span style="font-size:0.68rem; opacity:0.65;">🛏</span>' : '<span style="font-size:0.68rem; opacity:0.65;">✦</span>'}
        </button>`
      )
      .join('');

    const deck = DATA.decks.find((d) => d.num === state.activeDeckNum) || DATA.decks[3];
    const titleEl = $('#active-deck-title');
    const subEl = $('#active-deck-subtitle');
    const imgEl = $('#active-deck-img');
    const hiList = $('#active-deck-highlights');
    const rangeEl = $('#active-deck-cabin-range');
    const chipsEl = $('#active-deck-cat-chips');

    if (titleEl) titleEl.textContent = deck.fullName;
    if (subEl) subEl.textContent = pick(deck.poetNote);
    if (imgEl) {
      imgEl.src = deck.planImg;
      imgEl.alt = `${deck.fullName} — MSC Poesia Blueprint`;
    }
    if (hiList) hiList.innerHTML = deck.highlights.map((h) => `<li>${pick(h)}</li>`).join('');

    if (rangeEl && chipsEl) {
      if (deck.cabinRange) {
        rangeEl.textContent = `${state.lang === 'pl' ? 'Kabiny' : 'Cabins'}: ${deck.cabinRange.text}`;
        chipsEl.innerHTML = deck.categories
          .map((code) => {
            const cat = DATA.cabins.find((c) => c.code === code);
            return `<button type="button" class="deck-cat-chip" style="background:${cat ? cat.color : '#224d8f'};" data-inspect-cabin="${code}">${code}</button>`;
          })
          .join('');
      } else {
        rangeEl.textContent = state.lang === 'pl' ? 'Pokład stref publicznych (bez kabin)' : 'Public areas deck (no cabins)';
        chipsEl.innerHTML = '';
      }
    }

    const legendList = $('#deck-legend-list');
    if (legendList) {
      legendList.innerHTML = DATA.deckLegend
        .map((item) => `<li><span class="legend-sym-box">${getLegendSymbolSvg(item.id)}</span><span>${pick(item.label)}</span></li>`)
        .join('');
    }

    const thumbs = $('#all-decks-thumbs');
    if (thumbs) {
      thumbs.innerHTML = [...DATA.decks]
        .reverse()
        .map(
          (d) => `
          <button
            type="button"
            class="deck-thumb-card ${d.num === state.activeDeckNum ? 'is-active' : ''}"
            data-select-deck="${d.num}"
          >
            <img src="${d.planImg}" alt="${d.fullName}" loading="lazy">
            <span class="deck-thumb-label">DECK ${d.num}<br>${d.name.toUpperCase()}</span>
          </button>`
        )
        .join('');
    }

    applyBlueprintTransform();
    const finderInput = $('#cabin-finder-input');
    if (finderInput) finderInput.placeholder = t('cabinFinderPlaceholder');
  }

  function applyBlueprintTransform() {
    const img = $('#active-deck-img');
    const wrap = $('#blueprint-canvas-wrap');
    if (!img || !wrap) return;
    wrap.classList.toggle('is-horizontal', state.deckHorizontal);
    const mobileBase = Math.min(220, Math.round(window.innerWidth * 0.6));
    const baseWidth = window.innerWidth <= 540
      ? (state.deckHorizontal ? 175 : mobileBase)
      : (state.deckHorizontal ? 230 : 256);
    img.style.width = `${Math.round(baseWidth * state.deckZoom)}px`;
  }

  function selectDeck(num, navigateIfOtherPage = true) {
    const target = DATA.decks.find((d) => d.num === Number(num));
    if (!target) return;
    if (PAGE_ID !== 'decks' && navigateIfOtherPage) {
      window.location.href = `plany-pokladow.html?deck=${target.num}`;
      return;
    }
    state.activeDeckNum = target.num;
    state.deckZoom = 1;
    renderDecksExplorer();
  }

  function handleCabinFinder(rawQuery) {
    const out = $('#cabin-finder-result');
    const q = rawQuery.trim();
    if (!q || !out) {
      if (out) out.textContent = '';
      return;
    }

    const digitsMatch = q.match(/^\d{4,5}$/);
    if (digitsMatch) {
      const cabinNum = Number(digitsMatch[0]);
      const matchedDeck = DATA.decks.find(
        (d) => d.cabinRange && cabinNum >= d.cabinRange.min && cabinNum <= d.cabinRange.max
      );

      if (matchedDeck) {
        selectDeck(matchedDeck.num, false);
        let extra = '';
        if (cabinNum === 15003) {
          extra = state.lang === 'pl'
            ? ' — MSC Yacht Club Royal Suite z wanną z hydromasażem (YC3, ≈47 m² + taras 78 m²).'
            : ' — MSC Yacht Club Royal Suite with Whirlpool Bath (YC3, ≈47 m² + 78 m² terrace).';
        } else if ([8001, 8002, 8006, 8048, 14034, 14039, 15025].includes(cabinNum)) {
          extra = state.lang === 'pl'
            ? ' — Kabina H (dostosowana dla gości z niepełnosprawnością lub ograniczoną mobilnością).'
            : ' — Accessible cabin (H) for guests with disabilities or reduced mobility.';
        }
        out.innerHTML = state.lang === 'pl'
          ? `✓ Kabina <strong>${cabinNum}</strong> znajduje się na <strong>${matchedDeck.fullName}</strong> (kategorie: ${matchedDeck.categories.join(', ')})${extra} <button type="button" class="bp-btn" style="margin-left:0.5rem;" id="finder-open-fs">Powiększ plan →</button>`
          : `✓ Cabin <strong>${cabinNum}</strong> is located on <strong>${matchedDeck.fullName}</strong> (categories: ${matchedDeck.categories.join(', ')})${extra} <button type="button" class="bp-btn" style="margin-left:0.5rem;" id="finder-open-fs">Open Fullscreen Plan →</button>`;
        const fsBtn = $('#finder-open-fs');
        if (fsBtn) fsBtn.addEventListener('click', openDeckFullscreenModal);
        return;
      }

      out.textContent = state.lang === 'pl'
        ? `Nie znaleziono kabiny ${cabinNum}. Dostępne zakresy: 5002–5069 (Deck 5), 8001–8224 (Deck 8), 9001–9227 (Deck 9), 10001–10247 (Deck 10), 11001–11254 (Deck 11), 12001–12212 (Deck 12), 14001–14056 (Deck 14), 15001–15025 (Deck 15).`
        : `Cabin ${cabinNum} not found. Valid ranges: 5002–5069 (Deck 5), 8001–8224 (Deck 8), 9001–9227 (Deck 9), 10001–10247 (Deck 10), 11001–11254 (Deck 11), 12001–12212 (Deck 12), 14001–14056 (Deck 14), 15001–15025 (Deck 15).`;
      return;
    }

    const ql = q.toLowerCase();
    const matchedDeck = DATA.decks.find((d) => {
      const text = [d.fullName, d.name, d.poetNote.pl, d.poetNote.en, ...d.highlights.flatMap((h) => [h.pl, h.en]), ...d.categories].join(' ').toLowerCase();
      return text.includes(ql);
    });

    if (matchedDeck) {
      selectDeck(matchedDeck.num, false);
      out.innerHTML = state.lang === 'pl'
        ? `✓ Znaleziono „<strong>${q}</strong>” na <strong>${matchedDeck.fullName}</strong>. Plan został przełączony poniżej.`
        : `✓ Found “<strong>${q}</strong>” on <strong>${matchedDeck.fullName}</strong>. Blueprint updated below.`;
      return;
    }

    const matchedVenue = DATA.venues.find((v) => `${v.name} ${v.use.pl} ${v.use.en}`.toLowerCase().includes(ql));
    if (matchedVenue) {
      selectDeck(matchedVenue.deckNum, false);
      out.innerHTML = state.lang === 'pl'
        ? `✓ Miejsce <strong>${matchedVenue.name}</strong> znajduje się na pokładzie <strong>${matchedVenue.deck}</strong>.`
        : `✓ Venue <strong>${matchedVenue.name}</strong> is located on <strong>${matchedVenue.deck}</strong>.`;
      return;
    }

    out.textContent = state.lang === 'pl'
      ? `Brak dopasowania dla „${q}”. Spróbuj np. 15003, 9112, Teatro, Spa, Butcher, Barber, Tender lub Solarium.`
      : `No match for “${q}”. Try e.g. 15003, 9112, Teatro, Spa, Butcher, Barber, Tender, or Solarium.`;
  }

  function syncDeckModal() {
    const deck = DATA.decks.find((d) => d.num === state.activeDeckNum) || DATA.decks[3];
    const title = $('#deck-modal-title');
    const img = $('#modal-deck-img');
    if (title) title.textContent = `${deck.fullName} — MSC POESIA`;
    if (img) {
      img.src = deck.planImg;
      img.alt = deck.fullName;
      img.style.width = `${state.modalDeckZoom}px`;
    }
  }

  function openDeckFullscreenModal() {
    const modal = $('#deck-modal');
    if (!modal) return;
    state.modalDeckZoom = window.innerWidth <= 540 ? Math.round(window.innerWidth * 0.8) : 440;
    syncDeckModal();
    modal.showModal();
  }

  function openLightbox(src, titleText) {
    const modal = $('#lightbox-modal');
    const img = $('#lightbox-img');
    const title = $('#lightbox-modal-title');
    if (!modal || !img || !title) return;
    img.src = src;
    img.alt = titleText;
    title.textContent = titleText;
    modal.showModal();
  }

  function initBlueprintPan() {
    const wrap = $('#blueprint-canvas-wrap');
    if (!wrap) return;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let scrollLeft = 0;
    let scrollTop = 0;

    wrap.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      scrollLeft = wrap.scrollLeft;
      scrollTop = wrap.scrollTop;
      wrap.setPointerCapture(e.pointerId);
    });
    wrap.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      wrap.scrollLeft = scrollLeft - (e.clientX - startX);
      wrap.scrollTop = scrollTop - (e.clientY - startY);
    });
    const stop = () => { dragging = false; };
    wrap.addEventListener('pointerup', stop);
    wrap.addEventListener('pointercancel', stop);
  }

  /* ------------------------------------------------------------------------
     Apply i18n Static Strings & Render Active Page
     ------------------------------------------------------------------------ */
  function renderAll() {
    document.documentElement.lang = state.lang;
    $$('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (DATA.i18n[state.lang][key]) el.textContent = DATA.i18n[state.lang][key];
    });

    const langLabel = $('#lang-toggle-label');
    if (langLabel) langLabel.textContent = state.lang === 'pl' ? 'PL → EN' : 'EN → PL';

    applyMotionState();
    renderMobileBottomDock();
    renderHomeSection();
    renderAnatomySection();
    renderSpecsSection();
    renderServicesSection();
    renderVenuesSection();
    renderYachtClubSection();
    renderCabinsSection();
    renderAccessibilitySection();
    renderDecksExplorer();
    renderChapterNav();
  }

  /* ------------------------------------------------------------------------
     Apply Deep-Link URL Query Parameters on Page Load
     ------------------------------------------------------------------------ */
  function applyUrlParams() {
    const params = new URLSearchParams(window.location.search);

    if (PAGE_ID === 'decks') {
      const deckParam = params.get('deck');
      const qParam = params.get('q') || params.get('cabin');
      if (deckParam && DATA.decks.some((d) => d.num === Number(deckParam))) {
        state.activeDeckNum = Number(deckParam);
        renderDecksExplorer();
      }
      if (qParam) {
        const input = $('#cabin-finder-input');
        if (input) input.value = qParam;
        handleCabinFinder(qParam);
      }
    }

    if (PAGE_ID === 'cabins') {
      const tierParam = params.get('tier');
      const inspectParam = params.get('inspect');
      if (tierParam && ['all', 'yacht_club', 'balcony', 'ocean_view', 'interior'].includes(tierParam)) {
        state.activeCabinTier = tierParam;
        renderCabinsSection();
      }
      if (inspectParam) {
        const cleanCode = inspectParam.toUpperCase();
        if (DATA.cabins.some((c) => c.code === cleanCode)) {
          setTimeout(() => openCabinInspector(cleanCode), 80);
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     Wire Up Interactive Event Listeners
     ------------------------------------------------------------------------ */
  function bindEvents() {
    const motionBtn = $('#motion-toggle-btn');
    if (motionBtn) {
      motionBtn.addEventListener('click', () => {
        state.motionPaused = !state.motionPaused;
        writeStorage('mscPoesiaMotion', state.motionPaused ? 'paused' : 'running');
        applyMotionState();
      });
    }

    const langBtn = $('#lang-toggle-btn');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        state.lang = state.lang === 'pl' ? 'en' : 'pl';
        writeStorage('mscPoesiaLang', state.lang);
        renderAll();
      });
    }

    const mobileBtn = $('#mobile-menu-open');
    const mobileDialog = $('#mobile-nav-dialog');
    if (mobileBtn && mobileDialog) {
      mobileBtn.addEventListener('click', () => mobileDialog.showModal());
      $$('[data-close-nav]', mobileDialog).forEach((link) => {
        link.addEventListener('click', () => closeTopLayer(mobileDialog));
      });
    }

    // Home Quick Jump Search -> plany-pokladow.html?q=...
    const homeJumpForm = $('#home-jump-form');
    const homeJumpInput = $('#home-jump-input');
    if (homeJumpForm && homeJumpInput) {
      homeJumpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = homeJumpInput.value.trim();
        window.location.href = q ? `plany-pokladow.html?q=${encodeURIComponent(q)}` : 'plany-pokladow.html';
      });
    }

    // Venues Tablist
    const venueTablist = $('#venue-tablist');
    if (venueTablist) {
      const activateTab = (btn, shouldFocus = false) => {
        if (!btn) return;
        state.activeVenueCat = btn.dataset.venueCat;
        $$('[role="tab"]', venueTablist).forEach((tab) => {
          const sel = tab === btn;
          tab.setAttribute('aria-selected', sel ? 'true' : 'false');
          tab.tabIndex = sel ? 0 : -1;
        });
        btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        if (shouldFocus) btn.focus();
        renderVenuesTableRows();
      };

      venueTablist.addEventListener('click', (e) => {
        const btn = e.target.closest('[role="tab"]');
        if (btn) activateTab(btn);
      });
      venueTablist.addEventListener('keydown', (e) => {
        const tabs = $$('[role="tab"]', venueTablist);
        const idx = tabs.indexOf(document.activeElement);
        if (idx === -1) return;
        if (e.key === 'ArrowRight') { e.preventDefault(); activateTab(tabs[(idx + 1) % tabs.length], true); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); activateTab(tabs[(idx - 1 + tabs.length) % tabs.length], true); }
        else if (e.key === 'Home') { e.preventDefault(); activateTab(tabs[0], true); }
        else if (e.key === 'End') { e.preventDefault(); activateTab(tabs[tabs.length - 1], true); }
      });
    }

    const venueSearch = $('#venue-search');
    if (venueSearch) {
      venueSearch.addEventListener('input', (e) => {
        state.venueSearch = e.target.value;
        renderVenuesTableRows();
      });
    }

    const venueDeckSelect = $('#venue-deck-filter');
    if (venueDeckSelect) {
      venueDeckSelect.addEventListener('change', (e) => {
        state.venueDeckFilter = e.target.value;
        renderVenuesTableRows();
      });
    }

    const finderForm = $('#cabin-finder-form');
    const finderInput = $('#cabin-finder-input');
    if (finderForm && finderInput) {
      finderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleCabinFinder(finderInput.value);
      });
    }

    const zoomIn = $('#bp-zoom-in');
    const zoomOut = $('#bp-zoom-out');
    const zoomReset = $('#bp-zoom-reset');
    const rotateBtn = $('#bp-rotate');
    const fsBtn = $('#bp-fullscreen');

    if (zoomIn) zoomIn.addEventListener('click', () => { state.deckZoom = Math.min(2.6, +(state.deckZoom + 0.3).toFixed(2)); applyBlueprintTransform(); });
    if (zoomOut) zoomOut.addEventListener('click', () => { state.deckZoom = Math.max(0.7, +(state.deckZoom - 0.3).toFixed(2)); applyBlueprintTransform(); });
    if (zoomReset) zoomReset.addEventListener('click', () => { state.deckZoom = 1; state.deckHorizontal = false; applyBlueprintTransform(); });
    if (rotateBtn) rotateBtn.addEventListener('click', () => { state.deckHorizontal = !state.deckHorizontal; state.deckZoom = 1; applyBlueprintTransform(); });
    if (fsBtn) fsBtn.addEventListener('click', openDeckFullscreenModal);

    const modalPrev = $('#modal-deck-prev');
    const modalNext = $('#modal-deck-next');
    const modalZoomIn = $('#modal-zoom-in');
    const modalZoomOut = $('#modal-zoom-out');

    if (modalPrev) {
      modalPrev.addEventListener('click', () => {
        const idx = DATA.decks.findIndex((d) => d.num === state.activeDeckNum);
        state.activeDeckNum = DATA.decks[(idx + 1) % DATA.decks.length].num;
        renderDecksExplorer();
        syncDeckModal();
      });
    }
    if (modalNext) {
      modalNext.addEventListener('click', () => {
        const idx = DATA.decks.findIndex((d) => d.num === state.activeDeckNum);
        state.activeDeckNum = DATA.decks[(idx - 1 + DATA.decks.length) % DATA.decks.length].num;
        renderDecksExplorer();
        syncDeckModal();
      });
    }
    if (modalZoomIn) modalZoomIn.addEventListener('click', () => { state.modalDeckZoom = Math.min(980, state.modalDeckZoom + 110); syncDeckModal(); });
    if (modalZoomOut) modalZoomOut.addEventListener('click', () => { state.modalDeckZoom = Math.max(260, state.modalDeckZoom - 110); syncDeckModal(); });

    // Delegated Global Clicks
    document.addEventListener('click', (e) => {
      const modeBtn = e.target.closest('[data-explode-mode]');
      if (modeBtn) {
        const mode = modeBtn.dataset.explodeMode;
        state.anatomy.selectedZone = null;
        if (mode === 'assembled') { state.anatomy.mode = 'assembled'; animateExplodeTo(0, 1100); }
        else {
          state.anatomy.mode = mode;
          if (state.anatomy.progress < 75) animateExplodeTo(100, 1250);
          else { state.anatomy.progress = 100; updateAnatomy3DTransforms(true); }
        }
        renderAnatomyInspector();
        return;
      }

      const camBtn = e.target.closest('[data-cam]');
      if (camBtn) {
        const preset = camBtn.dataset.cam;
        state.anatomy.camPreset = preset;
        state.anatomy.autoSpin = false;
        const spinBtn = $('#cam-spin-btn');
        if (spinBtn) spinBtn.setAttribute('aria-pressed', 'false');
        if (preset === 'iso') { state.anatomy.rx = 58; state.anatomy.rz = -48; }
        if (preset === 'side') { state.anatomy.rx = 70; state.anatomy.rz = -16; }
        if (preset === 'top') { state.anatomy.rx = 22; state.anatomy.rz = -20; }
        $$('[data-cam]').forEach((b) => b.setAttribute('aria-pressed', b === camBtn ? 'true' : 'false'));
        updateAnatomy3DTransforms(false);
        return;
      }

      const anatDeckBtn = e.target.closest('[data-anatomy-deck]');
      if (anatDeckBtn) {
        state.anatomy.selectedDeck = Number(anatDeckBtn.dataset.anatomyDeck);
        state.anatomy.selectedZone = null;
        if (state.anatomy.progress < 35) { state.anatomy.mode = 'levels'; animateExplodeTo(92, 950); }
        else updateAnatomy3DTransforms(false);
        renderAnatomyInspector();
        return;
      }

      const zoneBtn = e.target.closest('[data-anatomy-zone]');
      if (zoneBtn) {
        const zId = zoneBtn.dataset.anatomyZone;
        const zone = DATA.shipZones.find((z) => z.id === zId);
        if (zone) {
          state.anatomy.mode = 'zones';
          state.anatomy.selectedZone = state.anatomy.selectedZone === zId ? null : zId;
          state.anatomy.selectedDeck = zone.decks[zone.decks.length - 1];
          if (state.anatomy.progress < 90) animateExplodeTo(100, 1100);
          else updateAnatomy3DTransforms(true);
          renderAnatomyInspector();
        }
        return;
      }

      const profBtn = e.target.closest('[data-profile-deck]');
      if (profBtn) {
        state.activeProfileDeck = Number(profBtn.dataset.profileDeck);
        renderShipProfile();
        return;
      }

      const jumpBtn = e.target.closest('[data-jump-deck]');
      if (jumpBtn) {
        selectDeck(Number(jumpBtn.dataset.jumpDeck), true);
        return;
      }

      const modalJump = e.target.closest('[data-modal-jump-deck]');
      if (modalJump) {
        const deckNum = Number(modalJump.dataset.modalJumpDeck);
        closeTopLayer($('#cabin-modal')).then(() => selectDeck(deckNum, true));
        return;
      }

      const tierBtn = e.target.closest('[data-cabin-tier]');
      if (tierBtn) {
        state.activeCabinTier = tierBtn.dataset.cabinTier;
        renderCabinsSection();
        return;
      }

      const toggleViewBtn = e.target.closest('[data-toggle-cabin-view]');
      if (toggleViewBtn) {
        const card = toggleViewBtn.closest('.cabin-card');
        if (card) {
          const nextView = card.dataset.view === 'photo' ? 'plan' : 'photo';
          card.dataset.view = nextView;
          toggleViewBtn.textContent = nextView === 'plan' ? `📷 ${t('viewPhotoBtn')}` : `📐 ${t('viewFloorplanBtn')}`;
        }
        return;
      }

      const inspectBtn = e.target.closest('[data-inspect-cabin]');
      if (inspectBtn) {
        openCabinInspector(inspectBtn.dataset.inspectCabin);
        return;
      }

      const selectDeckBtn = e.target.closest('[data-select-deck]');
      if (selectDeckBtn) {
        selectDeck(Number(selectDeckBtn.dataset.selectDeck), false);
        return;
      }

      const lbEl = e.target.closest('[data-lightbox-src]');
      if (lbEl) {
        openLightbox(lbEl.dataset.lightboxSrc, lbEl.dataset.lightboxTitle || 'MSC Poesia');
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot Application
     ------------------------------------------------------------------------ */
  function boot() {
    renderAll();
    setupDialogs();
    bindEvents();
    initAnatomyInteractions();
    initOceanCanvas();
    initScrollFallbacks();
    initCounters();
    initInteractivePolish();
    initBlueprintPan();
    applyUrlParams();
    window.addEventListener('resize', applyBlueprintTransform, { passive: true });

    // Brief opening compass curtain ONLY on first visit to Home during session
    const curtain = $('#compass-curtain');
    if (curtain) {
      let alreadySeen = false;
      try {
        alreadySeen = window.sessionStorage.getItem('mscPoesiaIntroSeen') === '1';
        window.sessionStorage.setItem('mscPoesiaIntroSeen', '1');
      } catch {
        /* ignore */
      }
      if (alreadySeen || state.motionPaused) {
        curtain.classList.add('is-done');
      } else {
        setTimeout(() => curtain.classList.add('is-done'), 650);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
