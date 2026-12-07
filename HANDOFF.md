# bac2 practice site — handoff

## What this is
Static site (no build step) for تانية باكالوريا practice. Source of truth = the folder `site/` in this directory.
Every file is plain HTML/CSS/JS; there is no bundler, no npm install, no compile step.

Live: https://bac2-1qy.pages.dev
Hosting: Cloudflare Pages, project name **bac2** (account id d816ea74a24dd97d440795476e5728a0).

## Deploy (the only command needed)
```
cd /downloads/bac2-deploy
CLOUDFLARE_API_TOKEN=$(cat /downloads/.cf_token) \
CLOUDFLARE_ACCOUNT_ID=d816ea74a24dd97d440795476e5728a0 \
npx --yes wrangler@latest pages deploy site --project-name=bac2 --commit-dirty=true
```
It prints a per-deployment URL like `https://<hash>.bac2-1qy.pages.dev`.
The production domain `bac2-1qy.pages.dev` serves the previous build for roughly 30–90 seconds after a deploy,
so verify on the per-deployment URL first, then re-check production.

## Content architecture
- `site/index.html` — one `<script>` tag per lesson data file, then `app.js`. New lesson = new tag, in order.
- `site/explanations.js` — `const EXPLANATIONS = {...}` base file.
- `site/explanations_<lessonId>.js` — one file per lesson, `Object.assign(EXPLANATIONS, { <id>: {...} })`.
  Lesson ids: `e11`…`e54` (English), `a11`…`a63` (Arabic), `h11`…`h64` (History), `c11`…`c73` (Programming).
- `site/<subject>_l<NN>.js` — the question banks (e.g. `history_l52.js`, global `HISTORY_LESSON_5_2`, 78 questions each).
- `site/app.js` — router + renderers. Section 3 renderer calls `x.guide.join(' · ')`, so `guide` must be an array;
  current lessons use `note` (string) instead and omit `guide`. Practice blocks take `{q,o,answer:[]}` only (no `a`).
  A wrong shape throws and the lesson page silently falls back to the home screen.

## Lesson explanation shape (4 sections, fixed order, do not rename)
1. `s0` «أساسيات لازم تعرفها الأول» — `lead` + `units[{name,meaning,shape,diff}]` + `drill[{q,o,a,why}]`
2. `s1` «اشرح الدرس» — `why[]`, `what[]`, `when{use,not}`, `life{h,p}`, `short[]`
3. `s2` «الأسئلة بتيجي إزاي» — `shapes[{kind,how,q,o,a,note}]`, `distractors[]`, `slips[]`
4. `s3` «إزاي تلاقي مفتاح السؤال» — `cues[[cue,answer]]`, `steps[]`, `worked{q,steps[]}`, `practice{q,o,answer[]}`

Language rule: explanation in Arabic, terms/grammar labels in English (for English lessons), question text verbatim
from that lesson's own bank. No invented content, no book exercises copied.

## Validator (run inside `site/`)
```
node -e "const fs=require('fs');const files=['explanations.js'].concat(fs.readdirSync('.').filter(f=>/^explanations_.*\.js$/.test(f)));const E=new Function(files.map(f=>fs.readFileSync(f,'utf8')).join('\n')+'; return EXPLANATIONS;')();console.log(Object.keys(E).length)"
```
Current expected total: **85** (English 20 + Arabic 18 + History 24 + Programming 23).

## Verify a lesson after deploy (browser)
Open `https://<deployment>/?d=N#/t/history/<id>` and check
`{n: document.querySelectorAll(".exp-sec").length, go: !!document.getElementById("exp-go")}` → must be `{n:4, go:true}`,
and the four headings must read ١) أساسيات … ٢) اشرح الدرس ٣) الأسئلة بتيجي إزاي ٤) إزاي تلاقي مفتاح السؤال.

## State of the work
- English: all 20 lessons done (units 1–5), live.
- Arabic: all 18 lessons done (units 1–6), live.
- History: units 1–6 done (h11–h64), live and verified on production (unit 6 deployed 7 Dec 2026, deploy hash 773b16b0).
  Unit 6 pages in part2.pdf: ٦-١ ص ٨٦–٩٢، ٦-٢ ص ٩٣–٩٩، ٦-٣ ص ١٠٠–١٠٤، ٦-٤ ص ١٠٥–١٠٨.
- Programming: all 23 lessons done (c11–c73), live and verified (unit 7 deployed 7 Dec 2026, deploy hash 469b2d9f).
  Banks: `coding_l11.js`…`coding_l73.js` + `coding_ex1..ex7.js`. Explanations: c11 lives inside `explanations.js`,
  c12–c73 are `explanations_c12.js`…`explanations_c73.js` (one `<script>` tag each in `index.html`).
  Every drill/shapes/practice/worked question is copied verbatim from that lesson's own bank.
  Unit pages in part1.pdf: ١-١ ص٥، ١-٢ ص١٣، ١-٣ ص١٩، ١-٤ ص٢٥، ٢-١ ص٣٢، ٢-٢ ص٣٩، ٢-٣ ص٤٥، ٣-١ ص٥١، ٣-٢ ص٥٧، ٣-٣ ص٦٣،
  ٤-١ ص٦٩، ٤-٢ ص٧٥، ٤-٣ ص٨٢، ٤-٤ ص٨٨. Unit pages in part2.pdf: ٥-١ ص٥، ٥-٢ ص١٢، ٥-٣ ص٢٠، ٦-١ ص٢٧، ٦-٢ ص٣٥، ٦-٣ ص٤٣،
  ٧-١ ص٥١، ٧-٢ ص٦٠، ٧-٣ ص٦٨.
  Source of the lesson text: `Programming-ArtificialIntelligence-Ar-EB-part1.pdf` and `-part2.pdf`
  (download from `https://egyptianbaccalaureate.blob.core.windows.net/egyptianbaccalaureate/<file>`).
- Source of the lesson text: `/downloads/books/EgyptianHistory-Ar-EB-part1.pdf` and `-part2.pdf`.
  The `.txt` extraction of the history book is garbled — read the PDF pages instead (max 5 pages per read).

## GitHub
There is no git repository and no GitHub credentials on this machine, so the live code has NOT been pushed to
`bac2-practice-site`. The site source that is live is exactly the contents of `site/` (verified byte-identical for
`index.html`, `app.js`, `explanations_h51.js`, `explanations_h54.js` against `https://bac2-1qy.pages.dev/`).
A full copy of the source is archived at `/downloads/bac2-site-src.zip`.
To push: `git init` in `/downloads/bac2-deploy`, add `site/` (plus this file), set the remote to the GitHub repo, and
push with a token that has repo scope.

## Adding the next lesson (recipe)
1. Read the lesson pages from the PDF with `tools read --pages N-M` (max 5 pages per call).
2. Write `site/explanations_<id>.js` with `Object.assign(EXPLANATIONS, { <id>: { name, s0, s1, s2, s3 } })` in the shape above.
3. Add `<script src="explanations_<id>.js"></script>` in `site/index.html` right after the previous lesson's tag.
4. Run the validator (total must go up by exactly 1).
5. Deploy with the command above, then check the four sections on the per-deployment URL and again on production.

## Last verified state (7 Dec 2026, 22:50 EET)
- Production `/` is byte-identical to local `site/index.html` and serves `explanations_h61..h64.js` (all four fetched, SAME).
- h61–h64 each render `{n:4, go:true}` with the four headings in order on production.
- Archive of the live source: `/downloads/bac2-site-src.zip` (rebuilt after unit 6); programming build archived at
  `/downloads/bac2-site-src-programming.zip` (7 Dec 2026, deploy 469b2d9f).
