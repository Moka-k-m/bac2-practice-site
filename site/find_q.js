const fs = require('fs');
process.chdir('/downloads/bac2-src/site');
function load(f) { const s = fs.readFileSync(f, 'utf8'); const v = /const\s+(\w+)\s*=/.exec(s)[1]; return new Function(s + '; return ' + v + ';')(); }
const re = new RegExp(process.argv[3]);
const d = load(process.argv[2]);
d.qs.filter(q => q.type === 'mcq' && re.test(q.q)).slice(0, 14).forEach(q => console.log(JSON.stringify({ q: q.q, o: q.o, a: q.a, e: q.e })));
