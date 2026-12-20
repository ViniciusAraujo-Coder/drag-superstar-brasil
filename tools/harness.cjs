// Uso: require("./harness.cjs").makeEnv({ quiet: true }) — base de tools/sim.cjs e tools/test-invariant.cjs.
// Harness: carrega o jogo num contexto vm com DOM/canvas falsos e timers controláveis.
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "..");

function mkU() {
  const store = {};
  const f = function () {};
  return new Proxy(f, {
    get(t, k) {
      if (k === Symbol.toPrimitive) return () => 0;
      if (k === Symbol.iterator) return function* () {};
      if (k === "then") return undefined;
      if (k in store) return store[k];
      if (k === "length") return 0;
      if (k === "toString" || k === "valueOf") return () => "";
      const v = mkU();
      store[k] = v;
      return v;
    },
    set(t, k, v) { store[k] = v; return true; },
    apply() { return mkU(); },
    construct() { return mkU(); },
    has() { return true; },
  });
}

function makeEnv(opts = {}) {
  const errors = [];
  let now = 0;
  const timers = [];
  let tid = 1;
  const setTimeout_ = (fn, ms) => { const id = tid++; timers.push({ id, at: now + (+ms || 0), fn, iv: 0 }); return id; };
  const setInterval_ = (fn, ms) => { const id = tid++; timers.push({ id, at: now + Math.max(1, +ms || 1), fn, iv: Math.max(1, +ms || 1) }); return id; };
  const clear = (id) => { const i = timers.findIndex((t) => t.id === id); if (i >= 0) timers.splice(i, 1); };

  const els = {};
  function mkEl(sel) {
    const e = mkU();
    let html = "";
    const real = {
      _sel: sel,
      get innerHTML() { return html; },
      set innerHTML(v) { html = String(v); if (sel === "#app") { ["#st", "#nb", "#det", "#chs", "#mg"].forEach((s) => { if (els[s]) els[s]._reset(); }); } },
      _reset() { html = ""; },
      insertAdjacentHTML(pos, h) { html = pos === "afterbegin" || pos === "beforebegin" ? h + html : html + h; },
      get textContent() { return html.replace(/<[^>]*>/g, ""); },
      set textContent(v) { html = String(v); },
      get outerHTML() { return html; },
      set outerHTML(v) { html = String(v); },
      querySelector: (s) => getEl(s),
      querySelectorAll: () => [],
      closest: () => null,
      style: {}, dataset: {}, classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
      addEventListener() {}, removeEventListener() {}, appendChild() {}, remove() {}, scrollIntoView() {}, focus() {},
      getBoundingClientRect: () => ({ left: 0, top: 0, width: 960, height: 600 }),
      hidden: false, value: "", width: 320, height: 200,
      getContext: () => mkU(),
      toDataURL: () => "data:,",
    };
    return new Proxy(real, { get(t, k) { if (k in t) return t[k]; return e[k]; }, set(t, k, v) { t[k] = v; return true; } });
  }
  function getEl(sel) {
    if (sel == null) return null;
    const known = ["#app", "#st", "#nb", "#m", "#hud", "#bar", "#panel", "#pause", "#toast", "#tcard", "#whint", "#game", "#gcv", "#det", "#chs", "#mg", "#tctl", "#tctl .tbtn"];
    if (known.includes(sel) || /^#/.test(sel)) { if (!els[sel]) els[sel] = mkEl(sel); return els[sel]; }
    return mkEl(sel);
  }
  const storage = {};
  const localStorage = {
    getItem: (k) => (k in storage ? storage[k] : null),
    setItem: (k, v) => { storage[k] = String(v); },
    removeItem: (k) => { delete storage[k]; },
    clear: () => { for (const k in storage) delete storage[k]; },
  };
  if (opts.storage) Object.assign(storage, opts.storage);
  const document = mkU();
  const docReal = {
    querySelector: getEl,
    querySelectorAll: () => [],
    getElementById: (id) => getEl("#" + id),
    createElement: (t) => { const e = mkEl(t); return e; },
    addEventListener() {}, removeEventListener() {},
    head: mkEl("head"), body: mkEl("body"), documentElement: mkEl("html"),
    hidden: false, fullscreenElement: null,
  };
  const doc = new Proxy(docReal, { get(t, k) { return k in t ? t[k] : document[k]; }, set(t, k, v) { t[k] = v; return true; } });
  const ctx = {
    console: opts.quiet ? { log() {}, warn() {}, error: (...a) => errors.push(["console.error", a.map(String).join(" ")]) , info() {} } : console,
    document: doc,
    localStorage,
    sessionStorage: localStorage,
    navigator: { userAgent: "node", clipboard: { writeText() {} }, vibrate() {} },
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    performance: { now: () => now },
    requestAnimationFrame: () => 0,
    cancelAnimationFrame() {},
    setTimeout: setTimeout_, setInterval: setInterval_, clearTimeout: clear, clearInterval: clear,
    AudioContext: function () { return mkU(); },
    Audio: function () { return mkU(); },
    Image: function () { return mkU(); },
    URL: { createObjectURL: () => "blob:" },
    devicePixelRatio: 1,
    addEventListener() {}, removeEventListener() {},
    innerWidth: 960, innerHeight: 600,
    location: { search: "", hash: "", href: "http://x/" },
    Math, JSON, Date, Object, Array, String, Number, Boolean, Set, Map, Symbol, Promise, Error, TypeError, RegExp, Proxy, Reflect, parseInt, parseFloat, isNaN, isFinite,
  };
  ctx.window = ctx;
  ctx.self = ctx;
  vm.createContext(ctx);
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const srcs = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1].split("?")[0]);
  for (const s of srcs) {
    const code = fs.readFileSync(path.join(ROOT, s), "utf8");
    try { vm.runInContext(code, ctx, { filename: s }); } catch (e) { errors.push(["load " + s, e.stack]); }
  }
  // drena timers até um limite de tempo virtual
  function flush(maxMs = 60000, maxN = 20000) {
    let n = 0;
    const end = now + maxMs;
    while (timers.length && n < maxN) {
      timers.sort((a, b) => a.at - b.at);
      const t = timers[0];
      if (t.at > end) break;
      now = Math.max(now, t.at);
      if (t.iv) t.at = now + t.iv; else timers.shift();
      n++;
      try { t.fn(); } catch (e) { errors.push(["timer", e && e.stack ? e.stack.split("\n").slice(0, 4).join(" | ") : String(e)]); if (ctx.onerror) try { ctx.onerror(String(e), "", 0, 0, e); } catch (e2) { errors.push(["onerror", String(e2)]); } }
    }
    return n;
  }
  function run(code) { return vm.runInContext(code, ctx); }
  function call(code) {
    try { return vm.runInContext(code, ctx); } catch (e) { errors.push(["call " + code.slice(0, 60), e && e.stack ? e.stack.split("\n").slice(0, 4).join(" | ") : String(e)]); if (ctx.onerror) try { ctx.onerror(String(e), "", 0, 0, e); } catch (e2) { errors.push(["onerror-throw", String(e2 && e2.stack || e2).split("\n").slice(0,3).join(" | ")]); } }
  }
  return { ctx, errors, flush, run, call, els, storage, timers, getEl, get now() { return now; } };
}
module.exports = { makeEnv, ROOT };
