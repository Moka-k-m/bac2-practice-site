const fs = require('fs');
const path = require('path');
const dir = '/downloads/bac2-src/site';
process.chdir(dir);
const files = ['explanations.js'].concat(fs.readdirSync('.').filter(f => /^explanations_.*\.js$/.test(f)));
const E = new Function(files.map(f => fs.readFileSync(f, 'utf8')).join('\n') + '; return EXPLANATIONS;')();
console.log('total keys:', Object.keys(E).length);

function errs(id) {
  const e = E[id], out = [];
  const isS = v => typeof v === 'string' && v.trim().length > 0;
  const isA = (v, n) => Array.isArray(v) && v.length >= n && v.every(isS);
  if (!isS(e.name)) out.push('name');
  const s0 = e.s0 || {};
  if (!isS(s0.lead)) out.push('s0.lead');
  if (!Array.isArray(s0.units) || s0.units.length < 3) out.push('s0.units<3');
  (s0.units || []).forEach((u, i) => { ['name', 'meaning', 'shape', 'diff'].forEach(k => { if (!isS(u[k])) out.push(`s0.units[${i}].${k}`); }); });
  if (!Array.isArray(s0.drill) || s0.drill.length < 3) out.push('s0.drill<3');
  (s0.drill || []).forEach((d, i) => {
    if (!isS(d.q)) out.push(`drill[${i}].q`);
    if (!Array.isArray(d.o) || d.o.length < 2 || !d.o.every(isS)) out.push(`drill[${i}].o`);
    if (typeof d.a !== 'number' || d.a < 0 || d.a >= (d.o || []).length) out.push(`drill[${i}].a`);
    if (!isS(d.why)) out.push(`drill[${i}].why`);
  });
  const s1 = e.s1 || {};
  if (!isA(s1.why, 1)) out.push('s1.why');
  if (!isA(s1.what, 2)) out.push('s1.what');
  if (!s1.when || !isA(s1.when.use, 1)) out.push('s1.when.use');
  if (!s1.when || !isA(s1.when.not, 1)) out.push('s1.when.not');
  if (!s1.life || !isS(s1.life.h)) out.push('s1.life.h');
  if (!s1.life || !isA(s1.life.p, 1)) out.push('s1.life.p');
  if (!isA(s1.short, 2)) out.push('s1.short');
  const s2 = e.s2 || {};
  if (!Array.isArray(s2.shapes) || s2.shapes.length < 2) out.push('s2.shapes<2');
  (s2.shapes || []).forEach((x, i) => {
    ['kind', 'how', 'q'].forEach(k => { if (!isS(x[k])) out.push(`shapes[${i}].${k}`); });
    if (x.o) {
      if (!Array.isArray(x.o) || !x.o.every(isS)) out.push(`shapes[${i}].o`);
      if (typeof x.a !== 'number' || x.a < 0 || x.a >= x.o.length) out.push(`shapes[${i}].a`);
    } else if (!isA(x.guide, 1)) out.push(`shapes[${i}].guide`);
  });
  if (!isA(s2.distractors, 2)) out.push('s2.distractors');
  if (!isA(s2.slips, 2)) out.push('s2.slips');
  const s3 = e.s3 || {};
  if (!Array.isArray(s3.cues) || s3.cues.length < 3) out.push('s3.cues');
  (s3.cues || []).forEach((c, i) => { if (!Array.isArray(c) || c.length !== 2 || !isS(c[0]) || !isS(c[1])) out.push(`cues[${i}]`); });
  if (!isA(s3.steps, 2)) out.push('s3.steps');
  if (!s3.worked || !isS(s3.worked.q) || !isA(s3.worked.steps, 2)) out.push('s3.worked');
  if (!s3.practice || !isS(s3.practice.q) || !Array.isArray(s3.practice.o) || s3.practice.o.length < 2 || !s3.practice.o.every(isS)) out.push('s3.practice.q/o');
  if (!s3.practice || !isA(s3.practice.answer, 1)) out.push('s3.practice.answer');
  return out;
}

const only = process.argv.slice(2);
const ids = only.length ? only : Object.keys(E);
let bad = 0;
for (const id of ids) {
  if (!E[id]) { console.log(id, 'MISSING'); bad++; continue; }
  const e = errs(id);
  if (e.length) { bad++; console.log(id, 'ERR', e.join(', ')); }
  else console.log(id, 'OK');
}
console.log(bad ? 'PROBLEMS: ' + bad : 'ALL OK');
