/* THE SRI CONTEXT READER, AND THE VALUE-BASED REWRITE INVARIANT.

   There are two served files now -- the full client and the companion
   annotepage-frame.js -- and they carry DIFFERENT sha384 digests. Two pieces of
   code reason about which digest describes which file:

     - check-sri.mjs READS the text around a digest to decide which file it must
       match (artifactAt, tools/sri-context.mjs);
     - release.mjs REWRITES each digest when the version bumps.

   The cheapest catastrophe in this project is a tag whose digest names the
   wrong file: the browser refuses the script, with nothing on the page and
   nothing in the logs. An independent review found that if the release had
   rewritten by the SAME reading the check uses, a misread would have been
   agreed on by both and shipped in silence.

   So the rule, guarded here:
     1. artifactAt classifies a digest's context correctly, including the hard
        case of both tags shown a few lines apart;
     2. release.mjs rewrites by VALUE (old bundle digest -> new bundle digest,
        old companion digest -> new companion digest) and does NOT import
        artifactAt -- so a misread in the check can only FAIL loudly, never pass
        a broken pin. This test fails if someone reintroduces heuristic rewriting.

   Node alone, so it rides in `npm run check`. */

import { readFileSync } from 'node:fs';
import { artifactAt } from './sri-context.mjs';

let pass = 0, fail = 0;
const ok = (name, cond) => { cond ? pass++ : (fail++, console.error('FAIL ' + name)); };
const at = (text, needle) => artifactAt(text, text.indexOf(needle));

/* -- 1. the classifier --
   The digest marker in these fixtures is a PLACEHDR token, not a real
   "sha384-..." string: this file is tracked, and check-sri scans every tracked
   file for digest-shaped strings -- a realistic fixture here would read as a
   stale digest and fail that check. artifactAt never looks at the digest value
   anyway, only at the filenames around its position, so a placeholder tests it
   exactly. */
const mainTag =
`<script src="https://cdn.jsdelivr.net/npm/annotepage-client@2.39.0-rc.1/dist/annotepage.js"
        integrity="PLACEHDR-MAIN"
        crossorigin="anonymous" defer></script>`;
const frameTag =
`<script src="https://cdn.jsdelivr.net/npm/annotepage-client@2.39.0-rc.1/dist/annotepage-frame.js"
        integrity="PLACEHDR-FRAME"
        crossorigin="anonymous" defer></script>`;

ok('a full-client tag reads as the bundle', at(mainTag, 'PLACEHDR-MAIN') === 'main');
ok('a companion tag reads as the companion', at(frameTag, 'PLACEHDR-FRAME') === 'frame');

const bothFrameFirst = frameTag + '\n\n' + mainTag;
ok('both shown, companion first: companion digest is companion', at(bothFrameFirst, 'PLACEHDR-FRAME') === 'frame');
ok('both shown, companion first: bundle digest is bundle', at(bothFrameFirst, 'PLACEHDR-MAIN') === 'main');

const bothMainFirst = mainTag + '\n\n' + frameTag;
ok('both shown, bundle first: bundle digest is bundle', at(bothMainFirst, 'PLACEHDR-MAIN') === 'main');
ok('both shown, bundle first: companion digest is companion', at(bothMainFirst, 'PLACEHDR-FRAME') === 'frame');

ok('the companion served-copy name reads as companion',
   at('docs/annotepage-client-frame-2.39.0-rc.1.js has PLACEHDR-FRAMESERVED pinned', 'PLACEHDR-FRAMESERVED') === 'frame');
ok('the bundle served-copy name reads as bundle',
   at('docs/annotepage-client-2.39.0-rc.1.js has PLACEHDR-MAINSERVED pinned', 'PLACEHDR-MAINSERVED') === 'main');
ok('a digest with no filename near it is the bundle',
   at('integrity="PLACEHDR-BARE" somewhere far from any name', 'PLACEHDR-BARE') === 'main');

/* -- 2. the rewrite invariant: release.mjs rewrites by value, not by guess -- */
const release = readFileSync(new URL('./release.mjs', import.meta.url), 'utf8');
ok('release.mjs does NOT import artifactAt (no heuristic rewriting)',
   !/import\s*\{[^}]*\bartifactAt\b[^}]*\}\s*from\s*['"]\.\/sri-context/.test(release)
   && !/\bartifactAt\s*\(/.test(release));
ok('release.mjs rewrites digests by value (rollDigest old->new)',
   /rollDigest/.test(release)
   && /frameDigestBefore/.test(release)
   && /replace\(\s*\/sha384[^,]*,\s*rollDigest\s*\)/.test(release));

if (fail) { console.error(`\n${fail} of ${pass + fail} checks failed`); process.exit(1); }
console.log(`sri-context: ${pass} checks pass (classifier + value-based rewrite invariant)`);
