/* Generated from js/src/lamp-rail.ts by scripts/build-water.mjs. Do not edit by hand. */
/**
 * Pendant Lamp Rail: vanilla port
 * ------------------------------------------------------------------
 * Source for js/lamp-rail.js. Run `node scripts/build-water.mjs` after editing (it builds both files).
 *
 * A lighting track with photographed pendants hanging from it. Brush along the track to light a
 * pendant (its neighbours get nudged and swing), drag a pendant along the rail (the others are
 * pushed along and swinging shades knock apart), click a lit pendant to "lift" it into a detail view
 * with a dimmer. Autoplays until the visitor interacts. On narrow screens it becomes a swipeable
 * carousel. Respects prefers-reduced-motion.
 *
 * This is the PendantLampRail React component (physics, geometry and rendering rules kept as-is),
 * with React state/effects replaced by a small class and Tailwind replaced by css/styles.css (.lamp-*).
 *
 * Markup: a <section data-lamp-rail> containing [data-rail-stage], [data-rail-dots],
 * [data-rail-caption] and [data-rail-open-slot]. Items come from window.AVX.pendants.
 */
(() => {
                         
               
                 
                         
                  
                     
                  
                  
                 
                       
   

                    
                  
                   
                 
   

                         
                    
                      
                     
                   
   

  const ASPECT = 2 / 3;
  const MAX_H = 200;
  const MIN_WIDE_H = 112;
  const CAROUSEL_H = 224;
  const FIT = 1.1;
  const SPREAD = 1.42;
  const SHADE = 0.88;
  const CORD = 0.7;
  const CORD_W = 0.02;
  const BAND_H = 0.0055;
  const SHADE_TOP = 0.32;
  const MOUTH = 0.74;
  const REACH = 0.55;
  const METRES = 0.5;
  const GRAVITY = 9.8;
  const DAMPING = 2;
  const COUPLING = 0.15;
  const MAX_SWING = 14;
  const AMBIENT = 0.12;
  const FADE = 0.1;
  const SWAY = 26;
  const NUDGE = 14;
  const RAD = Math.PI / 180;
  const DEG = 180 / Math.PI;
  const DEFAULT_LABELS         = { close: "Close", dimmer: "Dimmer", open: "Lift to dim" };

  /* Colours come from the .lamp-theme tokens in css/styles.css (--rail-muted, --rail-fg, --rail-bg, --lamp-glow). */
  const METAL_X = "linear-gradient(to right, color-mix(in oklab, var(--rail-muted) 55%, white), var(--rail-muted) 55%, color-mix(in oklab, var(--rail-muted) 60%, black))";
  const TRACK_BG = "linear-gradient(to bottom, color-mix(in oklab, var(--rail-muted) 35%, white) 0%, white 16%, color-mix(in oklab, var(--rail-muted) 70%, white) 36%, var(--rail-muted) 64%, color-mix(in oklab, var(--rail-muted) 55%, black) 100%)";
  const BRUSHED = "repeating-linear-gradient(90deg, transparent 0 2px, color-mix(in oklab, white 40%, transparent) 2px 3px, transparent 3px 7px)";
  const CORD_BG = "linear-gradient(to right, color-mix(in oklab, black 73%, white), color-mix(in oklab, black 69%, white) 10%, color-mix(in oklab, black 69%, white) 20%, color-mix(in oklab, black 72.5%, white) 30%, color-mix(in oklab, black 80%, white) 40%, color-mix(in oklab, black 85.5%, white) 50%, color-mix(in oklab, black 85%, white) 60%, color-mix(in oklab, black 81%, white) 70%, color-mix(in oklab, black 77%, white) 80%, color-mix(in oklab, black 76%, white) 90%, color-mix(in oklab, black 77%, white))";
  const POOL_BG = "radial-gradient(closest-side, color-mix(in oklab, var(--lamp-glow) 88%, transparent), color-mix(in oklab, var(--lamp-glow) 36%, transparent) 48%, transparent)";
  const BEAM_GLOW = "color-mix(in oklab, var(--lamp-glow) 72%, transparent)";

                                                      

  const ART = {
    dome: { cap: "M88,82 L112,82 L117,100 L83,100 Z", shade: "M100,96 C64,98 38,126 22,210 C58,224 142,224 178,210 C162,126 136,98 100,96 Z", mouth: [100, 212, 74, 9] },
    globe: { cap: "M90,82 L110,82 L112,104 L88,104 Z", shade: "M100,98 C138,98 166,128 166,162 C166,196 138,224 100,224 C62,224 34,196 34,162 C34,128 62,98 100,98 Z", mouth: [100, 214, 26, 5] },
    cone: { cap: "M94,80 L106,80 L108,92 L92,92 Z", shade: "M92,90 L108,90 L170,220 C130,230 70,230 30,220 Z", mouth: [100, 222, 68, 8] },
    drum: { cap: "M90,82 L110,82 L114,104 L86,104 Z", shade: "M52,104 L148,104 L148,206 C120,214 80,214 52,206 Z", mouth: [100, 208, 46, 7] },
  }         ;

  function clamp(value        , min        , max        ) {
    return Math.max(min, Math.min(max, value));
  }

  function shapeOf(item             )            {
    const key = `${item.id} ${item.name}`.toLowerCase();
    if (/globe|lantern|sphere|orb|ball/.test(key)) return "globe";
    if (/fluted|drum|cylinder|tube/.test(key)) return "drum";
    if (/cone|spot/.test(key)) return "cone";
    return "dome";
  }

                   
                                                           
                                                                    
                                                                           
                                                                          
                                                               
    

  function geometry(h        , width        , carousel         , drops          )           {
    const w = h * ASPECT;
    const track = Math.round(clamp(h * 0.05, 6, 12));
    const trackTop = 8;
    const adapter = Math.round(clamp(h * 0.075, 8, 17));
    const pivot = trackTop + Math.round(track * 0.6) + adapter;
    const cords = drops.map((drop) => Math.round(h * CORD * drop));
    const reach = cords.map((cord) => cord + h * REACH);
    const metres = reach.map((r) => (r / h) * METRES);
    const overlap = cords.map((cord, i) => i < cords.length - 1 && Math.abs(cord - (cords[i + 1] ?? 0)) < h * (MOUTH - SHADE_TOP));
    const lowest = Math.max(0, ...cords) + h * 0.8;
    const inset = carousel ? 0 : Math.max(8, Math.round(w * 0.1));
    const foot = w * SHADE;
    return {
      h, w, width, carousel, track, trackTop, adapter, pivot, cords, reach, metres, overlap, foot,
      height: Math.round(pivot + lowest + h * 0.12),
      inset, min: inset + foot / 2, max: width - inset - foot / 2,
      poolW: w * 2.4, poolH: h * 0.95, beamW: w * 3, cordW: Math.max(1.2, w * CORD_W),
    };
  }

  function restTargets(g          , count        , front               , swipe        ) {
    if (g.carousel) {
      const gap = g.w * 1.08;
      const centre = front ?? 0;
      return Array.from({ length: count }, (_, i) => g.width / 2 + (i - centre) * gap + swipe);
    }
    const edge = Math.max(16, g.w * 0.3);
    const spacing = clamp((g.width - edge * 2) / Math.max(1, count), g.foot * 1.04, g.w * SPREAD);
    const start = (g.width - spacing * count) / 2 + spacing / 2;
    return Array.from({ length: count }, (_, i) => start + i * spacing);
  }

              
                                                          
                                                                     
                                                                                       
    

  function emptySim()      {
    return { x: [], vx: [], pv: [], tx: [], swing: [], vswing: [], lit: [], tlit: [], drag: -1, dragX: 0, grab: 0, free: 0, last: 0, raf: 0 };
  }

  /* Canopies share one track: neighbours are pushed along it shade-width apart and stop at the end caps. */
  function constrain(s     , n        , gap        , min        , max        ) {
    const anchor = s.drag;
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < n - 1; i++) {
        const a = s.x[i] ?? 0;
        const b = s.x[i + 1] ?? 0;
        const overlap = gap - (b - a);
        if (overlap <= 0) continue;
        if (i === anchor) s.x[i + 1] = b + overlap;
        else if (i + 1 === anchor) s.x[i] = a - overlap;
        else { s.x[i] = a - overlap / 2; s.x[i + 1] = b + overlap / 2; }
        const va = s.vx[i] ?? 0;
        const vb = s.vx[i + 1] ?? 0;
        if (va > vb) {
          const shared = (va + vb) / 2;
          if (i !== anchor) s.vx[i] = shared;
          if (i + 1 !== anchor) s.vx[i + 1] = shared;
        }
      }
    }
    if ((s.x[n - 1] ?? 0) > max) { s.x[n - 1] = max; s.vx[n - 1] = -Math.abs(s.vx[n - 1] ?? 0) * 0.3; }
    for (let i = n - 2; i >= 0; i--) {
      const limit = (s.x[i + 1] ?? 0) - gap;
      if ((s.x[i] ?? 0) > limit) { s.x[i] = limit; s.vx[i] = Math.min(s.vx[i] ?? 0, s.vx[i + 1] ?? 0); }
    }
    if ((s.x[0] ?? 0) < min) { s.x[0] = min; s.vx[0] = Math.abs(s.vx[0] ?? 0) * 0.3; }
    for (let i = 1; i < n; i++) {
      const limit = (s.x[i - 1] ?? 0) + gap;
      if ((s.x[i] ?? 0) < limit) { s.x[i] = limit; s.vx[i] = Math.max(s.vx[i] ?? 0, s.vx[i - 1] ?? 0); }
    }
  }

  /* Shades that swing into each other knock apart: overlap is split between the two cords and the closing speed bounces back. */
  function knock(s     , n        , g          ) {
    for (let i = 0; i < n - 1; i++) {
      if (!g.overlap[i]) continue;
      const li = g.reach[i] ?? 1;
      const lj = g.reach[i + 1] ?? 1;
      const ai = (s.swing[i] ?? 0) * RAD;
      const aj = (s.swing[i + 1] ?? 0) * RAD;
      const xi = (s.x[i] ?? 0) - li * Math.sin(ai);
      const xj = (s.x[i + 1] ?? 0) - lj * Math.sin(aj);
      const pen = g.foot - (xj - xi);
      if (pen <= 0) continue;
      s.swing[i] = clamp((s.swing[i] ?? 0) + (pen / 2 / li) * DEG, -MAX_SWING, MAX_SWING);
      s.swing[i + 1] = clamp((s.swing[i + 1] ?? 0) - (pen / 2 / lj) * DEG, -MAX_SWING, MAX_SWING);
      const ui = (s.vx[i] ?? 0) - li * Math.cos(ai) * (s.vswing[i] ?? 0) * RAD;
      const uj = (s.vx[i + 1] ?? 0) - lj * Math.cos(aj) * (s.vswing[i + 1] ?? 0) * RAD;
      if (ui > uj) {
        const d = (1.35 * (ui - uj)) / 2;
        s.vswing[i] = (s.vswing[i] ?? 0) + (d / (li * Math.cos(ai))) * DEG;
        s.vswing[i + 1] = (s.vswing[i + 1] ?? 0) - (d / (lj * Math.cos(aj))) * DEG;
      }
    }
  }

  /* ---------------- DOM helpers ---------------- */

  function make                                       (tag   , className         , style                         ) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (style) for (const [k, v] of Object.entries(style)) el.style.setProperty(k, v);
    return el;
  }

  function setStyles(el             , style                                    ) {
    for (const [k, v] of Object.entries(style)) {
      if (v === undefined) el.style.removeProperty(k);
      else el.style.setProperty(k, v);
    }
  }

  const hideImg = (event       ) => { (event.currentTarget                    ).style.display = "none"; };

  function img(src        , className        , style                         , onError                     = hideImg) {
    const el = make("img", className, style);
    el.alt = "";
    el.draggable = false;
    el.decoding = "async";
    el.addEventListener("error", onError);
    el.src = src;
    return el;
  }

  let artSeq = 0;
  function lampArt(shape           ) {
    const id = `lamp-art-${++artSeq}`;
    const art = ART[shape];
    const [cx, cy, rx, ry] = art.mouth;
    const wrap = document.createElement("span");
    wrap.innerHTML =
      `<svg data-fallback="${shape}" aria-hidden="true" viewBox="0 0 200 300" preserveAspectRatio="xMidYMin meet" class="lamp-fill" style="overflow:visible">` +
      `<defs><linearGradient id="${id}-v" x1="0" x2="1" y1="0" y2="0">` +
      `<stop offset="0" stop-color="white" stop-opacity="0.3"/><stop offset="0.35" stop-color="white" stop-opacity="0.06"/>` +
      `<stop offset="0.75" stop-color="black" stop-opacity="0.12"/><stop offset="1" stop-color="black" stop-opacity="0.3"/></linearGradient></defs>` +
      `<rect x="${100 - 100 * CORD_W}" y="0" width="${200 * CORD_W}" height="90" style="fill:color-mix(in oklab, black 80%, white)"/>` +
      `<path d="${art.cap}" style="fill:color-mix(in oklab, var(--rail-muted) 70%, var(--rail-fg))"/>` +
      `<path d="${art.shade}" style="fill:color-mix(in oklab, var(--rail-fg) 64%, var(--rail-bg))"/>` +
      `<path d="${art.shade}" fill="url(#${id}-v)"/>` +
      `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" style="fill:var(--lamp-glow);opacity:calc(0.25 + var(--lit, 0) * 0.75)"/></svg>`;
    return wrap.firstElementChild                 ;
  }

  /** The lamp photo stack: drop shadow, bloom, switched-off photo, switched-on photo (cross-faded by --lit). */
  function lampPhoto(item             , failed         , onFail            , shadow         )            {
    if (failed) return [lampArt(shapeOf(item))];
    const out            = [];
    if (shadow) {
      // The original masks a black box with the photo (CSS mask), which needs CORS headers the image CDN
      // does not send. A copy of the photo turned black by brightness(0) gives the same silhouette without CORS.
      out.push(img(item.image, "lamp-fill lamp-photo lamp-shadow"));
    }
    if (item.imageOn) {
      out.push(img(item.imageOn, "lamp-fill lamp-photo", {
        opacity: "calc(var(--lit, 0) * var(--bloom-k))",
        filter: "blur(var(--bloom-r, 10px)) saturate(1.35) brightness(1.1)",
      }));
    }
    out.push(img(item.image, "lamp-fill lamp-photo", undefined, onFail));
    if (item.imageOn) out.push(img(item.imageOn, "lamp-fill lamp-photo", { opacity: "var(--lit, 0)" }));
    return out;
  }

  /* The cord above the photo is the photo's own cord: the topmost band of the photo, mirrored and stretched over the gap. */
  function cordPhoto(item             , height        , shift        , stretch        )            {
    const style = { height, "transform-origin": "50% 0", transform: `translateY(${shift}) scaleY(${(-stretch).toFixed(2)})` };
    const out            = [img(item.image, "lamp-cordimg", style)];
    if (item.imageOn) out.push(img(item.imageOn, "lamp-cordimg", { ...style, opacity: "var(--lit, 0)" }));
    return out;
  }

  /* ---------------- Rail ---------------- */

                  
                            
                             
                              
                          
                          
                           
                          
                          
    

  let railSeq = 0;

  class LampRail {
    root             ;
    stage             ;
    items               ;
    count        ;
    opts             ;
    uid = `lamp-rail-${++railSeq}`;
    lights                ;
    track                ;
    trackShadow                ;
    caps                   = [];
    els            = [];
    dotsEl                    ;
    dots                      = [];
    captionEl             ;
    openSlot                    ;
    openBtn                           = null;

    sim = emptySim();
    painted             = [];
    size = { width: 0, h: 150, carousel: false };
    drops          ;
    geo          ;

    active                = null;
    carouselIndex = 0;
    focusIndex = 0;
    openIndex                = null;
    reduced = false;
    playing         ;
    lifted                = null;
    dims           = [];
    failed            = [];
    pendingOpen = -1;
    pointer = { id: -1, index: -1, x: 0, y: 0, moved: false, kind: "", swipe: 0, lastX: 0, lastT: 0, v: 0 };
    hover = { x: 0, t: 0, v: 0 };
    timer = 0;
    swayed = false;
    onScreen = false;
    detail                    = null;
    opener                     = null;

    constructor(root             , items               , opts             ) {
      this.root = root;
      this.items = items;
      this.count = items.length;
      this.opts = opts;
      this.playing = opts.autoplay;
      this.stage = root.querySelector             ("[data-rail-stage]") ;
      this.dotsEl = root.querySelector             ("[data-rail-dots]");
      this.captionEl = root.querySelector             ("[data-rail-caption]") ;
      this.captionEl.id = `${this.uid}-caption`;
      this.openSlot = root.querySelector             ("[data-rail-open-slot]");
      this.drops = items.map((item) => clamp(item.drop ?? 0.75, 0.3, 1.2));
      this.geo = geometry(this.size.h, 0, false, this.drops);
      root.setAttribute("aria-roledescription", "lighting track");

      this.lights = make("div", "lamp-lights");
      this.lights.setAttribute("aria-hidden", "true");
      this.track = make("div", "lamp-track");
      this.track.setAttribute("aria-hidden", "true");
      this.trackShadow = make("div", "lamp-track__shadow");
      this.track.append(
        this.trackShadow,
        make("div", "lamp-track__bar", { background: TRACK_BG }),
        make("div", "lamp-track__brush", { background: BRUSHED }),
        make("div", "lamp-track__groove"),
      );
      for (const side of [0, 1]) {
        const cap = make("div", "lamp-track__cap", { background: METAL_X, [side ? "right" : "left"]: "-2px" });
        cap.append(make("span", "lamp-track__bolt"));
        this.caps.push(cap);
        this.track.append(cap);
      }
      this.stage.append(this.lights, this.track);
      items.forEach((item, i) => this.buildLamp(item, i));
      this.buildDots();

      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      this.reduced = media.matches;
      media.addEventListener("change", () => { this.reduced = media.matches; this.refresh(); });

      new ResizeObserver((entries) => { const box = entries[0]; if (box) this.measure(box.contentRect.width); }).observe(this.stage);
      // Autoplay only while the rail is on screen
      new IntersectionObserver((entries) => {
        const e = entries[0];
        if (!e) return;
        this.onScreen = e.isIntersecting;
        this.schedule();
      }, { threshold: 0.15 }).observe(root);

      this.stage.addEventListener("pointermove", this.onPointerMove);
      this.stage.addEventListener("pointerdown", this.onPointerDown);
      this.stage.addEventListener("pointerup", (e) => this.finishPointer(e, false));
      this.stage.addEventListener("pointercancel", (e) => this.finishPointer(e, true));
      this.stage.addEventListener("keydown", this.onKeyDown);
      root.addEventListener("pointerleave", (event) => {
        if (event.pointerType === "mouse" && this.pointer.id < 0 && !this.size.carousel && this.openIndex === null && !document.activeElement?.matches("[data-lamp]:focus-visible")) this.choose(null);
      });

      this.measure(this.stage.clientWidth);
      this.refresh();
    }

    get front() {
      return this.size.carousel ? (this.active ?? this.carouselIndex) : null;
    }

    get litIndex() {
      return this.active ?? this.front;
    }

    buildLamp(item             , i        ) {
      const glow = item.glow ? { "--lamp-glow": item.glow } : undefined;
      const beam = make("span", "lamp-beam", glow);
      beam.dataset.beam = String(i);
      const pool = make("span", "lamp-pool", { background: POOL_BG, ...(glow ?? {}) });
      pool.dataset.pool = String(i);
      this.lights.append(beam, pool);

      const slot = make("button", "lamp-slot", glow);
      slot.type = "button";
      slot.dataset.lamp = String(i);
      slot.setAttribute("aria-label", item.name);
      slot.setAttribute("aria-describedby", `${this.uid}-caption`);

      const adapter = make("span", "lamp-adapter", { background: METAL_X });
      adapter.setAttribute("aria-hidden", "true");
      adapter.append(make("span", "lamp-adapter__shine"));

      const pendulum = make("span", "lamp-pendulum");
      const stub = make("span", "lamp-stub", { background: METAL_X });
      stub.setAttribute("aria-hidden", "true");
      const cord = make("span", "lamp-cord");
      cord.setAttribute("aria-hidden", "true");
      const photo = make("span", "lamp-photo-box");
      pendulum.append(stub, cord, photo);
      slot.append(adapter, pendulum);
      this.stage.append(slot);

      this.els[i] = { slot, adapter, pendulum, stub, cord, photo, beam, pool };
      this.renderPhoto(i);

      slot.addEventListener("focus", () => {
        this.focusIndex = i;
        if (this.pointer.id < 0) { this.stop(); this.choose(i); }
        this.updateUI();
      });
      slot.addEventListener("click", (event) => {
        const pending = this.pendingOpen;
        this.pendingOpen = -1;
        if (event.detail === 0 || pending === i) this.open(i);
      });
    }

    renderPhoto(i        ) {
      const item = this.items[i];
      const { photo } = this.els[i];
      const ring = make("span", "lamp-ring", {
        left: "2%", right: "2%", top: `${(SHADE_TOP - 0.05) * 100}%`, bottom: `${(1 - MOUTH - 0.07) * 100}%`,
      });
      ring.setAttribute("aria-hidden", "true");
      photo.replaceChildren(...lampPhoto(item, !!this.failed[i], () => this.markFailed(i), true), ring);
    }

    renderCord(i        ) {
      const g = this.geo;
      const cordLen = g.cords[i] ?? 0;
      const { cord } = this.els[i];
      cord.style.height = `${cordLen}px`;
      if (this.failed[i]) {
        cord.replaceChildren(make("span", "lamp-cord__fallback", { background: CORD_BG, transform: `scaleX(${CORD_W})` }));
      } else {
        cord.replaceChildren(...cordPhoto(this.items[i], `${g.h}px`, `${cordLen}px`, cordLen / (BAND_H * g.h)));
      }
    }

    buildDots() {
      if (!this.dotsEl) return;
      this.dotsEl.setAttribute("aria-hidden", "true");
      this.items.forEach((item, i) => {
        const dot = make("button", "lamp-dot");
        dot.type = "button";
        dot.tabIndex = -1;
        dot.dataset.dot = String(i);
        dot.addEventListener("click", () => { this.stop(); this.choose(i); });
        this.dots.push(dot);
        this.dotsEl .append(dot);
      });
    }

    markFailed(i        ) {
      if (this.failed[i]) return;
      this.failed[i] = true;
      this.renderPhoto(i);
      this.renderCord(i);
    }

    /* ---------- Size / layout ---------- */

    measure(width        ) {
      const count = this.count;
      const fit = (width - 32) / (Math.max(1, count) * ASPECT * FIT);
      const carousel = count > 1 && fit < MIN_WIDE_H;
      const h = Math.round((carousel ? Math.min(CAROUSEL_H, Math.max(170, width * 0.56)) : Math.min(MAX_H, Math.max(60, fit))) * 10) / 10;
      const old = this.size;
      if (Math.abs(old.width - width) < 0.5 && old.carousel === carousel && Math.abs(old.h - h) < 0.5) return;
      const first = !old.width && width > 0;
      this.size = { width, h, carousel };
      this.geo = geometry(h, width, carousel, this.drops);
      this.painted = [];
      this.relayout();
      this.refresh();
      if (first) this.initialSway();
    }

    relayout() {
      const g = this.geo;
      const ready = this.size.width > 0;
      this.root.dataset.mode = this.size.carousel ? "carousel" : "rail";
      this.stage.style.height = `${g.height}px`;
      this.lights.style.visibility = ready ? "" : "hidden";
      const trackLeft = g.carousel ? -4 : g.inset;
      setStyles(this.track, { left: `${trackLeft}px`, right: `${trackLeft}px`, top: `${g.trackTop}px`, height: `${g.track}px`, visibility: ready ? undefined : "hidden" });
      this.trackShadow.style.top = `${g.track + 1}px`;
      for (const cap of this.caps) {
        setStyles(cap, { display: g.carousel ? "none" : "", width: `${Math.max(10, g.track * 1.3)}px`, height: `${g.track * 1.9}px` });
      }
      const adapterW = Math.round(clamp(g.w * 0.2, 12, 28));
      this.items.forEach((item, i) => {
        const e = this.els[i];
        const cord = g.cords[i] ?? 0;
        const apex = cord + g.h * 0.3;
        const mask = `linear-gradient(to bottom, transparent ${(cord + g.h * (MOUTH - 0.04)).toFixed(1)}px, black ${(cord + g.h * (MOUTH + 0.14)).toFixed(1)}px, black ${(cord + g.h * 0.98).toFixed(1)}px, transparent)`;
        setStyles(e.beam, {
          top: `${g.pivot}px`,
          width: `${g.beamW}px`,
          height: `${cord + g.h * 1.5}px`,
          background: `conic-gradient(from 140deg at 50% ${apex.toFixed(1)}px, transparent 0deg, ${BEAM_GLOW} 24deg, ${BEAM_GLOW} 56deg, transparent 80deg)`,
          "-webkit-mask-image": mask,
          "mask-image": mask,
        });
        setStyles(e.pool, { width: `${g.poolW}px`, height: `${g.poolH}px` });
        setStyles(e.slot, { top: `${g.pivot - g.adapter}px`, width: `${g.w}px`, height: `${g.adapter + cord + g.h * 0.82}px` });
        setStyles(e.adapter, { width: `${adapterW}px`, height: `${g.adapter}px` });
        e.pendulum.style.top = `${g.adapter}px`;
        setStyles(e.stub, { width: `${Math.max(3, g.cordW * 2.4)}px`, height: `${Math.max(3, g.adapter * 0.45)}px` });
        setStyles(e.photo, { top: `${cord}px`, height: `${g.h}px`, "--bloom-r": `${(g.w * 0.08).toFixed(1)}px` });
        this.renderCord(i);
      });
      if (this.dotsEl) this.dotsEl.hidden = !(this.size.carousel && this.count > 1);
    }

    /* ---------- State → UI (what React re-rendered) ---------- */

    updateUI() {
      const lit = this.litIndex;
      const ready = this.size.width > 0;
      this.root.dataset.active = this.active === null ? "" : String(this.active);
      this.items.forEach((item, i) => {
        const e = this.els[i];
        const on = lit === i;
        e.slot.dataset.lit = on ? "true" : "false";
        e.slot.setAttribute("aria-pressed", String(on));
        e.slot.tabIndex = i === (this.active ?? this.focusIndex) ? 0 : -1;
        e.slot.style.zIndex = on ? "20" : "10";
        e.slot.style.visibility = this.lifted === i || !ready ? "hidden" : "";
        const hidden = this.lifted === i ? "hidden" : "";
        e.beam.style.visibility = hidden;
        e.pool.style.visibility = hidden;
      });
      const carouselIndex = this.size.carousel ? this.front : null;
      this.dots.forEach((dot, i) => {
        const on = carouselIndex === i;
        dot.setAttribute("aria-current", String(on));
        dot.classList.toggle("is-on", on);
      });
      const current = lit === null ? null : (this.items[lit] ?? null);
      const title = make("p", "lamp-caption__title");
      title.textContent = current ? current.name : this.opts.caption;
      if (current?.tag) {
        const tag = make("span", "lamp-tag");
        tag.textContent = current.tag;
        title.append(tag);
      }
      const nodes            = [title];
      if (current?.description) {
        const desc = make("p", "lamp-caption__desc");
        desc.textContent = current.description;
        nodes.push(desc);
      }
      this.captionEl.replaceChildren(...nodes);
      if (this.openSlot) {
        if (current && lit !== null) {
          if (!this.openBtn) {
            this.openBtn = make("button", "lamp-open");
            this.openBtn.type = "button";
            this.openBtn.dataset.open = "";
            this.openBtn.addEventListener("click", () => { const l = this.litIndex; if (l !== null) this.open(l); });
          }
          this.openBtn.setAttribute("aria-label", `${this.opts.labels.open}: ${current.name}`);
          const dot = make("span", "lamp-open__dot");
          dot.setAttribute("aria-hidden", "true");
          this.openBtn.replaceChildren(dot, document.createTextNode(this.opts.labels.open));
          if (!this.openBtn.isConnected) this.openSlot.append(this.openBtn);
        } else if (this.openBtn?.isConnected) {
          if (document.activeElement === this.openBtn) this.els[this.focusIndex]?.slot.focus({ preventScroll: true });
          this.openBtn.remove();
        }
      }
    }

    /** Re-run everything that depends on state: UI, rest positions, light targets, autoplay timer. */
    refresh() {
      this.updateUI();
      this.retarget();
      this.applyLit();
      this.schedule();
    }

    retarget() {
      if (!this.size.width) return;
      const s = this.sim;
      const count = this.count;
      const xs = restTargets(this.geo, count, this.front, this.size.carousel ? this.pointer.swipe : 0);
      const fresh = s.x.length !== count;
      for (let i = 0; i < count; i++) {
        s.tx[i] = xs[i] ?? 0;
        if (fresh || this.reduced) { s.x[i] = s.tx[i] ?? 0; s.vx[i] = 0; s.swing[i] = s.swing[i] ?? 0; s.vswing[i] = s.vswing[i] ?? 0; }
      }
      for (const list of [s.x, s.vx, s.pv, s.tx, s.swing, s.vswing]) list.length = count;
      for (let i = 0; i < count; i++) this.paint(i);
      this.kick();
    }

    applyLit() {
      const s = this.sim;
      const lit = this.litIndex;
      for (let i = 0; i < this.count; i++) {
        s.tlit[i] = (i === lit ? 1 : AMBIENT) * (this.dims[i] ?? 1);
        if (this.reduced || s.lit[i] === undefined) s.lit[i] = s.tlit[i] ?? AMBIENT;
      }
      s.lit.length = this.count;
      s.tlit.length = this.count;
      for (let i = 0; i < this.count; i++) this.paint(i);
      this.kick();
    }

    /* ---------- Physics ---------- */

    paint(i        ) {
      const s = this.sim;
      const g = this.geo;
      const e = this.els[i];
      if (!e) return;
      const x = s.x[i] ?? 0;
      const swing = s.swing[i] ?? 0;
      const lit = (s.lit[i] ?? AMBIENT).toFixed(3);
      const a = swing * RAD;
      const reach = (g.cords[i] ?? 0) + g.h * (MOUTH + 0.04);
      const spill = 0.1 * Math.max(s.lit[i - 1] ?? 0, s.lit[i + 1] ?? 0);
      const memo = this.painted[i] ?? (this.painted[i] = []);
      const put = (k        , el             , prop        , value        ) => {
        if (memo[k] === value) return;
        memo[k] = value;
        el.style.setProperty(prop, value);
      };
      put(0, e.slot, "transform", `translate3d(${(x - g.w / 2).toFixed(2)}px,0,0)`);
      put(1, e.slot, "--lit", lit);
      put(2, e.pendulum, "transform", `rotate(${swing.toFixed(3)}deg)`);
      put(3, e.beam, "transform", `translate3d(${(x - g.beamW / 2).toFixed(2)}px,0,0) rotate(${swing.toFixed(3)}deg)`);
      put(4, e.beam, "--lit", lit);
      put(5, e.pool, "transform", `translate3d(${(x - Math.sin(a) * reach - g.poolW / 2).toFixed(1)}px,${(g.pivot + Math.cos(a) * reach - g.poolH / 2).toFixed(1)}px,0) rotate(${(swing * 0.5).toFixed(2)}deg)`);
      put(6, e.pool, "--lit", lit);
      put(7, e.pool, "--pool", Math.min(1, (s.lit[i] ?? 0) + spill).toFixed(3));
    }

    step = (now        ) => {
      const s = this.sim;
      const n = this.count;
      const g = this.geo;
      const dt = s.last ? Math.min(0.05, (now - s.last) / 1000) : 1 / 60;
      s.last = now;
      const fade = 1 - Math.exp(-dt / FADE);
      for (let i = 0; i < n; i++) s.lit[i] = (s.lit[i] ?? 0) + ((s.tlit[i] ?? 0) - (s.lit[i] ?? 0)) * fade;
      const sub = Math.max(3, Math.ceil(dt / 0.011));
      const h = dt / sub;
      const couple = (COUPLING * METRES * DEG) / Math.max(1, g.h);
      const restoring = now > s.free;
      for (let k = 0; k < sub; k++) {
        for (let i = 0; i < n; i++) {
          const v = s.vx[i] ?? 0;
          s.pv[i] = v;
          if (i === s.drag) s.vx[i] = v + (-900 * ((s.x[i] ?? 0) - s.dragX) - 60 * v) * h;
          else if (restoring) s.vx[i] = v + (-130 * ((s.x[i] ?? 0) - (s.tx[i] ?? 0)) - 2 * Math.sqrt(130) * 0.86 * v) * h;
          else s.vx[i] = v * Math.exp(-6 * h);
          s.x[i] = (s.x[i] ?? 0) + (s.vx[i] ?? 0) * h;
        }
        if (!g.carousel && n > 0) constrain(s, n, g.foot, g.min, g.max);
        for (let i = 0; i < n; i++) {
          const accel = clamp(((s.vx[i] ?? 0) - (s.pv[i] ?? 0)) / h, -12000, 12000);
          const metres = g.metres[i] ?? 0.6;
          const sa = -(GRAVITY / metres) * (s.swing[i] ?? 0) - DAMPING * (s.vswing[i] ?? 0) + (accel * couple) / metres;
          s.vswing[i] = (s.vswing[i] ?? 0) + sa * h;
          const next = (s.swing[i] ?? 0) + (s.vswing[i] ?? 0) * h;
          if (Math.abs(next) > MAX_SWING) { s.swing[i] = Math.sign(next) * MAX_SWING; s.vswing[i] = -(s.vswing[i] ?? 0) * 0.2; }
          else s.swing[i] = next;
        }
        knock(s, n, g);
      }
      let busy = s.drag >= 0 || now < s.free;
      for (let i = 0; i < n; i++) {
        this.paint(i);
        if (busy) continue;
        if (Math.abs(s.vx[i] ?? 0) > 0.5 || Math.abs((s.x[i] ?? 0) - (s.tx[i] ?? 0)) > 0.25 || Math.abs(s.swing[i] ?? 0) > 0.02 || Math.abs(s.vswing[i] ?? 0) > 0.05 || Math.abs((s.lit[i] ?? 0) - (s.tlit[i] ?? 0)) > 0.002) busy = true;
      }
      if (busy) { s.raf = requestAnimationFrame(this.step); return; }
      s.raf = 0;
      s.last = 0;
      for (let i = 0; i < n; i++) { s.x[i] = s.tx[i] ?? 0; s.vx[i] = 0; s.swing[i] = 0; s.vswing[i] = 0; s.lit[i] = s.tlit[i] ?? 0; this.paint(i); }
    };

    kick() {
      const s = this.sim;
      if (this.reduced) {
        for (let i = 0; i < this.count; i++) { s.x[i] = s.tx[i] ?? 0; s.vx[i] = 0; s.swing[i] = 0; s.vswing[i] = 0; s.lit[i] = s.tlit[i] ?? AMBIENT; this.paint(i); }
        return;
      }
      if (!s.raf) { s.last = 0; s.raf = requestAnimationFrame(this.step); }
    }

    impulse(i        , amount        ) {
      const s = this.sim;
      if (this.reduced || i < 0 || i >= this.count) return;
      s.vswing[i] = (s.vswing[i] ?? 0) + amount;
      this.kick();
    }

    initialSway() {
      if (this.swayed || this.reduced || this.count === 0) return;
      this.items.forEach((_, i) => window.setTimeout(() => { this.swayed = true; this.impulse(i, -SWAY); }, 90 + i * 70));
    }

    /* ---------- Behaviour ---------- */

    choose(index               , brush = 0) {
      if (this.active === index) return;
      this.active = index;
      if (index !== null) {
        this.impulse(index - 1, NUDGE);
        this.impulse(index + 1, -NUDGE);
        if (brush) this.impulse(index, brush);
        this.carouselIndex = index;
      }
      this.refresh();
    }

    stop() {
      this.playing = false;
      window.clearTimeout(this.timer);
      this.timer = 0;
    }

    schedule() {
      window.clearTimeout(this.timer);
      this.timer = 0;
      if (!this.playing || this.reduced || this.openIndex !== null || this.count === 0 || !this.size.width || !this.onScreen) return;
      this.timer = window.setTimeout(this.advance, this.active === null ? 1100 : this.opts.interval);
    }

    advance = () => {
      this.timer = 0;
      const now = this.active;
      const first = this.geo.carousel ? Math.min(this.count - 1, this.carouselIndex + 1) : 0;
      this.choose(now === null ? first : (now + 1) % this.count);
      if (!this.timer) this.schedule();
    };

    open(index        ) {
      const from = document.activeElement;
      this.opener = from instanceof HTMLElement && from !== document.body ? from : null;
      this.stop();
      this.choose(index);
      this.openIndex = index;
      this.schedule();
      this.detail = new LampDetail(this, index);
    }

    closeDetail() {
      const index = this.openIndex;
      if (index === null) return;
      this.detail?.teardown();
      this.detail = null;
      this.openIndex = null;
      this.impulse(index, (index % 2 ? 1 : -1) * 30);
      this.refresh();
      const target = this.opener?.isConnected ? this.opener : this.els[index]?.slot;
      this.opener = null;
      target?.focus({ preventScroll: true });
    }

    setLifted(lift         ) {
      this.lifted = lift ? this.openIndex : null;
      this.updateUI();
    }

    setDim(value        ) {
      const index = this.openIndex;
      if (index === null) return;
      this.dims = Array.from({ length: this.count }, (_, i) => this.dims[i] ?? 1);
      this.dims[index] = clamp(value, 0, 1);
      this.applyLit();
    }

    sourceRect() {
      const index = this.openIndex;
      return index === null ? null : (this.els[index]?.photo.getBoundingClientRect() ?? null);
    }

    nearest(clientX        , clientY        ) {
      const box = this.stage.getBoundingClientRect();
      const x = clientX - box.left;
      const y = clientY - box.top;
      const g = this.geo;
      if (y < 0 || y > g.height + 24) return null;
      const s = this.sim;
      let best = null                 ;
      let distance = Infinity;
      let held = Infinity;
      for (let i = 0; i < this.count; i++) {
        const tip = (s.x[i] ?? 0) - Math.sin((s.swing[i] ?? 0) * RAD) * (g.reach[i] ?? 0);
        const d = Math.abs(x - tip);
        if (i === this.active) held = d;
        if (d < g.w * 0.7 && d < distance) { best = i; distance = d; }
      }
      if (best !== null && best !== this.active && held < g.w * 0.7 && distance + 8 > held) return this.active;
      return best;
    }

    onPointerMove = (event              ) => {
      const p = this.pointer;
      const s = this.sim;
      const stage = this.stage;
      const now = performance.now();
      if (p.id === event.pointerId) {
        const dx = event.clientX - p.x;
        if (!p.moved && Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(event.clientY - p.y)) {
          p.moved = true;
          this.stop();
          try {
            if (stage.isConnected) stage.setPointerCapture(event.pointerId);
          } catch {
            /* pointer already gone (e.g. released mid-move): keep dragging without capture */
          }
          if (!this.geo.carousel && p.index >= 0) {
            s.drag = p.index;
            s.grab = event.clientX - stage.getBoundingClientRect().left - (s.x[p.index] ?? 0);
          }
        }
        if (p.moved) {
          const v = (event.clientX - p.lastX) / Math.max(1, now - p.lastT);
          p.v = p.v * 0.6 + v * 0.4;
          p.lastX = event.clientX;
          p.lastT = now;
          if (s.drag >= 0) {
            s.dragX = event.clientX - stage.getBoundingClientRect().left - s.grab;
            s.free = now + 900;
            this.kick();
          } else if (this.geo.carousel) {
            p.swipe = dx;
            const xs = restTargets(this.geo, this.count, this.active ?? this.carouselIndex, dx);
            for (let i = 0; i < this.count; i++) s.tx[i] = xs[i] ?? 0;
            this.kick();
          }
        }
        return;
      }
      const last = this.hover;
      const v = last.t ? (event.clientX - last.x) / Math.max(1, now - last.t) : 0;
      this.hover = { x: event.clientX, t: now, v: last.v * 0.5 + v * 0.5 };
      if (event.pointerType !== "mouse" || this.geo.carousel || this.openIndex !== null) return;
      const hit = this.nearest(event.clientX, event.clientY);
      if (hit !== null && hit !== this.active) {
        this.stop();
        this.choose(hit, clamp(-this.hover.v * 16, -22, 22));
      }
    };

    onPointerDown = (event              ) => {
      if (event.button !== 0) return;
      const hit = this.nearest(event.clientX, event.clientY);
      const now = performance.now();
      this.pendingOpen = -1;
      this.pointer = { id: event.pointerId, index: hit ?? -1, x: event.clientX, y: event.clientY, moved: false, kind: event.pointerType, swipe: 0, lastX: event.clientX, lastT: now, v: 0 };
    };

    finishPointer(event              , cancelled         ) {
      const p = this.pointer;
      if (p.id !== event.pointerId) return;
      const s = this.sim;
      const stage = this.stage;
      if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
      this.pointer = { ...p, id: -1 };
      const now = performance.now();
      if (s.drag >= 0) {
        s.vx[s.drag] = now - p.lastT > 90 ? 0 : clamp(p.v * 1000, -2500, 2500);
        s.drag = -1;
        s.free = now + 350;
        this.kick();
        return;
      }
      if (p.moved && this.geo.carousel) {
        const dx = event.clientX - p.x;
        const from = this.active ?? this.carouselIndex;
        const shift = Math.abs(dx) > 40 || Math.abs(p.v) > 0.45 ? (dx < 0 ? 1 : -1) : 0;
        this.pointer.swipe = 0;
        const next = clamp(from + shift, 0, this.count - 1);
        if (next === from) {
          const xs = restTargets(this.geo, this.count, from, 0);
          for (let i = 0; i < this.count; i++) s.tx[i] = xs[i] ?? 0;
          this.kick();
        }
        this.choose(next);
        return;
      }
      if (cancelled || p.moved || p.index < 0) return;
      this.stop();
      if (p.kind !== "mouse" && this.active !== p.index) this.choose(p.index);
      else this.pendingOpen = p.index;
    }

    onKeyDown = (event               ) => {
      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      this.stop();
      const from = this.active ?? this.focusIndex;
      const next = event.key === "Home" ? 0 : event.key === "End" ? this.count - 1 : clamp(from + (event.key === "ArrowRight" ? 1 : -1), 0, this.count - 1);
      this.focusIndex = next;
      this.choose(next);
      this.updateUI();
      this.els[next]?.slot.focus({ preventScroll: true });
    };
  }

  /* ---------------- Detail view: the lamp is lifted off the rail, with a dimmer ---------------- */

  class LampDetail {
    rail          ;
    index        ;
    item             ;
    dialog                ;
    backdrop                ;
    closeBtn                   ;
    scene                ;
    figure                ;
    sway                ;
    info                ;
    range                  ;
    valueEl                 ;
    closing = false;
    flight                   = null;
    swayAnim                   = null;
    raf = 0;
    overflow = "";

    constructor(rail          , index        ) {
      this.rail = rail;
      this.index = index;
      this.item = rail.items[index];
      const item = this.item;
      const labels = rail.opts.labels;
      const titleId = `${rail.uid}-detail-title`;
      const rangeId = `${rail.uid}-dimmer`;
      const failed = !!rail.failed[index];

      this.dialog = make("div", "lamp-detail lamp-theme");
      this.dialog.setAttribute("role", "dialog");
      this.dialog.setAttribute("aria-modal", "true");
      this.dialog.setAttribute("aria-labelledby", titleId);
      this.dialog.addEventListener("keydown", this.onKeyDown);

      this.backdrop = make("div", "lamp-detail__backdrop");
      this.backdrop.setAttribute("aria-hidden", "true");
      this.backdrop.addEventListener("click", this.dismiss);

      this.closeBtn = make("button", "lamp-detail__close");
      this.closeBtn.type = "button";
      this.closeBtn.innerHTML = `${labels.close}<svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 3l10 10M13 3L3 13"/></svg>`;
      this.closeBtn.addEventListener("click", this.dismiss);

      const grid = make("div", "lamp-detail__grid");
      this.scene = make("div", "lamp-detail__scene", item.glow ? { "--lamp-glow": item.glow } : undefined);
      this.figure = make("div", "lamp-detail__figure");
      if (failed) {
        this.figure.append(make("span", "lamp-detail__cord", { top: "-60vh", height: "calc(60vh + 2px)", background: CORD_BG, transform: `scaleX(${CORD_W})` }));
      } else {
        this.figure.append(make("span", "lamp-detail__cord", { top: "-60vh", bottom: "300%", background: CORD_BG, transform: `scaleX(${CORD_W})` }));
        const cordBox = make("span", "lamp-detail__cordphoto");
        cordBox.append(...cordPhoto(item, "50%", "200%", 2 / BAND_H));
        this.figure.append(cordBox);
      }
      this.figure.append(
        make("span", "lamp-detail__pool", { background: POOL_BG }),
        make("span", "lamp-detail__beam", { background: `conic-gradient(from 140deg at 50% 0%, transparent 0deg, ${BEAM_GLOW} 24deg, ${BEAM_GLOW} 56deg, transparent 80deg)` }),
      );
      this.sway = make("div", "lamp-detail__sway", { "--bloom-r": "18px" });
      this.sway.append(...lampPhoto(item, failed, () => rail.markFailed(index), false));
      this.figure.append(this.sway);
      this.scene.append(this.figure);

      this.info = make("div", "lamp-detail__info");
      const counter = make("p", "lamp-detail__counter");
      counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(rail.count).padStart(2, "0")}`;
      const titleBox = make("div", "lamp-detail__titlebox");
      const title = make("h3");
      title.id = titleId;
      title.textContent = item.name;
      titleBox.append(title);
      if (item.description) {
        const desc = make("p");
        desc.textContent = item.description;
        titleBox.append(desc);
      }
      this.info.append(counter, titleBox);
      if (item.details?.length) {
        const list = make("ul", "lamp-detail__facts");
        for (const fact of item.details) {
          const li = make("li");
          li.textContent = fact;
          list.append(li);
        }
        this.info.append(list);
      }
      const dimmer = make("div", "lamp-detail__dimmer");
      const head = make("div", "lamp-detail__dimhead");
      const label = make("label");
      label.htmlFor = rangeId;
      label.textContent = labels.dimmer;
      this.valueEl = make("span", "lamp-detail__dimvalue");
      head.append(label, this.valueEl);
      this.range = make("input");
      this.range.type = "range";
      this.range.id = rangeId;
      this.range.min = "0";
      this.range.max = "100";
      this.range.step = "1";
      this.range.setAttribute("aria-label", labels.dimmer);
      this.range.addEventListener("input", () => {
        const v = Number(this.range.value) / 100;
        rail.setDim(v);
        this.showDim(v);
      });
      dimmer.append(head, this.range);
      this.info.append(dimmer);
      if (item.tag) {
        const tagRow = make("p", "lamp-detail__tagrow");
        const tag = make("span", "lamp-detail__tag");
        const dot = make("span", "lamp-open__dot");
        dot.setAttribute("aria-hidden", "true");
        tag.append(dot, document.createTextNode(item.tag));
        tagRow.append(tag);
        this.info.append(tagRow);
      }
      grid.append(this.scene, this.info);
      this.dialog.append(this.backdrop, this.closeBtn, grid);
      this.showDim(rail.dims[index] ?? 1);
      document.body.append(this.dialog);
      document.addEventListener("keydown", this.onDocKey);

      // Fly the lamp from its spot on the rail into the detail view
      this.range.focus({ preventScroll: true });
      this.overflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const from = rail.sourceRect();
      if (from && !rail.reduced && from.width > 0) {
        const to = this.figure.getBoundingClientRect();
        const scale = from.height / to.height;
        const dx = from.left + from.width / 2 - (to.left + to.width / 2);
        const dy = from.top - to.top;
        const lift = Math.min(90, Math.abs(dy) * 0.25 + 30);
        rail.setLifted(true);
        this.flight = this.figure.animate([
          { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
          { transform: `translate(${dx * 0.4}px, ${dy * 0.4 - lift}px) scale(${((scale + 1) / 2) * 1.03}) rotate(${dx > 0 ? -2.5 : 2.5}deg)`, offset: 0.5 },
          { transform: "none" },
        ], { duration: 680, easing: "cubic-bezier(.22,.85,.3,1)" });
        this.swayAnim = this.sway.animate([
          { transform: "rotate(0deg)" },
          { transform: `rotate(${dx > 0 ? 2.2 : -2.2}deg)`, offset: 0.22 },
          { transform: `rotate(${dx > 0 ? -1.3 : 1.3}deg)`, offset: 0.5 },
          { transform: `rotate(${dx > 0 ? 0.6 : -0.6}deg)`, offset: 0.76 },
          { transform: "rotate(0deg)" },
        ], { duration: 1700, delay: 560, easing: "ease-in-out" });
      }
      this.raf = requestAnimationFrame(() => this.dialog.classList.add("is-shown"));
    }

    showDim(value        ) {
      const percent = Math.round(value * 100);
      this.scene.style.setProperty("--dim", value.toFixed(2));
      this.scene.style.setProperty("--lit", value.toFixed(2));
      this.valueEl.textContent = `${percent}%`;
      this.range.value = String(percent);
      this.range.setAttribute("aria-valuetext", `${percent}%`);
    }

    dismiss = () => {
      if (this.closing) return;
      this.closing = true;
      this.dialog.classList.remove("is-shown");
      const to = this.rail.sourceRect();
      if (!to || this.rail.reduced || to.width === 0) { this.rail.closeDetail(); return; }
      const from = this.figure.getBoundingClientRect();
      const scale = to.height / from.height;
      const dx = to.left + to.width / 2 - (from.left + from.width / 2);
      const dy = to.top - from.top;
      const animation = this.figure.animate([
        { transform: "none" },
        { transform: `translate(${dx * 0.6}px, ${dy * 0.6 - 30}px) scale(${(scale + 1) / 2})`, offset: 0.55 },
        { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
      ], { duration: 560, easing: "cubic-bezier(.45,0,.55,1)", fill: "forwards" });
      animation.onfinish = () => this.rail.closeDetail();
    };

    /** Called by the rail once it has closed: undo everything the detail view changed. */
    teardown() {
      cancelAnimationFrame(this.raf);
      this.flight?.cancel();
      this.swayAnim?.cancel();
      document.removeEventListener("keydown", this.onDocKey);
      document.body.style.overflow = this.overflow;
      this.dialog.remove();
      this.rail.setLifted(false);
    }

    onDocKey = (event               ) => {
      if (this.dialog.contains(event.target        )) return;
      if (event.key === "Escape") { event.preventDefault(); this.dismiss(); }
      else if (event.key === "Tab") { const first = this.dialog.querySelector("button, input"); if (first instanceof HTMLElement) { event.preventDefault(); first.focus(); } }
    };

    onKeyDown = (event               ) => {
      if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); this.dismiss(); return; }
      if (event.key !== "Tab") return;
      const controls = [...this.dialog.querySelectorAll("button, input")].filter((node)                      => node instanceof HTMLElement && !(node                     ).disabled);
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
  }

  /* ---------------- Mount ---------------- */

  function mount() {
    const data = (window                                                     ).AVX;
    const items = data?.pendants ?? [];
    document.querySelectorAll             ("[data-lamp-rail]").forEach((root) => {
      if (!items.length || root.dataset.railReady) return;
      root.dataset.railReady = "true";
      new LampRail(root, items, {
        caption: root.dataset.railCaption || "Brush along the track to light a pendant, slide it along, lift it to dim.",
        autoplay: root.dataset.railAutoplay !== "false",
        interval: Number(root.dataset.railInterval) || 2600,
        labels: DEFAULT_LABELS,
      });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
