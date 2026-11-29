#!/usr/bin/env node
/* Check movement translations against the movements they translate.
     node scripts/i18n_check.js pt-br            # every movement
     node scripts/i18n_check.js pt-br 14 63 100  # some
   For each movement it reports: a missing translation file; fields left in English (title, lede, alt, how, note, part names
   and notes, control labels and worded options or presets, readout labels, view labels, Brown's text); keys that do not
   exist in the movement; and readout values or scene labels whose English words come through unchanged after `values` is applied
   (list a word that is the same in both languages in the translation's `keep`).
   For that last check it builds the movement with three.js and runs it through every control setting, as the page does.
   Prints nothing for a movement that passes. Exit code 1 if anything failed. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.resolve(__dirname, ".."), lang = process.argv[2] || "pt-br";
const want = process.argv.slice(3).map(Number);
const pad = n => String(n).padStart(3, "0");

// units and names that stay as they are in any language
const KEEP = new Set("rpm mm cm km kg g m s min h L ml mL N kN Hz W kW hp psi bar atm in ft lb oz V A rad deg x mechanisms wiki".split(" "));

function sandbox() {
  const ctx = { console, Math, JSON, Float32Array, Float64Array, Uint8Array, Uint16Array, Uint32Array, Int8Array, Int16Array, Int32Array, Uint8ClampedArray,
    ArrayBuffer, DataView, Map, Set, WeakMap, Symbol, Object, Array, Number, String, Promise, Error, TypeError, RangeError, Date, isFinite, isNaN, parseFloat, parseInt };
  ctx.window = ctx; ctx.self = ctx; ctx.performance = { now: () => Date.now() }; ctx.requestAnimationFrame = () => 0; ctx.cancelAnimationFrame = () => {};
  ctx.document = { createElement: t => t === "canvas" ? { getContext: () => new Proxy({}, { get: (o, k) => k in o ? o[k] : () => ({ width: 10 }), set: (o, k, v) => { o[k] = v; return true; } }), width: 0, height: 0, style: {} } : ({ style: {} }), head: {}, body: {}, createElementNS: () => ({ style: {} }) };
  vm.createContext(ctx);
  const loaded = [], run = f => { const src = fs.readFileSync(path.join(root, f), "utf8"); if (/^movements\//.test(f)) loaded.push(src); vm.runInContext(src, ctx, { filename: f }); };
  ctx.document.body.appendChild = ctx.document.head.appendChild = s => { run(s.src.replace(/^\//, "")); if (s.onload) s.onload(); };
  run("vendor/three.min.js"); run("engine/parts.js"); run("data/movements.js");
  return { ctx, run, loaded };
}

// the engine's tv(): whole-word phrase replacement, decimal comma
function tv(V, text, comma) {
  if (typeof text !== "string") return text;
  if (comma) text = text.replace(/(\d)\.(\d)/g, "$1,$2");
  if (V[text] !== undefined) return V[text];
  Object.keys(V).sort((a, b) => b.length - a.length).forEach(k => {
    let out = "", i = 0, j;
    while ((j = text.indexOf(k, i)) >= 0) {
      const a = text.charAt(j - 1), b = text.charAt(j + k.length);
      if (/[A-Za-z]/.test(k.charAt(0)) && /[A-Za-z]/.test(a) || /[A-Za-z]/.test(k.charAt(k.length - 1)) && /[A-Za-z]/.test(b)) { out += text.slice(i, j + k.length); i = j + k.length; continue; }
      out += text.slice(i, j) + V[k]; i = j + k.length;
    }
    text = out + text.slice(i);
  });
  return text;
}
function english(s) { return (String(s).match(/[A-Za-z]{2,}/g) || []).filter(w => !KEEP.has(w)); }
const worded = s => /[A-Za-z]{2,}/.test(String(s));

let bad = 0;
const { ctx: base } = sandbox();
const site = (() => { const c = { window: {} }; c.window = c; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(root, "i18n", lang, "site.js"), "utf8"), c); return c.I18N; })();
const nums = want.length ? want : base.MOVEMENTS.filter(m => m.built).map(m => m.n);
for (const n of nums) {
  const probs = [], f = path.join(root, "i18n", lang, "movements", pad(n) + ".js");
  const { ctx, run, loaded } = sandbox();
  let def = null, tr = null, trn = null;
  ctx.M507 = { define: d => { def = d; }, tr: (k, t) => { trn = k; tr = t; } };
  try { run(`movements/${pad(n)}/movement.js`); } catch (e) { probs.push("movement did not load: " + e.message); }
  if (!fs.existsSync(f)) probs.push("no translation file");
  else { try { run(path.relative(root, f)); } catch (e) { probs.push("translation does not load: " + e.message); } }
  if (def && tr) {
    if (trn !== n) probs.push(`M507.tr(${trn}) should be M507.tr(${n})`);
    const e = base.MOVEMENTS.find(m => m.n === n) || {};
    ["title", "lede", "alt", "note"].forEach(k => { if (def[k] && !tr[k]) probs.push("missing " + k); });
    if ((def.how || []).length !== (tr.how || []).length) probs.push(`how has ${(tr.how || []).length} paragraphs, English has ${(def.how || []).length}`);
    if (e.text && !tr.text) probs.push("missing text (Brown's words)");
    const pk = new Set((def.parts || []).map(p => p.key));
    (def.parts || []).forEach(p => { const x = (tr.parts || {})[p.key]; if (!x || !x.name || (p.note && !x.note)) probs.push("part " + p.key + " incomplete"); });
    Object.keys(tr.parts || {}).forEach(k => { if (!pk.has(k)) probs.push("unknown part " + k); });
    const cid = new Set((def.controls || []).map(c => c.id));
    (def.controls || []).forEach(c => {
      const x = (tr.controls || {})[c.id];
      if (!x || !x.label) return probs.push("control " + c.id + " has no label");
      (c.options || []).forEach(o => { if (worded(o[1]) && !(x.options || {})[o[0]]) probs.push(`control ${c.id} option ${o[0]} ("${o[1]}") not translated`); });
      (c.presets || []).forEach(o => { if (worded(o[1]) && (x.presets || {})[o[0]] === undefined) probs.push(`control ${c.id} preset ${o[0]} ("${o[1]}") not translated`); });
      if (c.unit && worded(c.unit) && english(c.unit).length && x.unit === undefined) probs.push(`control ${c.id} unit "${c.unit}" not translated`);
      Object.keys(x.options || {}).forEach(k => { if (!(c.options || []).some(o => o[0] === k)) probs.push(`control ${c.id} has no option ${k}`); });
    });
    Object.keys(tr.controls || {}).forEach(k => { if (!cid.has(k)) probs.push("unknown control " + k); });
    (def.readouts || []).forEach(r => { if (!(tr.readouts || {})[r.id]) probs.push("readout " + r.id + " has no label"); });
    if (def.speed && def.speed.label && !(tr.speed && tr.speed.label)) probs.push("speed label not translated");
    if (def.speed && def.speed.unit && english(def.speed.unit).length && !(tr.speed && tr.speed.unit !== undefined)) probs.push(`speed unit "${def.speed.unit}" not translated`);
    if (def.closed && def.closed.label && !tr.closed) probs.push("closed label not translated");
    Object.keys(def.viewLabels || {}).forEach(v => { if (!(tr.viewLabels || {})[v]) probs.push("view label " + v + " not translated"); });
    const src = loaded.join("\n");   // the movement and any helper movement file it loads
    Object.keys(tr.values || {}).forEach(k => { if (src.indexOf(k) < 0 && !/^[A-Za-z][A-Za-z ]*$/.test(k)) probs.push(`values key ${JSON.stringify(k)} not found in movement.js`); });
    // run it: every readout value and scene label, after translation
    const seen = new Set(), V = tr.values || {}, comma = site && site.decimal === ",";
    try {
      const T = ctx.THREE, P = ctx.M507Parts(T), mats = {};
      const label = P.label; P.label = function (t) { seen.add("label: " + t); return label.apply(this, arguments); };
      const c = { THREE: T, scene: new T.Scene(), P, fixed: new T.MeshLambertMaterial(), ink: "#000", spot: "#000",
        shell: o => o, fluid: o => o, mat: (k, v) => mats[k + v] || (mats[k + v] = new T.MeshLambertMaterial()) };
      if (def.closed && !(def.controls || []).some(x => x.id === "case")) def.controls = (def.controls || []).concat([{ id: "case", value: "open", options: [["open"], ["closed"]] }]);
      def.build(c);
      const S = { playing: true, rpm: (def.speed && def.speed.value) || 8, w: 0, controls: {}, iso: null, set: (id, t) => seen.add(String(t)), setControl: (id, v) => { S.controls[id] = v; } };
      (def.controls || []).forEach(x => { S.controls[x.id] = x.value; });
      const settings = [null];
      (def.controls || []).forEach(x => { (x.options || []).forEach(o => settings.push([x.id, o[0]])); if (x.type === "range") settings.push([x.id, x.min], [x.id, x.max]); });
      settings.forEach(st => {
        if (st) S.controls[st[0]] = st[1];
        S.w = S.rpm * 2 * Math.PI / 60;
        for (let i = 0; i < 160; i++) def.step(c, .05, S);
        S.playing = false; S.w = 0; def.step(c, .05, S); S.playing = true;
      });
    } catch (err) { probs.push("could not run for the readout check: " + err.message.slice(0, 80)); }
    const left = new Map();
    // an English word that comes through unchanged (a word that is the same in both languages can be listed in `keep`)
    const same = new Set(tr.keep || []);
    seen.forEach(t => { const isLab = t.startsWith("label: "), raw = isLab ? t.slice(7) : t, out = tv(V, raw, comma), ew = new Set(english(raw)), w = english(out).filter(x => ew.has(x) && !same.has(x)); if (w.length) left.set(raw, w.join(" ")); });
    [...left].slice(0, 12).forEach(([raw, w]) => probs.push(`shows English: ${JSON.stringify(raw)} (${w})`));
  }
  if (probs.length) { bad++; console.log(`${n}: ` + probs.join("; ")); }
}
console.log(`${nums.length - bad} of ${nums.length} pass`);
process.exit(bad ? 1 : 0);
