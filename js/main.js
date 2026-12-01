/* Auravix Bath Studio: interactions */
(() => {
  'use strict';

  const CONFIG = {
    // Your WhatsApp business number (country code + digits), e.g. '919876543210'.
    whatsapp: '',
    // Google Sheets bookings: paste your Apps Script "Web app" URL here (it ends in /exec).
    // See GOOGLE-SHEETS-SETUP.md. While empty, bookings are only shown to the visitor, not saved.
    bookingsEndpoint: 'https://script.google.com/macros/s/AKfycbxLrfXs1EgaMZShKGAjRPnSIdT9T1oysE8qaEOBnESDr_lYuDo3RLJpSZ3VZM-uKY39Lg/exec',
  };

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const img = AVX.img;
  const byId = (id) => AVX.products.find((p) => p.id === id);
  // Nothing on the site shows a price: tiles and lights are quoted at the consultation.
  const catName = { tiles: 'Tile', wall: 'Wall Light', pendant: 'Pendant Light' };
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
  };
  // Water buttons keep their text in an inner label; replacing textContent on the button would wipe the water layers
  const setLabel = (el, text) => { const l = el.querySelector(':scope > .ui-water-btn__label'); (l || el).textContent = text; };
  const heartSVG = '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9-8.8C1.6 7.9 3.7 5 6.8 5c2 0 3.3 1 4.2 2.4C11.9 6 13.2 5 15.2 5c3.1 0 5.2 2.9 3.8 6.2-2 4.4-7 8.8-7 8.8z"/></svg>';

  /* ---------- Toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $('[data-toast]');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('is-on'), 2400);
  }


  /* ---------- Header ---------- */
  const header = $('#header');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  $('[data-focus-search]').addEventListener('click', () => {
    header.classList.toggle('search-open');
    if (header.classList.contains('search-open')) $('[data-search]').focus();
  });

  /* ---------- Hero carousel ---------- */
  const heroEl = $('[data-hero]');
  const dotsEl = $('[data-hero-dots]');
  heroEl.innerHTML = AVX.hero.map((s, i) => `
    <div class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${AVX.hero.length}">
      <img src="${img(s.id, 2000)}" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} />
      <div class="slide__copy">
        <p class="kicker">${s.kicker}</p>
        <h1>${s.title}</h1>
        ${s.consult
          ? `<button class="water-btn water-ink" data-water data-water-shape="rounded" data-open-consult>${s.cta}</button>`
          : `<a class="water-btn water-ink" data-water data-water-shape="rounded" href="${s.href}" data-jump-cat="${s.cat}">${s.cta}</a>`}
      </div>
    </div>`).join('');
  dotsEl.innerHTML = AVX.hero.map((_, i) => `<button role="tab" aria-label="Slide ${i + 1}"></button>`).join('');
  const slides = $$('.slide', heroEl), dots = $$('button', dotsEl);
  let cur = -1, heroT;
  function go(i) {
    if (cur >= 0) { slides[cur].classList.remove('is-on'); dots[cur].classList.remove('is-on'); dots[cur].setAttribute('aria-selected', 'false'); }
    cur = (i + slides.length) % slides.length;
    slides[cur].classList.add('is-on');
    void dots[cur].offsetWidth; // restart progress animation
    dots[cur].classList.add('is-on');
    dots[cur].setAttribute('aria-selected', 'true');
    clearTimeout(heroT);
    heroT = setTimeout(() => go(cur + 1), 6500);
  }
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  $('[data-hero-prev]').addEventListener('click', () => go(cur - 1));
  $('[data-hero-next]').addEventListener('click', () => go(cur + 1));
  let tx = 0;
  heroEl.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
  heroEl.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); });
  go(0);

  /* ---------- Collections ---------- */
  $('[data-collections]').innerHTML = AVX.collections.map((c) => `
    <a class="coll reveal" href="${c.href || '#shop'}" ${c.cat ? `data-jump-cat="${c.cat}"` : ''}>
      <img src="${img(c.id, 700)}" alt="${c.label}" loading="lazy" />
      <span>${c.label}</span>
    </a>`).join('');

  /* ---------- Wishlist ---------- */
  const wish = new Set(store.get('avx-wish', []).filter(byId));
  function renderWish() {
    const items = [...wish].map(byId);
    const c = $('[data-wish-count]');
    c.textContent = items.length;
    c.hidden = !items.length;
    $('[data-wish-empty]').hidden = items.length > 0;
    $('[data-wish-list]').innerHTML = items.map((p) => `
      <div class="wish">
        <img src="${img(p.img, 200)}" alt="" />
        <div><b>${p.name}</b><small>${catName[p.cat]} · ${p.size}</small></div>
        <button aria-label="Remove ${p.name}" data-unwish="${p.id}">✕</button>
      </div>`).join('');
    $$('[data-wish]').forEach((b) => b.setAttribute('aria-pressed', wish.has(b.dataset.wish)));
    store.set('avx-wish', [...wish]);
  }
  function toggleWish(id) {
    const p = byId(id);
    if (wish.has(id)) { wish.delete(id); toast(`Removed ${p.name}`); }
    else { wish.add(id); toast(`${p.name} added to wishlist`); }
    renderWish();
  }
  $('[data-wish-list]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-unwish]');
    if (b) toggleWish(b.dataset.unwish);
  });

  /* ---------- Shop ---------- */
  const shop = { cat: 'tiles', type: null, q: '' };
  const grid = $('[data-grid]');
  function renderFilters() {
    $('[data-filters]').innerHTML = shop.q ? '' : ['All', ...AVX.FILTERS[shop.cat]].map((t) =>
      `<button class="chip ${(t === 'All' ? !shop.type : shop.type === t) ? 'is-active' : ''}" data-type="${t === 'All' ? '' : t}">${t}</button>`).join('');
  }
  function list() {
    let items;
    if (shop.q) {
      const q = shop.q.toLowerCase();
      items = AVX.products.filter((p) => [p.name, p.type, p.finish, catName[p.cat]].join(' ').toLowerCase().includes(q));
    } else {
      // "lights" (Decorative Lights) groups wall + pendant lights; its chips filter by that sub-category
      const inCat = (p) => (shop.cat === 'lights' ? p.cat === 'wall' || p.cat === 'pendant' : p.cat === shop.cat);
      const lightGroup = { 'Wall Lights': 'wall', 'Pendant Lights': 'pendant' };
      const typeOk = (p) => !shop.type || (shop.cat === 'lights' ? p.cat === lightGroup[shop.type] : p.type === shop.type);
      items = AVX.products.filter((p) => inCat(p) && typeOk(p));
    }
    return items;
  }
  function renderGrid() {
    const items = list();
    $('[data-count]').textContent = `${items.length} product${items.length === 1 ? '' : 's'}`;
    $('[data-empty]').hidden = items.length > 0;
    const note = $('[data-search-note]');
    note.hidden = !shop.q;
    if (shop.q) note.innerHTML = `Showing results for “${shop.q.replace(/[<>&]/g, '')}”. <button class="link" data-reset>Clear search</button>`;
    grid.innerHTML = items.map((p, i) => `
      <article class="card" style="animation-delay:${(i % 8) * 50}ms">
        <div class="card__media" data-qv="${p.id}">
          <img src="${img(p.img, 600)}" alt="${p.name}" loading="lazy" />
          ${p.badge ? `<span class="card__badge">${p.badge}</span>` : ''}
          <button class="card__wish" data-wish="${p.id}" aria-pressed="${wish.has(p.id)}" aria-label="Add ${p.name} to wishlist">${heartSVG}</button>
          <button class="card__quick" data-qv="${p.id}">Quick View</button>
        </div>
        <div class="card__body">
          <p class="card__type">${p.type} · ${p.finish}</p>
          <h3>${p.name}</h3>
          <p class="card__meta">${p.size}</p>
        </div>
      </article>`).join('');
  }
  function setCat(c) {
    shop.cat = c; shop.type = null; shop.q = '';
    $('[data-search]').value = '';
    $$('[data-cat]').forEach((t) => { const on = t.dataset.cat === c; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on); });
    renderFilters(); renderGrid();
  }
  $$('[data-cat]').forEach((t) => t.addEventListener('click', () => setCat(t.dataset.cat)));
  $('[data-filters]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-type]');
    if (!b) return;
    shop.type = b.dataset.type || null;
    renderFilters(); renderGrid();
  });
  grid.addEventListener('click', (e) => {
    const w = e.target.closest('[data-wish]');
    if (w) { e.stopPropagation(); return toggleWish(w.dataset.wish); }
    const q = e.target.closest('[data-qv]');
    if (q) openQuickView(q.dataset.qv);
  });
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-reset]')) setCat(shop.cat);
    const j = e.target.closest('[data-jump-cat]');
    if (j && j.dataset.jumpCat && j.dataset.jumpCat !== 'undefined') setCat(j.dataset.jumpCat);
  });

  /* Search */
  function runSearch() {
    const q = $('[data-search]').value.trim();
    if (!q) return;
    shop.q = q;
    $$('[data-cat]').forEach((t) => t.classList.remove('is-active'));
    renderFilters(); renderGrid();
    $('#shop').scrollIntoView({ behavior: 'smooth' });
  }
  $('[data-search]').addEventListener('keydown', (e) => { if (e.key === 'Enter') runSearch(); });
  $('[data-search-go]').addEventListener('click', runSearch);

  setCat('tiles');

  /* ---------- Lookbook ---------- */
  $('[data-lookbook]').innerHTML = AVX.lookbook.map((l) => `
    <figure class="lb ${l.tall ? 'lb--tall' : ''}" data-style="${l.style}">
      <img src="${img(l.id, 800)}" alt="${l.title}, a bathroom by Auravix Bath Studio" loading="lazy" />
      <figcaption><b>${l.title}</b></figcaption>
    </figure>`).join('');
  $$('[data-lb]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-lb]').forEach((x) => x.classList.toggle('is-active', x === b));
    $$('.lb').forEach((f) => { f.hidden = b.dataset.lb !== 'all' && f.dataset.style !== b.dataset.lb; });
  }));

  /* ---------- Studios ---------- */
  $('[data-studios]').innerHTML = AVX.studios.map((s) => `
    <article class="studio reveal">
      <div class="studio__img"><img src="${img(s.id, 700)}" alt="Auravix Experience Studio, ${s.city}" loading="lazy" /></div>
      <div class="studio__body"><h3>${s.city}</h3><p>${s.area} · Open daily 10am–8pm</p></div>
    </article>`).join('');

  /* ---------- Reveal ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { threshold: 0.1 });
  $$('.reveal').forEach((el) => io.observe(el));

  /* ---------- Overlays ---------- */
  let lastFocus;
  function open(el) {
    lastFocus = document.activeElement;
    $$('.modal:not([hidden]), .sheet:not([hidden])').forEach((o) => { o.hidden = true; });
    el.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('[data-close]:not(.sheet__backdrop):not(.modal__backdrop)', el)?.focus(), 30);
  }
  function close(el) {
    el.hidden = true;
    document.body.style.overflow = '';
    lastFocus?.focus?.();
  }
  $$('.modal, .sheet').forEach((m) => m.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) close(m);
    if (e.target.closest('.menu-links a')) close(m);
  }));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') $$('.modal:not([hidden]), .sheet:not([hidden])').forEach(close); });
  $('[data-open-menu]').addEventListener('click', () => open($('#menu')));
  $('[data-open-wishlist]').addEventListener('click', () => open($('#wishlist')));

  /* ---------- Quick view ---------- */
  const qv = $('#quickview');
  let qvId;
  function openQuickView(id) {
    const p = byId(id);
    qvId = id;
    $('[data-qv-img]').src = img(p.img, 1000);
    $('[data-qv-img]').alt = p.name;
    $('[data-qv-type]').textContent = `${catName[p.cat]} · ${p.type}`;
    $('[data-qv-name]').textContent = p.name;
    const specs = p.cat === 'tiles'
      ? [['Finish', p.finish], ['Size', p.size], ['Use', 'Walls & floors'], ['Free sample', 'Yes, up to 4']]
      : [['Finish', p.finish], ['Rating / size', p.size], ['Bulb', 'LED, warm white 2700K'], ['Installation', 'Available with any order']];
    $('[data-qv-specs]').innerHTML = specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    $('[data-qv-note]').textContent = p.cat === 'tiles'
      ? 'Pricing is shared on enquiry, based on your quantity and finish. Free samples available.'
      : 'Damp-rated for bathrooms. Installed by certified electricians to bathroom zone guidelines.';
    setLabel($('[data-qv-wish]'), wish.has(id) ? '♥ In Your Wishlist' : '♡ Add to Wishlist');
    open(qv);
  }
  $('[data-qv-wish]').addEventListener('click', (e) => {
    toggleWish(qvId);
    setLabel(e.currentTarget, wish.has(qvId) ? '♥ In Your Wishlist' : '♡ Add to Wishlist');
  });
  $('[data-qv-enquire]').addEventListener('click', () => {
    wish.add(qvId); renderWish();
    openConsult();
  });

  /* ---------- Book Your Slot ---------- */
  const booking = $('#consult');
  // Consultation slots offered every day (local time). Edit to match the studio's real calendar.
  const SLOTS = [
    { h: 11, m: 0, label: '11:00 AM', end: '12:00 PM', part: 'Morning' },
    { h: 14, m: 0, label: '2:00 PM', end: '3:00 PM', part: 'Afternoon' },
    { h: 16, m: 0, label: '4:00 PM', end: '5:00 PM', part: 'Evening' },
  ];
  const LEAD_HOURS = 2;   // a slot must start at least this long from now
  const WEEKS_AHEAD = 4;  // how far ahead visitors can book
  const bk = { week: 0, day: null, slot: null, done: false };

  const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const mondayOf = (d) => addDays(startOfDay(d), -((d.getDay() + 6) % 7));
  const slotStart = (day, s) => new Date(day.getFullYear(), day.getMonth(), day.getDate(), s.h, s.m);
  const slotOpen = (day, s) => slotStart(day, s).getTime() - Date.now() >= LEAD_HOURS * 36e5;
  const dayOpen = (day) => day >= startOfDay(new Date()) && SLOTS.some((s) => slotOpen(day, s));
  const fmt = (d, o) => d.toLocaleDateString('en-IN', o);
  const longDate = (d) => fmt(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const sameDay = (a, b) => !!a && !!b && a.getTime() === b.getTime();
  const weekStart = () => addDays(mondayOf(new Date()), bk.week * 7);

  function renderDays() {
    const mon = weekStart();
    const sun = addDays(mon, 6);
    const today = startOfDay(new Date());
    const when = bk.week === 0 ? 'This week' : bk.week === 1 ? 'Next week' : `In ${bk.week} weeks`;
    $('[data-week-label]').textContent = `${fmt(mon, { day: 'numeric', month: 'short' })} – ${fmt(sun, { day: 'numeric', month: 'short' })} (${when})`;
    $('[data-week-prev]').disabled = bk.week === 0;
    $('[data-week-next]').disabled = bk.week >= WEEKS_AHEAD - 1;
    $('[data-days]').innerHTML = Array.from({ length: 7 }, (_, i) => {
      const d = addDays(mon, i);
      const open = dayOpen(d);
      const sel = sameDay(d, bk.day);
      const isToday = sameDay(d, today);
      return `<button type="button" class="day${sel ? ' is-selected' : ''}${isToday ? ' is-today' : ''}" role="radio" aria-checked="${sel}"
        data-day="${d.getTime()}" ${open ? '' : 'disabled'} aria-label="${longDate(d)}${isToday ? ', today' : ''}${open ? '' : ', unavailable'}">
        <span class="day__wd">${fmt(d, { weekday: 'short' })}</span><b>${d.getDate()}</b><span class="day__mo">${fmt(d, { month: 'short' })}</span>
      </button>`;
    }).join('');
  }

  function renderTimes() {
    $('[data-day-label]').textContent = bk.day ? `· ${longDate(bk.day)}` : '';
    $('[data-times]').innerHTML = SLOTS.map((s, i) => {
      const open = !!bk.day && slotOpen(bk.day, s);
      const sel = bk.slot === i;
      return `<button type="button" class="time${sel ? ' is-selected' : ''}" role="radio" aria-checked="${sel}" data-slot="${i}" ${open ? '' : 'disabled'}>
        <b>${s.label}</b><span>${!bk.day ? 'Pick a day' : open ? s.part : 'Unavailable'}</span>
      </button>`;
    }).join('');
  }

  // Field rules. Errors show after a field is left (blur) or when confirming.
  const RULES = {
    name: (v) => v.trim().length >= 2,
    phone: (v) => /^[6-9]\d{9}$/.test(v),
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    address: (v) => v.trim().length >= 8,
  };
  const bform = $('[data-booking-form]');
  const bfields = () => Object.keys(RULES).map((n) => bform.elements[n]);
  function checkField(inp, show) {
    const ok = RULES[inp.name](inp.value);
    if (show || ok) {
      inp.closest('.bfield').classList.toggle('is-invalid', !ok);
      inp.setAttribute('aria-invalid', String(!ok));
    }
    return ok;
  }
  bfields().forEach((inp, i) => {
    const err = inp.closest('.bfield').querySelector('.bfield__err');
    err.id = `bfield-err-${i}`;
    inp.setAttribute('aria-describedby', err.id);
    inp.addEventListener('input', () => {
      if (inp.name === 'phone') inp.value = inp.value.replace(/\D/g, '').slice(0, 10);
      if (inp.closest('.bfield').classList.contains('is-invalid')) checkField(inp, false);
      renderSummary();
    });
    inp.addEventListener('blur', () => { if (inp.value) checkField(inp, true); });
  });

  function renderSummary() {
    const s = SLOTS[bk.slot];
    let line = 'Choose a day and a time';
    if (bk.day && s) {
      const pieces = wish.size ? ` · ${wish.size} saved piece${wish.size > 1 ? 's' : ''}` : '';
      line = `${longDate(bk.day)} · ${s.label} · 60-min consultation${pieces}`;
    } else if (bk.day) line = `${longDate(bk.day)} · now choose a time`;
    $('[data-summary-line]').textContent = line;
    const filled = bfields().every((inp) => inp.value.trim() !== '');
    $('[data-confirm]').disabled = !(bk.day && s && filled);
  }

  function renderBooking() { renderDays(); renderTimes(); renderSummary(); }

  function openConsult() {
    if (bk.done) { bform.reset(); bfields().forEach((i) => { i.closest('.bfield').classList.remove('is-invalid'); i.removeAttribute('aria-invalid'); }); }
    bk.done = false;
    $('[data-booking-view]').hidden = false;
    $('[data-booking-done]').hidden = true;
    // Preselect the first day that still has a slot; keep the visitor's choice if it is still valid
    if (!bk.day || !dayOpen(bk.day)) {
      bk.day = null;
      bk.slot = null;
      for (let i = 0; i < WEEKS_AHEAD * 7; i++) {
        const d = addDays(startOfDay(new Date()), i);
        if (dayOpen(d)) { bk.day = d; break; }
      }
    }
    if (bk.day) bk.week = Math.round((mondayOf(bk.day) - mondayOf(new Date())) / (7 * 864e5));
    if (bk.slot !== null && !(bk.day && slotOpen(bk.day, SLOTS[bk.slot]))) bk.slot = null;
    renderBooking();
    open(booking);
    $('.booking__sheet', booking).scrollTop = 0;
  }
  document.addEventListener('click', (e) => { if (e.target.closest('[data-open-consult]')) { e.preventDefault(); openConsult(); } });

  $('[data-days]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-day]');
    if (!b || b.disabled) return;
    bk.day = new Date(Number(b.dataset.day));
    if (bk.slot !== null && !slotOpen(bk.day, SLOTS[bk.slot])) bk.slot = null;
    renderBooking();
    $(`[data-day="${b.dataset.day}"]`)?.focus();
  });
  $('[data-times]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-slot]');
    if (!b || b.disabled) return;
    bk.slot = Number(b.dataset.slot);
    renderTimes();
    renderSummary();
    $(`[data-slot="${b.dataset.slot}"]`)?.focus();
  });
  $('[data-week-prev]').addEventListener('click', () => { bk.week = Math.max(0, bk.week - 1); renderDays(); });
  $('[data-week-next]').addEventListener('click', () => { bk.week = Math.min(WEEKS_AHEAD - 1, bk.week + 1); renderDays(); });

  /* Send a booking to the Google Sheet (Apps Script web app, see GOOGLE-SHEETS-SETUP.md).
     The body goes as text/plain so the browser makes a "simple" request (no CORS preflight),
     which Apps Script web apps accept. Returns true once the sheet confirms the row was saved. */
  async function sendBooking(b) {
    if (!CONFIG.bookingsEndpoint) {
      console.warn('Bookings are not saved anywhere yet: set CONFIG.bookingsEndpoint in js/main.js (see GOOGLE-SHEETS-SETUP.md).');
      return true;
    }
    const payload = {
      ref: b.ref,
      date: longDate(b.start),
      time: `${b.slot.label} – ${b.slot.end}`,
      start: b.start.toISOString(),
      name: b.name,
      phone: `+91 ${b.phone.slice(0, 5)} ${b.phone.slice(5)}`,
      email: b.email,
      address: b.address,
      pieces: b.pieces,
      page: location.href.split('#')[0],
      website: bform.elements.website.value, // spam trap (always empty for real visitors)
    };
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    try {
      const res = await fetch(CONFIG.bookingsEndpoint, { method: 'POST', body: JSON.stringify(payload), signal: ctrl.signal });
      const out = await res.json().catch(() => ({}));
      return res.ok && out.ok === true;
    } catch {
      return false;
    } finally {
      clearTimeout(timer);
    }
  }

  let lastBooking = null;
  let sending = false;
  $('[data-confirm]').addEventListener('click', async () => {
    const s = SLOTS[bk.slot];
    if (!bk.day || !s || sending) return;
    if (!slotOpen(bk.day, s)) { toast('That slot has just passed, please pick another'); bk.slot = null; renderBooking(); return; }
    const bad = bfields().filter((inp) => !checkField(inp, true));
    if (bad.length) { bad[0].focus(); toast('Please check the highlighted details'); return; }
    const f = bform.elements;
    const start = slotStart(bk.day, s);
    lastBooking = {
      ref: 'AVX-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
      start,
      end: new Date(start.getTime() + 60 * 6e4),
      slot: s,
      name: f.name.value.trim(),
      phone: f.phone.value,
      email: f.email.value.trim(),
      address: f.address.value.trim(),
      pieces: [...wish].map(byId).filter(Boolean).map((p) => p.name),
    };
    // Save to Google Sheets before showing the confirmation; keep the form if it fails so nothing is lost
    const btn = $('[data-confirm]');
    const label = btn.querySelector(':scope > .ui-water-btn__label') || btn;
    const idle = label.innerHTML;
    sending = true;
    btn.disabled = true;
    btn.setAttribute('aria-busy', 'true');
    setLabel(btn, 'Booking your slot…');
    const saved = await sendBooking(lastBooking);
    sending = false;
    btn.removeAttribute('aria-busy');
    label.innerHTML = idle;
    renderSummary();
    if (!saved) {
      toast("Couldn't reach our booking system. Please try again, or message us on WhatsApp.");
      return;
    }
    const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const rows = [
      ['Reference', lastBooking.ref],
      ['Date', longDate(bk.day)],
      ['Time', `${s.label} – ${s.end}`],
      ['Visit address', lastBooking.address],
      ['Phone', `+91 ${lastBooking.phone.slice(0, 5)} ${lastBooking.phone.slice(5)}`],
      ['Email', lastBooking.email],
    ];
    if (lastBooking.pieces.length) rows.push(['Saved pieces', lastBooking.pieces.join(', ')]);
    $('[data-done-list]').innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
    $('[data-done-sub]').textContent = `Thank you, ${lastBooking.name.split(' ')[0]}. Your free design consultation is reserved. Keep your reference handy.`;
    bk.done = true;
    bk.day = null;
    bk.slot = null;
    $('[data-booking-view]').hidden = true;
    $('[data-booking-done]').hidden = false;
    $('.booking__sheet', booking).scrollTop = 0;
    $('[data-done-title]').focus({ preventScroll: true });
  });

  // Add to calendar: a standard .ics file that Google, Apple and Outlook calendars all open
  $('[data-add-cal]').addEventListener('click', () => {
    if (!lastBooking) return;
    const b = lastBooking;
    const utc = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const text = (t) => String(t).replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n');
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Auravix Bath Studio//Booking//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:${b.ref}@auravixbathstudio`,
      `DTSTAMP:${utc(new Date())}`,
      `DTSTART:${utc(b.start)}`,
      `DTEND:${utc(b.end)}`,
      'SUMMARY:Auravix Bath Studio – design consultation',
      `LOCATION:${text(b.address)}`,
      `DESCRIPTION:${text(`Booking ${b.ref}. Free 60-minute bathroom design consultation.`)}`,
      'END:VEVENT', 'END:VCALENDAR',
    ].join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `auravix-booking-${b.ref}.ics`;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  /* ---------- Journal (blog) cards + article reader ---------- */
  const postsEl = $('[data-posts]');
  if (postsEl && AVX.posts) {
    postsEl.innerHTML = AVX.posts.map((p) => `
      <article class="post reveal">
        <button class="post__media" data-post="${p.id}" aria-label="Read: ${p.title}">
          <img src="${img(p.img, 700)}" alt="" loading="lazy" />
          <span class="post__tag">${p.category}</span>
        </button>
        <div class="post__body">
          <p class="post__meta">${p.date} · ${p.read}</p>
          <h3><button class="post__title" data-post="${p.id}">${p.title}</button></h3>
          <p>${p.excerpt}</p>
          <button class="link" data-post="${p.id}">Read article →</button>
        </div>
      </article>`).join('');
    $$('.post.reveal', postsEl).forEach((el) => io.observe(el));
    const reader = $('#article');
    postsEl.addEventListener('click', (e) => {
      const b = e.target.closest('[data-post]');
      if (!b) return;
      const p = AVX.posts.find((x) => x.id === b.dataset.post);
      if (!p) return;
      $('[data-article-img]', reader).src = img(p.img, 1200);
      $('[data-article-meta]', reader).textContent = `${p.category} · ${p.read}`;
      $('[data-article-title]', reader).textContent = p.title;
      $('[data-article-content]', reader).innerHTML = p.body;
      open(reader);
      $('.article', reader).scrollTop = 0;
    });
  }

  /* ---------- Contact form → "Messages" tab of the Google Sheet ---------- */
  const cform = $('[data-contact-form]');
  if (cform) {
    const CRULES = {
      name: (v) => v.trim().length >= 2,
      phone: (v) => /^[6-9]\d{9}$/.test(v),
      email: (v) => v.trim() === '' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
      message: (v) => v.trim().length >= 10,
    };
    const cfields = Object.keys(CRULES).map((n) => cform.elements[n]);
    const ccheck = (inp, show) => {
      const ok = CRULES[inp.name](inp.value);
      if (show || ok) {
        inp.closest('.bfield').classList.toggle('is-invalid', !ok);
        inp.setAttribute('aria-invalid', String(!ok));
      }
      return ok;
    };
    cfields.forEach((inp) => {
      inp.addEventListener('input', () => {
        if (inp.name === 'phone') inp.value = inp.value.replace(/\D/g, '').slice(0, 10);
        if (inp.closest('.bfield').classList.contains('is-invalid')) ccheck(inp, false);
      });
      inp.addEventListener('blur', () => { if (inp.value) ccheck(inp, true); });
    });
    let csending = false;
    cform.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (csending) return;
      const bad = cfields.filter((inp) => !ccheck(inp, true));
      if (bad.length) { bad[0].focus(); toast('Please check the highlighted details'); return; }
      const f = cform.elements;
      const payload = {
        type: 'contact',
        name: f.name.value.trim(),
        phone: `+91 ${f.phone.value.slice(0, 5)} ${f.phone.value.slice(5)}`,
        email: f.email.value.trim(),
        topic: f.topic.value,
        message: f.message.value.trim(),
        page: location.href.split('#')[0],
        website: f.website.value, // spam trap
      };
      const btn = $('[data-contact-send]', cform);
      const label = btn.querySelector(':scope > .ui-water-btn__label') || btn;
      const idle = label.innerHTML;
      csending = true;
      btn.disabled = true;
      setLabel(btn, 'Sending…');
      let ok = false;
      if (!CONFIG.bookingsEndpoint) {
        console.warn('Messages are not saved anywhere yet: set CONFIG.bookingsEndpoint in js/main.js.');
        ok = true;
      } else {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 15000);
        try {
          const res = await fetch(CONFIG.bookingsEndpoint, { method: 'POST', body: JSON.stringify(payload), signal: ctrl.signal });
          const out = await res.json().catch(() => ({}));
          ok = res.ok && out.ok === true;
        } catch {
          ok = false;
        } finally {
          clearTimeout(timer);
        }
      }
      csending = false;
      btn.disabled = false;
      label.innerHTML = idle;
      if (!ok) { toast("Couldn't send your message. Please try again, or message us on WhatsApp."); return; }
      $('[data-contact-done-text]', cform).textContent = `Thank you, ${payload.name.split(' ')[0]}. A designer will get back to you within one working day.`;
      $('[data-contact-done]', cform).hidden = false;
      $('[data-contact-done-title]', cform).focus({ preventScroll: true });
    });
    $('[data-contact-again]', cform).addEventListener('click', () => {
      cform.reset();
      cfields.forEach((i) => { i.closest('.bfield').classList.remove('is-invalid'); i.removeAttribute('aria-invalid'); });
      $('[data-contact-done]', cform).hidden = true;
      cform.elements.name.focus();
    });
  }

  /* ---------- Brand logo marquee (vanilla port of LogoMarquee / InfiniteSlider) ----------
     Two identical groups side by side; the track slides left-to-right by exactly one group and wraps,
     so the loop is seamless. Hover eases the speed up (80s → 25s per loop), like durationOnHover. */
  (function logoMarquee() {
    const root = $('[data-logo-marquee]');
    const track = $('[data-logo-track]');
    const brands = AVX.brands || [];
    if (!root || !track || !brands.length) return;
    const DURATION = 30;        // seconds per loop
    const DURATION_HOVER = 12;  // seconds per loop while hovered
    const logo = (b, hidden) => `<li><img src="${b.src}" alt="${hidden ? '' : b.alt}" style="--h:${b.h || 28}px" loading="lazy" decoding="async" draggable="false" /></li>`;
    // Each group holds the logos twice so a group is always wider than the screen
    const group = (hidden) => `<ul class="logo-marquee__group"${hidden ? ' aria-hidden="true"' : ''}>${[...brands, ...brands].map((b, i) => logo(b, hidden || i >= brands.length)).join('')}</ul>`;
    track.innerHTML = group(false) + group(true);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let half = 0, x = 0, speed = 0, target = 0, last = 0, raf = 0, visible = false, hovered = false;
    const measure = () => {
      half = track.firstElementChild.getBoundingClientRect().width;
      if (!half) return;
      if (!x || x < -half || x >= 0) x = -half;
      target = half / (hovered ? DURATION_HOVER : DURATION);
      if (!speed) speed = target;
    };
    const frame = (t) => {
      // Real elapsed time (up to 1s), so the speed stays right even when frames are dropped
      const dt = last ? Math.min(1, (t - last) / 1000) : 0;
      last = t;
      speed += (target - speed) * (1 - Math.exp(-dt / 0.35)); // ease between normal and hover speed
      x += speed * dt;
      while (x >= 0) x -= half;
      track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      raf = requestAnimationFrame(frame);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
      if (reduced.matches) { root.classList.add('is-static'); track.style.transform = ''; return; }
      root.classList.remove('is-static');
      if (visible && half) raf = requestAnimationFrame(frame);
    };
    root.addEventListener('pointerenter', () => { hovered = true; target = half / DURATION_HOVER; });
    root.addEventListener('pointerleave', () => { hovered = false; target = half / DURATION; });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }).observe(root);
    new ResizeObserver(() => { measure(); run(); }).observe(track.firstElementChild);
    $$('img', track).forEach((img) => img.addEventListener('load', () => { measure(); run(); }, { once: true }));
    reduced.addEventListener('change', run);
    measure();
    run();
  })();

  /* ---------- SEO read more, newsletter, WhatsApp ---------- */
  $('[data-seo-toggle]').addEventListener('click', (e) => {
    const open = $('[data-seo]').classList.toggle('is-open');
    e.currentTarget.textContent = open ? 'Read less' : 'Read more…';
    e.currentTarget.setAttribute('aria-expanded', open);
  });
  $('[data-news]').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('input', e.currentTarget);
    if (!/^\S+@\S+\.\S+$/.test(inp.value)) return toast('Please enter a valid email');
    inp.value = '';
    toast('Welcome to the Auravix Circle ✓');
  });
  // Every WhatsApp link (floating bubble, Contact card): opens WhatsApp once CONFIG.whatsapp is set, else the booking screen
  $$('[data-wa]').forEach((a) => a.addEventListener('click', (e) => {
    if (CONFIG.whatsapp) {
      a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent('Hi Auravix! I would like to know more about your bathroom collection.')}`;
      a.target = '_blank';
      return;
    }
    e.preventDefault();
    openConsult();
  }));

  renderWish();
})();
