/* ==========================================================================
   AMOC in Focus, interactive summary: FLIPBOOK ENGINE
   Builds the pages from window.CONTENT and runs navigation, the page turn,
   zoom, the all-pages sheet, enlarged figures, glossary and explorers.
   ========================================================================== */
(() => {
  'use strict';

  const C = window.CONTENT;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* --- settings: adjust behaviour here ------------------------------------ */
  const PAGE_W = 600;
  const PAGE_H = 848;
  const TURN_MS = 720;                 // duration of a page turn
  const FADE_MS = 160;                 // crossfade for jumps, keys and reduced motion
  const ZOOMS = [1, 1.5, 2.2];          // zoom steps
  const MIN_SCALE = 0.66;              // below this a spread is too small to read
  const READ_BELOW_PX = 640;           // narrower screens get the reading view
  const EASE_TURN = 'cubic-bezier(0.77, 0, 0.175, 1)';

  const app = $('#app');
  const book = $('#book');
  const shift = $('#shift');
  const sizer = $('#sizer');
  const viewport = $('#viewport');
  const N = C.pages.length;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const debug = new URLSearchParams(location.search).has('debug');

  const state = { mode: 'spread', page: 0, zoom: 0, busy: null, scale: 1 };

  /* ==========================================================================
     Rendering
     ========================================================================== */

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // inline markup: **bold**, {g:key|text}, {goto:7|text}
  function inline(s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\{g:([a-z]+)\|([^}]+)\}/g, (_, k, t) =>
        C.glossary[k] ? `<button type="button" class="term" data-term="${k}" aria-haspopup="dialog">${t}</button>` : t)
      .replace(/\{goto:(\d+)\|([^}]+)\}/g, '<button type="button" class="goto" data-goto="$1">$2</button>')
      .replace(/\n/g, '<br>');   // a line break kept from the source
  }

  const chapterOf = (id) => C.chapters.find((c) => c.id === id);
  const chapterAt = (i) => C.chapters.find((c) => i >= c.start && i <= c.end);

  function figure(b) {
    const f = C.figures[b.id];
    if (!f) return '';
    // `width` (e.g. '60%') sets a narrower figure, centred, where a page is full
    const width = b.width ? ` style="width:${esc(b.width)};margin-inline:auto"` : '';
    return `<figure class="fig span${b.narrow ? ' narrow' : ''}"${width}>
      ${b.title ? `<p class="fig-title">${inline(b.title)}</p>` : ''}
      <button type="button" class="fig-btn" data-fig="${b.id}" aria-label="Enlarge figure">
        <img src="${f.src}" width="${f.w}" height="${f.h}" alt="${esc(f.alt)}" loading="lazy" decoding="async">
      </button>
      ${b.caption ? `<figcaption>${inline(b.caption)}</figcaption>` : ''}
    </figure>`;
  }

  const listHTML = (items, cls = '') => `<ul class="list ${cls}">${items.map((i) => `<li>${inline(i)}</li>`).join('')}</ul>`;

  const BLOCKS = {
    h2: (b) => `<h2>${inline(b.text)}</h2>`,
    h3: (b) => `<h3>${inline(b.text)}</h3>`,
    p: (b) => `<p>${inline(b.text)}</p>`,
    lead: (b) => `<p class="lead">${inline(b.text)}</p>`,
    list: (b) => b.numbered
      ? `<ol class="list numbered${b.big ? ' big' : ''}">${b.items.map((i) => `<li>${inline(i)}</li>`).join('')}</ol>`
      : listHTML(b.items, b.big ? 'big' : ''),
    fig: figure,
    facts: (b) => `<div class="facts${b.wide ? ' wide span' : ''}">${b.items.map((f) =>
      `<div class="fact"><span class="fact-value">${inline(f.value)}</span><p>${inline(f.text)}</p></div>`).join('')}</div>`,
    quote: (b) => `<blockquote class="quote span"><p>“${inline(b.text)}”</p><cite>${inline(b.source)}</cite></blockquote>`,
    takeaways: (b) => `<section class="takeaways span" aria-label="${esc(b.title || 'Key takeaways')}"><h3>${inline(b.title || 'Key takeaways')}</h3>${
      b.pending ? `<p class="pending-note">${inline(b.pending)}</p>` : listHTML(b.items)}</section>`,
    howto: (b) => `<ul class="howto">${b.items.map(([k, v]) => `<li><strong>${inline(k)}</strong>${inline(v)}</li>`).join('')}</ul>`,
    imprint: (b) => `<dl class="imprint">${b.rows.map(([k, v]) => `<dt>${inline(k)}</dt><dd>${inline(v)}</dd>`).join('')}</dl>`,
    // an entry without a page is listed but not linked (its section is not in the book yet)
    contents: (b) => `<ol class="contents">${b.items.map((it) =>
      `<li class="${it.major ? 'major' : ''}">${it.page == null
        ? `<span class="entry"><span>${inline(it.label)}</span></span>`
        : `<button type="button" data-goto="${it.page}"><span>${inline(it.label)}</span><span class="pg">${it.page}</span></button>`}</li>`).join('')}</ol>`,
    words: (b) => `<ul class="words">${b.items.map(([w, d]) =>
      `<li><span class="word"><b>${w[0]}</b>${w.slice(1)}</span><p>${inline(d)}</p></li>`).join('')}</ul>`,
    compare: (b) => `<div class="compare span"><p class="compare-cap">${inline(b.caption)}</p><div class="compare-grid">${b.cols.map((c) =>
      `<div class="compare-col"><h4>${inline(c.head)}</h4><p class="sub">${inline(c.sub)}</p>${listHTML(c.items)}</div>`).join('')}</div></div>`,
    explorer: (b) => explorerHTML(b.id),
    // a tinted panel holding other blocks, with an optional inset beside the text
    box: (b) => `<section class="box span${b.bottom ? ' bottom' : ''}${b.inset ? ' has-inset' : ''}" aria-label="${esc(b.title)}">
      <h3>${inline(b.title)}</h3>
      <div class="box-body"><div class="box-text">${b.inset ? `<div class="box-inset">${renderBlock(b.inset)}</div>` : ''}${b.blocks.map(renderBlock).join('')}</div></div></section>`,
    // marks where a figure that does not exist yet will go
    placeholder: (b) => `<div class="placeholder" role="img" aria-label="${esc(b.text)}"><span>${inline(b.text)}</span></div>`,
  };
  const renderBlock = (b) => (BLOCKS[b.t] ? BLOCKS[b.t](b) : '');

  function folio(i, p) {
    const ch = chapterOf(p.chapter);
    const label = ch ? (ch.title || ch.label) : C.meta.runningHead;
    const num = `<span class="folio-num">${i}</span>`;
    const text = `<span>${esc(label)}</span>`;
    // page number on the outer edge, running text on the inner edge:
    // odd pages sit on the left of a spread, even pages on the right
    return `<div class="folio" aria-hidden="true">${i % 2 ? num + text : text + num}</div>`;
  }

  const WAVE = '<svg class="wave" viewBox="0 0 595.276 841.89" preserveAspectRatio="none" aria-hidden="true" style="aspect-ratio:auto;height:100%"><path d="M -3.15 693.2 C 88.24 755.42 203.55 779.32 312.14 772.17 C 420.13 765.06 501.93 739 597.7 747.16 L 597.7 844.32 L -3.15 844.32 Z"/></svg>';
  const LOGOS = `<div class="logos">
      <img src="assets/cover/logo-amoc.png" alt="AMOC in Focus">
      <img class="logo-jpi-oceans" src="assets/cover/logo-jpi-oceans.png" alt="JPI Oceans">
      <img src="assets/cover/logo-jpi-climate.png" alt="JPI Climate">
      <img src="assets/cover/logo-un-decade.png" alt="UN Decade of Ocean Science for Sustainable Development 2021–2030">
    </div>`;

  function coverHTML() {
    const m = C.meta;
    return `<img class="cover-art" src="assets/cover/ridges.webp" alt="" decoding="async">
      <div class="cover-text">
        <h1>AMOC<br>in Focus</h1>
        <p class="cover-sub">${inline(m.subtitle)}</p>
      </div>
      ${WAVE}${LOGOS}`;
  }

  function backHTML() {
    return `<img class="cover-art" src="assets/cover/ridges.webp" alt="" decoding="async">
      <div class="back-text">
        <h2>AMOC in Focus</h2>
        ${C.meta.back.map((t) => `<p>${inline(t)}</p>`).join('')}
      </div>
      ${WAVE}${LOGOS}`;
  }

  function buildPage(p, i) {
    const el = document.createElement('article');
    el.className = 'page';
    el.dataset.page = i;
    if (p.type === 'cover') {
      el.classList.add('cover');
      el.setAttribute('aria-label', 'Cover');
      el.innerHTML = coverHTML();
      return el;
    }
    if (p.type === 'back') {
      el.classList.add('back');
      el.setAttribute('aria-label', 'Back cover');
      el.innerHTML = backHTML();
      return el;
    }
    if (p.tone) el.classList.add(`tone-${p.tone}`);
    if (p.blank) el.classList.add('is-blank');
    el.setAttribute('aria-label', `Page ${i}`);
    let band = '';
    if (p.opener) {
      const ch = chapterOf(p.opener);
      band = `<header class="band" style="background-position:${ch.art || '50% 50%'}">
        <span class="band-n" aria-hidden="true">${ch.n}</span>
        <p class="band-title">${inline(ch.title || ch.label)}</p></header>`;
    }
    const cols = p.cols || 1;
    const body = p.blocks.map(renderBlock).join('');
    el.innerHTML = `${band}<div class="flow cols-${cols}">${body}</div>${folio(i, p)}`;
    return el;
  }

  /* --- explorers ------------------------------------------------------------ */
  function explorerHTML(id) {
    const x = C.explorers[id];
    // a legend only when the tags carry an explanation
    const legend = x.tags && Object.values(x.tags).some((t) => t.text)
      ? `<p class="x-legend">${Object.entries(x.tags).map(([k, t]) =>
        `<span><span class="tag tag-${k}">${esc(t.label)}</span>${esc(t.text || '')}</span>`).join('')}</p>` : '';
    const chips = x.tabs.map((t, i) =>
      `<button type="button" class="chip" role="tab" id="x-${id}-${i}" aria-selected="${i === 0}" aria-controls="x-${id}-panel" tabindex="${i === 0 ? 0 : -1}" data-i="${i}">${esc(t.label)}</button>`).join('');
    return `<section class="explorer" data-explorer="${id}">
      ${x.title ? `<h2>${inline(x.title)}</h2>` : ''}
      ${x.intro ? `<p class="intro">${inline(x.intro)}</p>` : ''}
      ${legend}
      <p class="x-label" id="x-${id}-label">${esc(x.tabLabel)}</p>
      <div class="chips" role="tablist" aria-labelledby="x-${id}-label">${chips}</div>
      <div class="x-panel" role="tabpanel" id="x-${id}-panel" aria-labelledby="x-${id}-0">${explorerPanel(id, 0)}</div>
      ${x.note ? `<p class="x-note">${inline(x.note)}</p>` : ''}
    </section>`;
  }

  function explorerPanel(id, i) {
    const x = C.explorers[id];
    const t = x.tabs[i];
    if (x.columns) {
      return `<p class="x-head">${esc(t.label)}</p><div class="x-cols">${t.rows.map((r) =>
        `<div><h4>${esc(r.label)}</h4><p>${inline(r.text)}</p></div>`).join('')}</div>`;
    }
    return `<p class="x-head">${esc(t.title || t.label)}</p>${t.rows.map((r) => {
      const tag = r.tag ? `<span class="tag tag-${r.tag}">${esc(x.tags[r.tag].label)}</span>` : '';
      const body = r.items ? listHTML(r.items) : `<p>${tag}${inline(r.text)}</p>`;
      return `<div class="x-row"><h4>${esc(r.label)}</h4>${body}</div>`;
    }).join('')}`;
  }

  function selectChip(chip, focus) {
    const ex = chip.closest('.explorer');
    const id = ex.dataset.explorer;
    const i = +chip.dataset.i;
    $$('.chip', ex).forEach((c) => {
      const on = c === chip;
      c.setAttribute('aria-selected', on);
      c.tabIndex = on ? 0 : -1;
    });
    const panel = $('.x-panel', ex);
    panel.innerHTML = explorerPanel(id, i);
    panel.setAttribute('aria-labelledby', chip.id);
    panel.classList.remove('swap');
    void panel.offsetWidth;            // restart the swap animation
    panel.classList.add('swap');
    if (focus) chip.focus();
  }

  /* --- build everything ----------------------------------------------------- */
  const pages = C.pages.map((p, i) => buildPage(p, i));
  pages.forEach((el) => shift.appendChild(el));

  // a dropped request leaves a broken figure: retry each image once
  $$('.fig img', shift).forEach((img) => {
    img.addEventListener('error', () => {
      if (img.dataset.retried) return;
      img.dataset.retried = '';
      img.src = `${img.getAttribute('src')}?r=1`;
    });
  });

  // chapter tabs
  $('#tabs').innerHTML = C.chapters.map((c) =>
    `<button type="button" class="tab" data-goto="${c.go ?? c.start}" data-chapter="${c.id}">${c.n ? `<span class="tab-n">${c.n}</span>` : ''}${esc(c.label)}</button>`).join('');

  // icons
  $('#prev').innerHTML = icon('prev');
  $('#next').innerHTML = icon('next');
  $('#btn-thumbs').innerHTML = icon('thumbs');
  $('#btn-zoom-in').innerHTML = icon('zoom-in');
  $('#btn-zoom-out').innerHTML = icon('zoom-out');
  $('#btn-full').innerHTML = icon('fullscreen');
  $$('[data-close]').forEach((b) => { b.innerHTML = icon('close'); });

  /* ==========================================================================
     Spreads and layout
     ========================================================================== */

  // spread s shows pages 2s-1 (left) and 2s (right); spread 0 is the cover alone
  const spreadOf = (i) => Math.floor((i + 1) / 2);
  const lastSpread = spreadOf(N - 1);
  const leftOf = (s) => (2 * s - 1 >= 0 && 2 * s - 1 < N ? 2 * s - 1 : null);
  const rightOf = (s) => (2 * s < N ? 2 * s : null);
  // a lone cover or back cover is centred
  const shiftOf = (s) => (leftOf(s) === null ? -PAGE_W / 2 : rightOf(s) === null ? PAGE_W / 2 : 0);

  function visiblePages() {
    if (state.mode === 'single') return [state.page];
    const s = spreadOf(state.page);
    return [leftOf(s), rightOf(s)].filter((x) => x !== null);
  }

  function place() {
    pages.forEach((el) => {
      el.classList.remove('at-left', 'at-right');
      el.inert = true;
    });
    if (state.mode === 'read') {
      pages.forEach((el) => { el.inert = false; });
      return;
    }
    if (state.mode === 'single') {
      const el = pages[state.page];
      el.classList.add('at-left');
      el.inert = false;
      shift.style.transform = '';
    } else {
      const s = spreadOf(state.page);
      const l = leftOf(s);
      const r = rightOf(s);
      if (l !== null) { pages[l].classList.add('at-left'); pages[l].inert = false; }
      if (r !== null) { pages[r].classList.add('at-right'); pages[r].inert = false; }
      shift.style.transform = `translateX(${shiftOf(s)}px)`;
    }
    warm();
    updateChrome();
  }

  // load figures on the spreads either side, so a turned page never shows a blank figure
  function warm() {
    const s = spreadOf(state.page);
    for (let k = s - 1; k <= s + 2; k++) {
      [leftOf(k), rightOf(k)].forEach((i) => {
        if (i === null || i < 0) return;
        $$('.fig img:not([data-warm])', pages[i]).forEach((img) => {
          img.loading = 'eager';
          img.dataset.warm = '';
          img.decode().catch(() => {});   // decode now, not when the page first shows
        });
      });
    }
  }

  function layout() {
    const vw = viewport.clientWidth;
    const vh = viewport.clientHeight;
    const pad = 16;
    const spreadScale = Math.min((vw - pad) / (2 * PAGE_W), (vh - pad) / PAGE_H);
    const singleScale = Math.min((vw - pad) / PAGE_W, (vh - pad) / PAGE_H);
    let mode;
    if (window.innerWidth < READ_BELOW_PX) mode = 'read';
    else if (spreadScale >= MIN_SCALE) mode = 'spread';
    else if (singleScale >= MIN_SCALE) mode = 'single';
    else mode = 'read';

    if (mode !== state.mode) {
      app.classList.remove(`mode-${state.mode}`);
      state.mode = mode;
      state.zoom = 0;
    }
    app.classList.add(`mode-${mode}`);

    if (mode === 'read') {
      sizer.style.cssText = '';
      book.style.cssText = '';
      viewport.classList.remove('zoomed');
      place();
      updateChrome();
      return;
    }
    const bookW = mode === 'spread' ? 2 * PAGE_W : PAGE_W;
    const fit = mode === 'spread' ? spreadScale : singleScale;
    const s = fit * ZOOMS[state.zoom];
    state.scale = s;
    book.style.width = `${bookW}px`;
    book.style.transform = `scale(${s})`;
    sizer.style.width = `${Math.round(bookW * s)}px`;
    sizer.style.height = `${Math.round(PAGE_H * s)}px`;
    viewport.classList.toggle('zoomed', state.zoom > 0);
    place();
  }

  /* ==========================================================================
     Navigation
     ========================================================================== */

  // Scroll one box and nothing else. scrollIntoView would also move everything
  // around it, including the host page when the book sits in an iframe there.
  function scrollInside(box, el, how, behavior = 'auto') {
    const b = box.getBoundingClientRect();
    const e = el.getBoundingClientRect();
    let left = 0;
    let top = 0;
    if (how === 'across') left = e.left < b.left ? e.left - b.left : Math.max(0, e.right - b.right);
    else if (how === 'top') top = e.top - b.top;
    else if (how === 'middle') top = (e.top + e.bottom - b.top - b.bottom) / 2;
    if (left || top) box.scrollBy({ left, top, behavior });
  }

  function updateChrome() {
    const vis = state.mode === 'read' ? [state.page] : visiblePages();
    const first = Math.min(...vis);
    const last = Math.max(...vis);
    const name = (i) => (i === 0 ? 'Cover' : i === N - 1 ? 'Back cover' : null);
    let text;
    if (vis.length === 1 && name(first)) text = name(first);
    else if (state.mode === 'read') text = name(first) || `Page ${first} of ${N - 2}`;
    else text = vis.length === 2 ? `Pages ${first}–${last} of ${N - 2}` : `Page ${first} of ${N - 2}`;
    $('#counter').textContent = text;

    const atStart = state.mode === 'single' ? state.page === 0 : spreadOf(state.page) === 0;
    const atEnd = state.mode === 'single' ? state.page === N - 1 : spreadOf(state.page) === lastSpread;
    $('#prev').disabled = atStart;
    $('#next').disabled = atEnd;
    $('#btn-zoom-out').disabled = state.zoom === 0;
    $('#btn-zoom-in').disabled = state.zoom === ZOOMS.length - 1;

    const ref = vis.find((i) => chapterAt(i)) ?? first;
    const ch = chapterAt(ref);
    $$('.tab').forEach((t) => t.setAttribute('aria-current', ch && t.dataset.chapter === ch.id ? 'true' : 'false'));
    const cur = $('.tab[aria-current="true"]');
    if (cur) scrollInside($('#tabs'), cur, 'across');

    history.replaceState(null, '', `#p${first}`);
  }

  function finishTurn() {
    if (state.busy) state.busy();
  }

  function go(target, how = 'auto') {
    target = Math.max(0, Math.min(N - 1, target));
    finishTurn();
    if (state.mode === 'read') {
      state.page = target;
      scrollInside(viewport, pages[target], 'top', reduceMotion.matches ? 'auto' : 'smooth');
      updateChrome();
      return;
    }
    const from = state.mode === 'single' ? state.page : spreadOf(state.page);
    const to = state.mode === 'single' ? target : spreadOf(target);
    if (from === to) { state.page = target; place(); return; }
    const adjacent = Math.abs(to - from) === 1;
    if (how === 'turn' && adjacent && !reduceMotion.matches) {
      turn(from, to, target);
    } else {
      fade(target);
    }
  }

  function fade(target) {
    book.classList.add('fading');
    const t = setTimeout(() => {
      state.page = target;
      place();
      book.classList.remove('fading');
      state.busy = null;
    }, FADE_MS);
    state.busy = () => { clearTimeout(t); state.page = target; place(); book.classList.remove('fading'); state.busy = null; };
  }

  const step = (dir, how) => {
    if (state.mode === 'single') return go(state.page + dir, how);
    const s = spreadOf(state.page) + dir;
    if (s < 0 || s > lastSpread) return;
    go(leftOf(s) ?? rightOf(s), how);
  };

  /* --- the page turn ---------------------------------------------------------- */
  function makeLeaf(side) {
    const leaf = document.createElement('div');
    leaf.className = `leaf leaf-${side}`;
    leaf.innerHTML = '<div class="face face-front"><div class="shade"></div></div><div class="face face-back"><div class="shade"></div></div>';
    shift.appendChild(leaf);
    return leaf;
  }

  function turn(from, to, target) {
    const fwd = to > from;
    const single = state.mode === 'single';
    let leaf;
    let frontPage;
    let backPage;
    const underneath = [];

    if (single) {
      leaf = makeLeaf('right');
      leaf.style.left = '0px';
      if (fwd) { frontPage = pages[from]; underneath.push([pages[to], 'at-left']); }
      else { frontPage = pages[to]; underneath.push([pages[from], 'at-left']); }
      $('.face-back', leaf).classList.add('face-blank');
    } else if (fwd) {
      leaf = makeLeaf('right');
      frontPage = pages[rightOf(from)];
      backPage = pages[leftOf(to)];
      if (leftOf(from) !== null) underneath.push([pages[leftOf(from)], 'at-left']);
      if (rightOf(to) !== null) underneath.push([pages[rightOf(to)], 'at-right']);
    } else {
      leaf = makeLeaf('left');
      frontPage = pages[leftOf(from)];
      backPage = pages[rightOf(to)];
      if (leftOf(to) !== null) underneath.push([pages[leftOf(to)], 'at-left']);
      if (rightOf(from) !== null) underneath.push([pages[rightOf(from)], 'at-right']);
    }

    pages.forEach((el) => { el.classList.remove('at-left', 'at-right'); el.inert = true; });
    underneath.forEach(([el, cls]) => el.classList.add(cls));
    $('.face-front', leaf).prepend(frontPage);
    if (backPage) $('.face-back', leaf).prepend(backPage);

    // single mode: forward swings the page away, back swings the previous page in
    const angle = single ? -180 : fwd ? -180 : 180;
    const frames = single && !fwd
      ? [{ transform: 'rotateY(-180deg)' }, { transform: 'rotateY(0deg)' }]
      : [{ transform: 'rotateY(0deg)' }, { transform: `rotateY(${angle}deg)` }];
    const opts = { duration: TURN_MS, easing: EASE_TURN, fill: 'forwards' };
    const anims = [leaf.animate(frames, opts)];

    // light falls off the page as it lifts, and back on as it lands
    const shadeFront = $('.face-front .shade', leaf);
    const shadeBack = $('.face-back .shade', leaf);
    const outward = single && !fwd ? [0.28, 0] : [0, 0.28];
    anims.push(shadeFront.animate([{ opacity: outward[0] }, { opacity: outward[1] }], opts));
    anims.push(shadeBack.animate([{ opacity: 0.28 }, { opacity: 0 }], opts));

    // swap the faces when the page stands on its edge (halfway): Safari does not always
    // hide a face that has turned away, and shows it mirrored instead
    const hideAtHalf = [{ opacity: 1 }, { opacity: 1, offset: 0.5 }, { opacity: 0, offset: 0.5 }, { opacity: 0 }];
    const showAtHalf = [{ opacity: 0 }, { opacity: 0, offset: 0.5 }, { opacity: 1, offset: 0.5 }, { opacity: 1 }];
    const backFirst = single && !fwd;
    anims.push($('.face-front', leaf).animate(backFirst ? showAtHalf : hideAtHalf, opts));
    anims.push($('.face-back', leaf).animate(backFirst ? hideAtHalf : showAtHalf, opts));

    // move the book sideways only when the turn opens or closes it (cover, back cover)
    if (!single && shiftOf(from) !== shiftOf(to)) {
      anims.push(shift.animate(
        [{ transform: `translateX(${shiftOf(from)}px)` }, { transform: `translateX(${shiftOf(to)}px)` }],
        opts));
    }

    let done = false;
    const end = () => {
      if (done) return;
      done = true;
      anims.forEach((a) => a.cancel());
      shift.appendChild(frontPage);
      if (backPage) shift.appendChild(backPage);
      leaf.remove();
      state.page = target;
      state.busy = null;
      place();
    };
    state.busy = end;
    anims[0].finished.then(end, () => {});
  }

  /* ==========================================================================
     Zoom, full screen, panning
     ========================================================================== */

  function setZoom(z) {
    if (state.mode === 'read') return;
    z = Math.max(0, Math.min(ZOOMS.length - 1, z));
    if (z === state.zoom) return;
    const cx = (viewport.scrollLeft + viewport.clientWidth / 2) / (sizer.offsetWidth || 1);
    const cy = (viewport.scrollTop + viewport.clientHeight / 2) / (sizer.offsetHeight || 1);
    state.zoom = z;
    layout();
    viewport.scrollLeft = cx * sizer.offsetWidth - viewport.clientWidth / 2;
    viewport.scrollTop = cy * sizer.offsetHeight - viewport.clientHeight / 2;
  }

  // drag to pan when zoomed (mouse); touch scrolls natively
  let pan = null;
  viewport.addEventListener('pointerdown', (e) => {
    if (state.zoom === 0 || e.pointerType !== 'mouse' || e.target.closest('button, a')) return;
    pan = { x: e.clientX, y: e.clientY, l: viewport.scrollLeft, t: viewport.scrollTop };
    viewport.classList.add('panning');
    viewport.setPointerCapture(e.pointerId);
  });
  viewport.addEventListener('pointermove', (e) => {
    if (!pan) return;
    viewport.scrollLeft = pan.l - (e.clientX - pan.x);
    viewport.scrollTop = pan.t - (e.clientY - pan.y);
  });
  const endPan = () => { pan = null; viewport.classList.remove('panning'); };
  viewport.addEventListener('pointerup', endPan);
  viewport.addEventListener('pointercancel', endPan);

  // swipe to turn (touch and pen, not zoomed)
  let swipe = null;
  viewport.addEventListener('pointerdown', (e) => {
    if (state.mode === 'read' || state.zoom > 0 || e.pointerType === 'mouse') return;
    swipe = { x: e.clientX, y: e.clientY, t: performance.now() };
  });
  viewport.addEventListener('pointerup', (e) => {
    if (!swipe) return;
    const dx = e.clientX - swipe.x;
    const dy = e.clientY - swipe.y;
    const fast = performance.now() - swipe.t < 600;
    swipe = null;
    if (fast && Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) step(dx < 0 ? 1 : -1, 'turn');
  });

  /* ==========================================================================
     Dialogs: all pages, figure, glossary
     ========================================================================== */

  const thumbs = $('#thumbs');
  let thumbsBuilt = false;

  function buildThumbs() {
    const grid = $('#thumb-grid');
    const scale = 100 / PAGE_W;           // .thumb-page is 6.25rem = 100px wide
    const groups = [];
    for (let s = 0; s <= lastSpread; s++) groups.push([leftOf(s), rightOf(s)].filter((x) => x !== null));
    grid.innerHTML = groups.map((g) => {
      const label = g.length === 1 ? (g[0] === 0 ? 'Cover' : 'Back cover') : `Pages ${g[0]}–${g[1]}`;
      const ch = chapterAt(g[0]);
      return `<button type="button" class="thumb" data-goto="${g[0]}" data-pages="${g.join(',')}">
        <span class="thumb-pages">${g.map((i) => `<span class="thumb-page" data-clone="${i}"></span>`).join('')}</span>
        <span class="thumb-label"><b>${label}</b>${ch && ch.n ? ` · ${esc(ch.label)}` : ''}</span></button>`;
    }).join('');
    $$('.thumb-page', grid).forEach((slot) => {
      const clone = pages[+slot.dataset.clone].cloneNode(true);
      clone.classList.remove('at-left', 'at-right');
      clone.removeAttribute('id');
      $$('[id]', clone).forEach((n) => n.removeAttribute('id'));
      clone.style.setProperty('--thumb-scale', scale);
      clone.inert = true;
      clone.setAttribute('aria-hidden', 'true');
      $$('img[loading]', clone).forEach((img) => img.setAttribute('loading', 'eager'));
      slot.appendChild(clone);
    });
    thumbsBuilt = true;
  }

  function openThumbs() {
    if (!thumbsBuilt) buildThumbs();
    const vis = state.mode === 'read' ? [state.page] : visiblePages();
    $$('.thumb', thumbs).forEach((t) => {
      const on = t.dataset.pages.split(',').some((p) => vis.includes(+p));
      t.setAttribute('aria-current', on ? 'true' : 'false');
    });
    thumbs.showModal();
    const cur = $('.thumb[aria-current="true"]', thumbs);
    if (cur) { scrollInside(thumbs, cur, 'middle'); cur.focus({ preventScroll: true }); }
  }

  const lightbox = $('#lightbox');
  function openFigure(btn) {
    const f = C.figures[btn.dataset.fig];
    const img = $('#lightbox-img');
    img.src = f.src;
    img.alt = f.alt;
    const cap = btn.closest('figure').querySelector('figcaption');
    $('#lightbox-cap').innerHTML = cap ? cap.innerHTML : '';
    lightbox.showModal();
  }

  const gloss = $('#gloss');
  let glossFrom = null;
  function openGloss(btn) {
    const g = C.glossary[btn.dataset.term];
    $('#gloss-term').textContent = g.term;
    $('#gloss-text').textContent = g.text;
    glossFrom = btn;
    if (!gloss.matches(':popover-open')) gloss.showPopover();
    const r = btn.getBoundingClientRect();
    const w = gloss.offsetWidth;
    const h = gloss.offsetHeight;
    const gap = 8;
    const below = r.bottom + gap + h < innerHeight;
    const left = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2));
    gloss.style.left = `${left}px`;
    gloss.style.top = `${below ? r.bottom + gap : Math.max(12, r.top - gap - h)}px`;
    gloss.style.transformOrigin = `${r.left + r.width / 2 - left}px ${below ? '0' : '100%'}`;
  }
  gloss.addEventListener('toggle', (e) => {
    if (e.newState === 'closed' && glossFrom && document.activeElement === document.body) glossFrom.focus();
  });

  $$('dialog').forEach((d) => {
    d.addEventListener('click', (e) => {
      if (e.target === d || e.target.closest('[data-close]')) d.close();
    });
  });

  /* ==========================================================================
     Events
     ========================================================================== */

  document.addEventListener('click', (e) => {
    const t = e.target.closest('button');
    if (!t) return;
    if (t.matches('.term')) return openGloss(t);
    if (t.matches('.fig-btn')) return openFigure(t);
    if (t.matches('.chip')) return selectChip(t);
    if (t.dataset.goto !== undefined) {
      if (thumbs.open) thumbs.close();
      return go(+t.dataset.goto, 'jump');
    }
  });

  $('#prev').addEventListener('click', () => step(-1, 'turn'));
  $('#next').addEventListener('click', () => step(1, 'turn'));
  $('#btn-thumbs').addEventListener('click', openThumbs);
  $('#btn-zoom-in').addEventListener('click', () => setZoom(state.zoom + 1));
  $('#btn-zoom-out').addEventListener('click', () => setZoom(state.zoom - 1));
  $('#btn-full').addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else app.requestFullscreen?.().catch(() => {});
  });
  if (!document.fullscreenEnabled) $('#btn-full').hidden = true;

  // explorer tabs: arrow keys move between chips (and do not turn the page)
  document.addEventListener('keydown', (e) => {
    const chip = e.target.closest && e.target.closest('.chip');
    if (chip && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
      e.preventDefault();
      e.stopPropagation();
      const all = $$('.chip', chip.parentElement);
      let i = all.indexOf(chip);
      if (e.key === 'ArrowRight') i = (i + 1) % all.length;
      if (e.key === 'ArrowLeft') i = (i - 1 + all.length) % all.length;
      if (e.key === 'Home') i = 0;
      if (e.key === 'End') i = all.length - 1;
      selectChip(all[i], true);
      return;
    }
    if (document.querySelector('dialog[open]') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const k = e.key;
    if (state.mode === 'read') return;
    if (k === 'ArrowRight' || k === 'PageDown') { e.preventDefault(); step(1, 'key'); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); step(-1, 'key'); }
    else if (k === 'Home') { e.preventDefault(); go(0, 'key'); }
    else if (k === 'End') { e.preventDefault(); go(N - 1, 'key'); }
    else if (k === '+' || k === '=') setZoom(state.zoom + 1);
    else if (k === '-') setZoom(state.zoom - 1);
  });

  // reading view: track the page in view
  const io = new IntersectionObserver((entries) => {
    if (state.mode !== 'read') return;
    const vis = entries.filter((en) => en.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (vis.length) { state.page = +vis[0].target.dataset.page; updateChrome(); }
  }, { root: viewport, rootMargin: '-40% 0px -55% 0px' });
  pages.forEach((p) => io.observe(p));

  new ResizeObserver(() => { finishTurn(); layout(); }).observe(viewport);

  // links to a page from outside (e.g. #p13) and the back button
  addEventListener('hashchange', () => {
    const m = /^#p(\d+)$/.exec(location.hash);
    if (m) go(+m[1], 'jump');
  });

  /* --- start -------------------------------------------------------------------- */
  const fromHash = /^#p(\d+)$/.exec(location.hash);
  state.page = fromHash ? Math.min(N - 1, +fromHash[1]) : 0;
  layout();
  if (state.mode === 'read' && state.page > 0) scrollInside(viewport, pages[state.page], 'top');

  // overflow check for authors: add ?debug to the URL
  function checkOverflow() {
    const over = [];
    pages.forEach((el, i) => {
      const flow = $('.flow', el);
      if (!flow) return;
      const wasVisible = el.style.visibility;
      el.style.visibility = 'visible';
      const bad = flow.scrollHeight > flow.clientHeight + 1 || flow.scrollWidth > flow.clientWidth + 1;
      el.style.visibility = wasVisible;
      el.classList.toggle('overflowing', bad);
      if (bad) over.push(i);
    });
    if (over.length) console.warn('Pages with overflowing text:', over.join(', '));
    return over;
  }
  window.__book = { go, state, checkOverflow, pages };
  if (debug) {
    app.classList.add('debug');
    document.fonts.ready.then(checkOverflow);
  }
})();
