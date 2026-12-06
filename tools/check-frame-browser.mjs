/* check-frame-browser.mjs -- THE `frame` OPTION, EXERCISED ACROSS A REAL SEALED
   IFRAME, IN A REAL BROWSER.

   The head runs in the parent page (ROLE head: annotepage.js with a `frame`
   option pointing at the iframe). The hands run INSIDE an iframe that is
   sandbox="allow-scripts" WITHOUT allow-same-origin -- a null origin, no
   network, no storage, no access to the host -- loading annotepage-frame.js.
   They speak only over postMessage (55-bridge).

   Proves: the handshake; entering mode draws the markers IN the iframe while the
   panel stays in the host; a pick in the iframe opens the new-note form in the
   HOST panel; sending posts a note anchored by what the hands reported; an orphan
   (a note whose element is not in the iframe) lands in the host panel's orphan
   section; tapping a marker in the iframe opens that note's window in the host.

   NOT IN `npm run check`, on purpose, for the reason check-navigation-browser
   gives: it needs a browser and puppeteer, and the suite runs with Node alone.
   It rides in .github/workflows/browser.yml beside the navigation proof, on the
   branches that publish. Unlike that proof it needs NO php: the relay here is a
   tiny Node stub, because the hands ask no server -- the head does, and a stub
   answers it.

   Exit status: 0 every check passed, 1 one failed, 2 it could not run.

       ANNOTEPAGE_PUPPETEER=/path/to/puppeteer node tools/check-frame-browser.mjs
*/

import { spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { mkdtempSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const cannotRun = (lines) => {
    console.error('check-frame-browser: cannot run -- ' + lines.join('\n  '));
    process.exit(2);
};

/* ---- puppeteer, from outside the repository (the repo has no dependencies) --
   The same loader as check-navigation-browser: ANNOTEPAGE_PUPPETEER first, then
   a plain import, else a refusal that says how to install it. */
const firstLine = (e) => String((e && e.message) || e).split('\n')[0];
const loadPuppeteer = async () => {
    const notes = [];
    const dir = process.env.ANNOTEPAGE_PUPPETEER;
    if (dir) {
        try {
            const entry = createRequire(join(resolve(dir), 'resolve-from-here.js')).resolve('puppeteer');
            return await import(pathToFileURL(entry).href);
        } catch (e) {
            notes.push('ANNOTEPAGE_PUPPETEER=' + dir + ' does not lead to puppeteer: ' + firstLine(e));
        }
    }
    try {
        const found = await import('puppeteer');
        for (const note of notes) console.error('note: ' + note + '; using the one a plain import found');
        return found;
    } catch (e) {
        notes.push('a plain import does not find it either: ' + firstLine(e));
    }
    cannotRun(['puppeteer was not found.', ...notes, '',
        'It is not a dependency of this repository, which has none by rule. Install it',
        'in a directory OUTSIDE the repository and point at that directory:',
        '',
        '    mkdir -p /path/to/puppeteer && npm install --prefix /path/to/puppeteer puppeteer',
        '    ANNOTEPAGE_PUPPETEER=/path/to/puppeteer node tools/check-frame-browser.mjs']);
};
const puppeteerModule = await loadPuppeteer();
const puppeteer = puppeteerModule.default || puppeteerModule;

/* ---- the two bundles, built from the WORKING TREE into a temp directory ----
   Built, not read from dist/: the other checks read dist/, and a proof must test
   the sources as they are now without changing what they measure. */
const dir = mkdtempSync(join(tmpdir(), 'annotepage-frame-'));
process.on('exit', () => rmSync(dir, { recursive: true, force: true }));

const build = (args, into) => {
    const r = spawnSync(process.execPath,
        [join(ROOT, 'client', 'tools', 'build.mjs'), ...args, '--out', into], { encoding: 'utf8' });
    if (r.status !== 0) {
        console.error('the build failed:\n' + (r.stderr || r.stdout || firstLine(r.error)));
        process.exit(1);
    }
    return into;
};
const FULL = build([], join(dir, 'annotepage.js'));
const FRAME = build(['--frame'], join(dir, 'annotepage-frame.js'));

const KEY = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';

/* Two notes that ARE on the iframe page, one that is NOT (its selector matches
   nothing there) -- the last must come back as an orphan in the host panel. */
const NOTES = [
    { id: 1, mode: 'plain', created_at: '2026-05-04T09:15:00Z', author: 'Dominique',
      text: 'The hero heading should name the product.',
      title: '', selector: 'h1:nth-of-type(1)', fingerprint: 'h1', excerpt: 'Welcome to Acme',
      page: '/', replies: [], resolved_at: null },
    { id: 2, mode: 'plain', created_at: '2026-05-03T16:40:00Z', author: 'Camille',
      text: 'The call-to-action label was unclear.',
      title: '', selector: 'button.cta:nth-of-type(1)', fingerprint: 'button.cta',
      excerpt: 'Get started', page: '/', resolved_at: null, replies: [] },
    { id: 9, mode: 'plain', created_at: '2026-05-02T10:00:00Z', author: 'Noor',
      text: 'This refers to a section that no longer exists here.',
      title: '', selector: '#gone-section', fingerprint: 'section#gone-section',
      excerpt: 'A removed section', page: '/', resolved_at: null, replies: [] }
];
const LIST = JSON.stringify({ format: 2, totals: { notes: 3, open: 3, pages: 1 }, notes: NOTES });

const fullBundle = readFileSync(FULL, 'utf8');
const frameBundle = readFileSync(FRAME, 'utf8');

/* The page annotated inside the iframe. It loads annotepage-frame.js by URL: a
   classic <script src> is not subject to CORS, and sandbox allow-scripts permits
   it; the script then runs with the iframe's null origin. */
const INNER = (base) => `<!doctype html><html lang="en"><head><meta charset="utf-8">
<style> body{font:16px/1.6 system-ui,sans-serif;margin:0;padding:24px;} button.cta{font:inherit;padding:10px 20px;} </style>
</head><body>
  <h1>Welcome to Acme</h1>
  <p class="lead">Our mission is to make reviewing a web page as simple as writing in the margin.</p>
  <button class="cta">Get started</button>
  <h2>How it works</h2>
  <script src="${base}dist/annotepage-frame.js"><\/script>
</body></html>`;

/* The host page: the iframe, then the head configured to annotate it. `frame` is
   an element, so it rides in window.annotepageConfig (object-only); the
   server/key/mode ride on the tag, as a host would write them. */
const FIXTURE = (base) => `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Frame fixture</title>
<style> body{font:16px/1.6 system-ui,sans-serif;margin:0;} #bench{width:760px;height:520px;border:0;display:block;} </style>
</head><body>
  <iframe id="bench" sandbox="allow-scripts" srcdoc="${INNER(base).replace(/"/g, '&quot;')}"></iframe>
  <script>
    window.__changes = [];
    window.annotepageConfig = { frame: document.getElementById('bench'),
                                onChange: function (e) { window.__changes.push(e); } };
  <\/script>
  <script src="${base}dist/annotepage.js"
          data-server="${base}api.php" data-key="${KEY}" data-mode="plain"
          data-author="Robin" defer><\/script>
</body></html>`;

const posts = [];
const server = createServer((req, res) => {
    const url = req.url || '/';
    if (url.indexOf('/dist/annotepage-frame.js') === 0) {
        res.writeHead(200, { 'content-type': 'application/javascript' }); res.end(frameBundle); return;
    }
    if (url.indexOf('/dist/annotepage.js') === 0) {
        res.writeHead(200, { 'content-type': 'application/javascript' }); res.end(fullBundle); return;
    }
    if (url.indexOf('/api.php') === 0) {
        if (url.indexOf('action=list') !== -1) {
            res.writeHead(200, { 'content-type': 'application/json' }); res.end(LIST); return;
        }
        let body = '';
        req.on('data', (c) => { body += c; });
        req.on('end', () => {
            const action = (url.match(/action=([a-z]+)/) || [])[1] || '';
            posts.push({ action: action, params: new URLSearchParams(body) });
            res.writeHead(200, { 'content-type': 'application/json' });
            res.end(JSON.stringify({ format: 2, ok: true }));
        });
        return;
    }
    res.writeHead(200, { 'content-type': 'text/html' }); res.end(FIXTURE('http://127.0.0.1:' + server.address().port + '/'));
});

let pass = 0, fail = 0;
const check = (name, got, want) => {
    const ok = JSON.stringify(got) === JSON.stringify(want);
    if (ok) pass += 1; else fail += 1;
    process.stdout.write((ok ? 'ok   ' : 'FAIL ') + '- ' + name
        + (ok ? '' : '\n        got ' + JSON.stringify(got) + ' want ' + JSON.stringify(want)) + '\n');
};

const headShadow = (page, body) => page.evaluate((b) => {
    const host = document.querySelector('annotepage-notes');
    if (!host || !host.shadowRoot) return null;
    return (new Function('root', b))(host.shadowRoot);
}, body);

const handsShadow = (frame, body) => frame.evaluate((b) => {
    const host = document.querySelector('annotepage-notes');
    if (!host || !host.shadowRoot) return null;
    return (new Function('root', b))(host.shadowRoot);
}, body);

const run = async () => {
    await new Promise((r) => server.listen(0, '127.0.0.1', r));
    const base = 'http://127.0.0.1:' + server.address().port + '/';
    const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
    const page = await browser.newPage();
    page.on('pageerror', (e) => process.stdout.write('    [pageerror] ' + e.message + '\n'));
    await page.setViewport({ width: 1200, height: 900, deviceScaleFactor: 1 });
    await page.goto(base, { waitUntil: 'networkidle2' });

    await page.waitForFunction('!!document.querySelector("annotepage-notes")', { timeout: 20000 });

    const frame = page.frames().find((f) => f !== page.mainFrame());
    check('an iframe frame is present', !!frame, true);
    await frame.waitForFunction('!!document.querySelector("annotepage-notes")', { timeout: 20000 });

    check('head: panel built in the host page',
        await headShadow(page, 'return !!root.querySelector(".ap-panel");'), true);
    check('head: no markers layer content in the host page (overlay is the hands\')',
        await headShadow(page, 'return root.querySelectorAll(".ap-marker").length;'), 0);

    check('hands: overlay (markers layer) built in the iframe',
        await handsShadow(frame, 'return !!root.querySelector(".ap-markers");'), true);
    check('hands: no panel in the iframe',
        await handsShadow(frame, 'return !!root.querySelector(".ap-panel");'), false);

    await headShadow(page, 'var b = root.querySelector(".ap-button"); if (b) b.click();');
    await frame.waitForFunction(() => {
        const r = document.querySelector('annotepage-notes').shadowRoot;
        return r && r.querySelectorAll('.ap-marker').length >= 1;
    }, { timeout: 20000 });
    check('enter mode: the hands drew both anchored markers in the iframe',
        await handsShadow(frame, 'return root.querySelectorAll(".ap-marker").length;'), 2);

    // THE BADGE NEVER COVERS THE ELEMENT IT MARKS. The inner page pads its body
    // 24px, so every element sits in from the left -- the case the old badge
    // covered, leaning 8px over the corner onto the first glyphs ("1exte"). The
    // two marked elements here (the h1 and the button) are both indented; each
    // one's badge must sit clear of its box, so none of its text is hidden.
    const marksClear = await frame.evaluate(() => {
        const root = document.querySelector('annotepage-notes').shadowRoot;
        const marks = [...root.querySelectorAll('.ap-marker')].map((m) => m.getBoundingClientRect());
        if (!marks.length) return false;
        const covers = (m, e) => m.left < e.right && m.right > e.left
            && m.top < e.bottom && m.bottom > e.top;
        // The elements that actually carry a marker -- the ones whose text the
        // badge must not hide. (p.lead is not marked: a neighbouring badge
        // sitting in the margin just above the button is not this bug.)
        const marked = ['h1', 'button.cta'].map((s) => document.querySelector(s).getBoundingClientRect());
        return marked.every((e) => !marks.some((m) => covers(m, e)));
    });
    check('enter mode: no badge covers the (indented) element it marks', marksClear, true);

    await page.waitForFunction(() => {
        const r = document.querySelector('annotepage-notes').shadowRoot;
        return r && /no longer exists|element has changed|A removed section/i.test(r.textContent);
    }, { timeout: 5000 }).catch(() => {});
    check('head panel: the unanchored note is in the orphan section',
        await headShadow(page, 'return /element has changed/i.test(root.textContent) && /A removed section/.test(root.textContent);'),
        true);

    await frame.click('h1');
    await page.waitForFunction(() => {
        const r = document.querySelector('annotepage-notes').shadowRoot;
        return r && r.querySelector('.ap-form.ap-open');
    }, { timeout: 20000 });
    check('pick in iframe: the form opened in the host panel',
        await headShadow(page, 'var f = root.querySelector(".ap-form.ap-open"); return !!f && f.classList.contains("ap-form-in-panel");'),
        true);
    check('pick: the form names what was clicked (its excerpt)',
        await headShadow(page, 'var t = root.querySelector(".ap-form-target"); return t ? /Welcome to Acme/.test(t.textContent) : false;'),
        true);
    check('pick: the in-panel form is visible and fills the panel width',
        await headShadow(page, 'var f=root.querySelector(".ap-form.ap-open"),p=root.querySelector(".ap-panel"); if(!f||!p)return false; var fr=f.getBoundingClientRect(),pr=p.getBoundingClientRect(); return f.offsetWidth>0 && Math.abs(fr.width-pr.width)<=2;'),
        true);

    await headShadow(page, 'root.querySelector(".ap-form .ap-area").value = "A note from across the frame.";');
    await headShadow(page, 'root.querySelector(".ap-form .ap-primary").click();');
    await page.waitForFunction('window.__changes.length >= 1', { timeout: 20000 });
    const added = await page.evaluate('window.__changes[0]');
    check('onChange fired type "added" for the cross-frame note', added.type, 'added');
    check('onChange "added" carries a usable note id (a positive number, never null)',
        typeof added.id === 'number' && added.id > 0, true);
    const addPost = posts.find((p) => p.action === 'add');
    check('the add POST carries the anchor the hands computed (h1)',
        addPost ? addPost.params.get('selector') : '(no add)', 'h1:nth-of-type(1)');

    await frame.waitForFunction(() => {
        const r = document.querySelector('annotepage-notes').shadowRoot;
        return r && r.querySelector('.ap-marker');
    }, { timeout: 5000 }).catch(() => {});
    await handsShadow(frame, 'var m = root.querySelector(".ap-marker"); if (m) m.click();');
    await page.waitForFunction(() => {
        const r = document.querySelector('annotepage-notes').shadowRoot;
        return r && r.querySelector('.ap-pop');
    }, { timeout: 5000 }).catch(() => {});
    check('tap marker in iframe: the note window opens in the host panel',
        await headShadow(page, 'return !!root.querySelector(".ap-pop");'), true);

    await browser.close();
    server.close();
    process.stdout.write('\n' + pass + ' passed, ' + fail + ' failed, ' + (pass + fail) + ' checks\n');
    process.exit(fail ? 1 : 0);
};

run().then(() => {}, (e) => { console.error(e); server.close(); process.exit(1); });
