/* ============================================================================
   build.mjs -- ASSEMBLES THE SERVED FILE, AND PRINTS ITS DIGEST.

   No dependency: no bundler, no minifier, no plugin. Building consists of
   putting SECTIONS -- not modules -- end to end inside a single anonymous
   function, exactly as the original tool held in one file. They therefore
   share one scope: that is what makes it possible to port the client without
   rewriting it as modules.

   WHY NO MINIFICATION: it would need a dependency, hence one more supply
   chain to watch -- and that is precisely the main risk of this architecture
   (the file goes to a CDN, into somebody else's page). The file stays
   readable, compresses very well in transport, and an SRI digest is checked
   against something one can read.

   The sha384 DIGEST is printed at the end, with the complete tag to paste. It
   is also appended to dist/HASHES.txt, one line per version: that is the file
   published alongside the package.
   ============================================================================ */

import { createHash } from 'node:crypto';
import { labelsScript } from './labels-script.mjs';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const SRC = join(ROOT, 'src');
const DIST = join(ROOT, 'dist');

/* --out <file>: THE BUNDLE ALONE, WRITTEN SOMEWHERE ELSE. For a check that
   needs the bundle of the working tree without touching dist/. The other
   checks read dist/annotepage.js, and HASHES.txt is what gets published: a
   check that rewrote either would change what the next one measures, and a
   restore after the fact is skipped by the one run that crashes. So with
   --out, that file is the only thing written -- no HASHES.txt line, no
   labels/fr.js. The bytes are the same as a normal build's. */
const outAt = process.argv.indexOf('--out');
const OUT = outAt === -1 ? null : process.argv[outAt + 1];
if (outAt !== -1 && !OUT) {
    console.error('usage: node client/tools/build.mjs [--frame] [--out <file>]');
    process.exit(1);
}

/* The order is the table of contents of the generated file. It is not
   alphabetical by accident: the numbers ARE the order, so that an addition
   cannot slip into the middle without anyone noticing. */
const SECTIONS = [
    '00-preamble.js',
    '10-utils.js',
    '15-labels.js',
    '20-crypto.js',
    '30-state.js',
    '40-api.js',
    '50-anchors.js',
    '55-bridge.js',
    '57-shell.js',
    '58-hands.js',
    '60-ui.js',
    '70-setup.js',
    '80-upgrade.js',
    '85-pages.js',
    '90-boot.js'
];

const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
const VERSION = pkg.version;

/* The FORMAT number is the one in FORMAT.md. It does not follow the package
   version and must never follow it: a fix in the client is not a change of
   format, and a change of format cannot be deduced from a package number. */
const FORMAT = 2;

const styles = readFileSync(join(SRC, 'styles.css'), 'utf8');

const indent = (text) => text
    .split('\n')
    .map((l) => (l.trim() === '' ? '' : '    ' + l))
    .join('\n');

const header = [
    '/* ============================================================================',
    '   annotepage -- the annotation layer, browser side.',
    '',
    '   Package version : ' + VERSION,
    '   Format version  : ' + FORMAT + '   (see FORMAT.md)',
    '   Licence : ' + pkg.license,
    '',
    '   GENERATED FILE -- do not edit it by hand. The sources are in src/, and',
    '   "npm run build" remakes this file. A fix made here would be lost at the',
    '   next build, and the published SRI digest would no longer match anything.',
    '   ============================================================================ */',
    ''
].join('\n');

/* --frame: THE COMPANION FILE, annotepage-frame.js. It is built from the SAME
   sources -- no mechanism is doubled -- but a DIFFERENT subset of them: the
   page-touching half and the few it leans on, booted as the 'hands' (ROLE,
   05-hands-preamble). It is loaded inside the sealed iframe the host wants
   annotated, speaks to the head over postMessage (55-bridge), and never asks a
   server or reads a key -- it cannot. The full tool (annotepage.js) is
   unchanged by its existence; this flag just selects the other list. */
const FRAME = process.argv.indexOf('--frame') !== -1;

/* The order is the table of contents of the generated file. It is not
   alphabetical by accident: the numbers ARE the order. The frame list is a
   strict subset of the same files -- no 00-preamble (no config), no crypto, no
   api, no 60-ui head, no setup/upgrade/pages/boot -- plus the two it owns: the
   hands' preamble and the hands' boot. */
const FRAME_SECTIONS = [
    '05-hands-preamble.js',
    '10-utils.js',
    '15-labels.js',
    '30-state.js',
    '50-anchors.js',
    '55-bridge.js',
    '57-shell.js',
    '58-hands.js',
    '59-hands-boot.js'
];

const assemble = (sections) => {
    const body = sections
        .map((name) => {
            const raw = readFileSync(join(SRC, name), 'utf8').replace(/\s*$/, '');
            return indent('/* ==== ' + name + ' ==== */\n\n' + raw);
        })
        .join('\n\n');

    return [
        header,
        '(function () {',
        '    \'use strict\';',
        '',
        '    /* Injected by the build: they come from package.json and from',
        '       src/styles.css, so that no value is written in two places and can',
        '       therefore diverge. */',
        '    const TOOL_VERSION = ' + JSON.stringify(VERSION) + ';',
        '    const FORMAT = ' + FORMAT + ';',
        '    const STYLES = ' + JSON.stringify(styles) + ';',
        '',
        body,
        '}());',
        ''
    ].join('\n');
};

/* Assemble a subset, write it to `target`, and return the bytes and the digest.
   The digest is computed on the BYTES WRITTEN, never on the string in memory:
   it is the served file that the browser will check, and only it. */
const emit = (sections, target) => {
    const file = assemble(sections);
    if (!existsSync(dirname(target))) mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, file, 'utf8');
    const bytes = readFileSync(target);
    const digest = 'sha384-' + createHash('sha384').update(bytes).digest('base64');
    return { target, bytes, digest };
};

/* The paste-ready tag. The full client carries a server and a project; the
   companion carries neither -- it is loaded inside the iframe the host wants
   annotated, speaks only to the head over postMessage, and asks no server. So
   the two tags differ in more than a filename, and each is printed with its own
   file so neither is copied for the other. */
const tagFor = (leaf, digest) => leaf === 'annotepage-frame.js'
    ? [
        '<!-- inside the annotated iframe, NOT in the host page -->',
        '<script src="https://<your-cdn>/annotepage-client@' + VERSION + '/dist/annotepage-frame.js"',
        '        integrity="' + digest + '"',
        '        crossorigin="anonymous"',
        '        defer></' + 'script>'
    ].join('\n')
    : [
        '<script src="https://<your-cdn>/annotepage-client@' + VERSION + '/dist/annotepage.js"',
        '        integrity="' + digest + '"',
        '        crossorigin="anonymous"',
        '        data-server="https://<your-server>/annotepage/api.php"',
        '        data-project="<22 characters>"',
        '        defer></' + 'script>'
    ].join('\n');

const report = (label, built, leaf) => label + ' ' + VERSION + ' -- format ' + FORMAT + '\n'
    + '  ' + built.target + '\n'
    + '  ' + built.bytes.length + ' bytes\n'
    + '  ' + built.digest + '\n\n'
    + tagFor(leaf, built.digest) + '\n';

/* --out <file>: ONE artifact (the frame subset with --frame, else the full
   client), written there and nothing else -- no HASHES line, no labels. For a
   check that needs the bundle of the working tree without touching dist/. */
if (OUT) {
    const sections = FRAME ? FRAME_SECTIONS : SECTIONS;
    const built = emit(sections, resolve(OUT));
    process.stdout.write(report(FRAME ? 'annotepage-frame' : 'annotepage-client',
        built, FRAME ? 'annotepage-frame.js' : 'annotepage.js'));
    process.exit(0);
}

/* THE NORMAL BUILD -- BOTH SERVED FILES, from the SAME sources. The full tool
   and its companion are two subsets of one src/, never two codebases; building
   them together is what keeps them from drifting. The full client is first: it
   is what HASHES.txt's first line must describe (check-sri reads that line as
   the current bundle), and the companion follows it. */
const main = emit(SECTIONS, join(DIST, 'annotepage.js'));
const frame = emit(FRAME_SECTIONS, join(DIST, 'annotepage-frame.js'));

/* THE FRENCH SET, AS A FILE THE TAG CAN LOAD -- see labels-script.mjs. */
const frJson = readFileSync(join(ROOT, 'labels', 'fr.json'), 'utf8');
writeFileSync(join(ROOT, 'labels', 'fr.js'), labelsScript(frJson, 'fr'), 'utf8');

/* HASHES.txt is the published history, one version per pair of lines: the full
   client, then its companion marked `frame`. The full line stays first so the
   history check that reads only the first line still finds the bundle that
   exists now. Older versions keep their lines, so a digest found in an old page
   can still be identified. */
const log = join(DIST, 'HASHES.txt');
const previous = existsSync(log) ? readFileSync(log, 'utf8').split('\n') : [];
const kept = previous.filter((l) => l.trim() !== '' && l.indexOf(VERSION + '  ') !== 0);
writeFileSync(log,
    [VERSION + '  ' + main.digest + '  ' + main.bytes.length + ' bytes',
     VERSION + '  frame  ' + frame.digest + '  ' + frame.bytes.length + ' bytes']
        .concat(kept).join('\n') + '\n',
    'utf8');

process.stdout.write(
    report('annotepage-client', main, 'annotepage.js') + '\n'
    + report('annotepage-frame', frame, 'annotepage-frame.js'));
