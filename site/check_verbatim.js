const fs = require('fs');
process.chdir('/downloads/bac2-src/site');
const files = ['explanations.js'].concat(fs.readdirSync('.').filter(f => /^explanations_.*\.js$/.test(f)));
const E = new Function(files.map(f => fs.readFileSync(f, 'utf8')).join('\n') + '; return EXPLANATIONS;')();

function bankFor(id) {
  const m = /^c(\d)(\d)$/.exec(id);
  if (!m) return null;
  const f = `coding_l${m[1]}${m[2]}.js`;
  if (!fs.existsSync(f)) return null;
  const src = fs.readFileSync(f, 'utf8');
  const varName = /const\s+(\w+)\s*=/.exec(src)[1];
  return new Function(src + '\n; return ' + varName + ';')();
}

const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(E).filter(k => /^c\d\d$/.test(k));
for (const id of ids) {
  const b = bankFor(id);
  if (!b) { console.log(id, 'no bank'); continue; }
  const qs = new Set(b.qs.map(q => q.q.trim()));
  const e = E[id];
  const checks = [];
  (e.s0.drill || []).forEach((d, i) => checks.push(['drill' + i, d.q]));
  (e.s2.shapes || []).forEach((x, i) => checks.push(['shape' + i, x.q]));
  if (e.s3.practice) checks.push(['practice', e.s3.practice.q]);
  if (e.s3.worked) checks.push(['worked', e.s3.worked.q]);
  const bad = checks.filter(([, q]) => !qs.has(String(q).trim()));
  console.log(id, bad.length ? 'NOT-IN-BANK: ' + bad.map(x => x[0]).join(',') : 'all verbatim');
  bad.forEach(([k, q]) => console.log('   ', k, '::', q));
}
