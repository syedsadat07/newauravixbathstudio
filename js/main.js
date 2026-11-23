/* Auravix Bath Studio: interactions */
(() => {
  'use strict';

  const CONFIG = {
    // Your WhatsApp business number (country code + digits), e.g. '919876543210'.
    whatsapp: '',
  };

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
  const img = AVX.img;
  const byId = (id) => AVX.products.find((p) => p.id === id);
  // Tiles are sold on enquiry, so only lights carry a price.
  const priceLabel = (p) => (p.price ? inr(p.price) : '');
  const hasPrice = (p) => typeof p.price === 'number';
  const catName = { tiles: 'Tile', wall: 'Wall Light', pendant: 'Pendant Light' };
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
  };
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

  /* ---------- Announcement rotator ---------- */
  const ann = $$('[data-announce] span');
  let annI = 0;
  ann[0].classList.add('is-on');
  setInterval(() => {
    ann[annI].classList.remove('is-on');
    annI = (annI + 1) % ann.length;
    ann[annI].classList.add('is-on');
  }, 4000);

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
          ? `<button class="btn btn--ghost" data-open-consult>${s.cta}</button>`
          : `<a class="btn btn--ghost" href="${s.href}" data-jump-cat="${s.cat}">${s.cta}</a>`}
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
        <div><b>${p.name}</b><small>${catName[p.cat]} · ${hasPrice(p) ? priceLabel(p) : p.size}</small></div>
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
  const shop = { cat: 'tiles', type: null, sort: 'featured', q: '' };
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
      items = AVX.products.filter((p) => p.cat === shop.cat && (!shop.type || p.type === shop.type));
    }
    const val = (p, dir) => (hasPrice(p) ? p.price : dir * Infinity);
    if (shop.sort === 'low') items = [...items].sort((a, b) => val(a, 1) - val(b, 1));
    if (shop.sort === 'high') items = [...items].sort((a, b) => val(b, -1) - val(a, -1));
    return items;
  }
  function renderGrid() {
    const items = list();
    $('[data-count]').textContent = `${items.length} product${items.length === 1 ? '' : 's'}`;
    // No price sorting for the tile catalogue (tiles have no public prices).
    $('.sort').hidden = shop.cat === 'tiles' && !shop.q;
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
          ${hasPrice(p) ? `<p class="card__price">${priceLabel(p)}</p>` : `<p class="card__meta">${p.size}</p>`}
        </div>
      </article>`).join('');
  }
  function setCat(c) {
    shop.cat = c; shop.type = null; shop.q = ''; shop.sort = 'featured';
    $('[data-search]').value = '';
    $('[data-sort]').value = 'featured';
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
  $('[data-sort]').addEventListener('change', (e) => { shop.sort = e.target.value; renderGrid(); });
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
      <figcaption><b>${l.title}</b><span>${l.where}</span></figcaption>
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
    $('[data-qv-price]').innerHTML = priceLabel(p);
    $('[data-qv-price]').hidden = !hasPrice(p);
    const specs = p.cat === 'tiles'
      ? [['Finish', p.finish], ['Size', p.size], ['Use', 'Walls & floors'], ['Free sample', 'Yes, up to 4']]
      : [['Finish', p.finish], ['Rating / size', p.size], ['Bulb', 'LED, warm white 2700K'], ['Installation', 'Available with any order']];
    $('[data-qv-specs]').innerHTML = specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    $('[data-qv-note]').textContent = p.cat === 'tiles'
      ? 'Pricing is shared on enquiry, based on your quantity and finish. Free samples available.'
      : 'Damp-rated for bathrooms. Installed by certified electricians to bathroom zone guidelines.';
    $('[data-qv-wish]').textContent = wish.has(id) ? '♥ In Your Wishlist' : '♡ Add to Wishlist';
    open(qv);
  }
  $('[data-qv-wish]').addEventListener('click', (e) => {
    toggleWish(qvId);
    e.currentTarget.textContent = wish.has(qvId) ? '♥ In Your Wishlist' : '♡ Add to Wishlist';
  });
  $('[data-qv-enquire]').addEventListener('click', () => {
    wish.add(qvId); renderWish();
    openConsult();
  });

  /* ---------- Consultation flow ---------- */
  const consult = $('#consult');
  const flow = { step: 1, need: null, style: null };
  function show(n) {
    flow.step = n;
    $$('.pane', consult).forEach((p) => { p.hidden = +p.dataset.step !== n; });
    $('[data-progress]').style.width = `${Math.min(n, 3) / 3 * 100}%`;
    $('[data-step-label]').textContent = n <= 3 ? `Step ${n} of 3` : 'Confirmed';
    $('[data-nav]').hidden = n === 4;
    $('[data-prev]').style.visibility = n === 1 ? 'hidden' : 'visible';
    $('[data-next]').textContent = n === 3 ? 'Book My Visit' : 'Continue';
  }
  function openConsult() { show(1); open(consult); }
  document.addEventListener('click', (e) => { if (e.target.closest('[data-open-consult]')) { e.preventDefault(); openConsult(); } });
  $$('.options', consult).forEach((g) => g.addEventListener('click', (e) => {
    const o = e.target.closest('.option');
    if (!o) return;
    $$('.option', g).forEach((x) => x.classList.toggle('is-active', x === o));
    flow[g.dataset.group] = o.dataset.value;
  }));

  function validate(form) {
    let ok = true;
    $$('[required]', form).forEach((inp) => {
      let valid = inp.value.trim() !== '';
      if (inp.type === 'tel') valid = /^[6-9]\d{9}$/.test(inp.value);
      inp.closest('.field')?.classList.toggle('is-invalid', !valid);
      if (!valid && ok) { inp.focus(); ok = false; }
    });
    if (!ok) toast('Please check the highlighted fields');
    return ok;
  }
  $$('input[type=tel]').forEach((i) => i.addEventListener('input', () => { i.value = i.value.replace(/\D/g, '').slice(0, 10); }));
  $$('.field input, .field select').forEach((i) => i.addEventListener('input', () => i.closest('.field')?.classList.remove('is-invalid')));

  $('[data-next]').addEventListener('click', () => {
    if (flow.step === 1 && !flow.need) return toast('Please choose an option');
    if (flow.step === 2 && !flow.style) return toast('Pick a look you love');
    if (flow.step === 3) {
      const f = $('[data-consult-form]');
      if (!validate(f)) return;
      // TODO: send { ...flow, name, phone, city, wishlist } to your CRM / email / Google Sheet.
      const first = f.name.value.trim().split(' ')[0];
      const saved = wish.size ? ` We'll bring your ${wish.size} wishlist piece${wish.size > 1 ? 's' : ''} along.` : '';
      $('[data-summary]').textContent = `Thank you, ${first}. A studio designer will call you within 2 working hours about your ${flow.need.toLowerCase()} (${flow.style.toLowerCase()} style) in ${f.city.value}.${saved}`;
      return show(4);
    }
    show(flow.step + 1);
  });
  $('[data-prev]').addEventListener('click', () => show(Math.max(1, flow.step - 1)));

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
  $('[data-wa]').addEventListener('click', (e) => {
    if (CONFIG.whatsapp) {
      e.currentTarget.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent('Hi Auravix! I would like to know more about your bathroom collection.')}`;
      e.currentTarget.target = '_blank';
      return;
    }
    e.preventDefault();
    openConsult();
  });

  renderWish();
})();
