/* THE TWO LANES ARE REAL, AND THIS IS WHAT KEEPS THEM REAL.

   The owner's complaint: two branches that pointed at the same place, so
   publishing anything on either one updated the production npm tag. The fix is
   a pre-release lane -- `next` carries x.y.z-<pre> to npm's `next` tag, `main`
   carries stable x.y.z to `latest` -- and three tools plus the publish workflow
   had to learn the difference. This test holds that difference in place:

     1. version-lanes.mjs: a PACKAGE version may carry a pre-release suffix, an
        ANNOUNCED file and the server VERSION may not, and an announced file is
        held equal to the package ONLY when the package is stable -- a
        pre-release in flight legitimately keeps the announcement on the last
        stable, which the candidate version does not reveal. This is exercised
        against real fixtures, INCLUDING a candidate for the NEXT release
        (2.36.0-rc.1 while 2.35.0 is announced), the case that a naive
        "compare to the candidate's base" gets wrong.
     2. check-sri.mjs enumerates the served copy by a regex that now admits the
        pre-release filename release.mjs actually writes, in both the full
        client and the -frame- companion, WITHOUT letting a companion name leak
        into the full-client set.
     3. release.mjs guards the announced-file writes with a strict x.y.z test.
     4. publish.yml enforces the branch<->tag contract in BOTH directions.

   The regexes and the announced-file rule are IMPORTED from the modules under
   test or read out of the files under test, never retyped, so a change there
   that this file does not expect fails here rather than drifting away unseen.
   No digest-shaped string appears anywhere in this file on purpose -- check-sri
   scans every tracked file, and a realistic `sha384` + hyphen + base64 here
   would read as a stale digest and fail it. Node alone, so it rides in
   `npm run check`. */

import { readFileSync } from 'node:fs';
import { STRICT, PACKAGE, classifyAnnounced } from './version-lanes.mjs';

let pass = 0, fail = 0;
const ok = (name, cond) => { cond ? pass++ : (fail++, console.error('FAIL ' + name)); };

const versionsSrc = readFileSync(new URL('./check-versions.mjs', import.meta.url), 'utf8');
const sriSrc      = readFileSync(new URL('./check-sri.mjs', import.meta.url), 'utf8');
const releaseSrc  = readFileSync(new URL('./release.mjs', import.meta.url), 'utf8');
const publishSrc  = readFileSync(new URL('../.github/workflows/publish.yml', import.meta.url), 'utf8');

/* -- 1. version shapes: PACKAGE accepts a pre-release, STRICT does not -- */
ok('a client/mcp PACKAGE version 2.36.0-rc.1 is accepted', PACKAGE.test('2.36.0-rc.1'));
ok('a plain PACKAGE version 2.35.0 is accepted',           PACKAGE.test('2.35.0'));
ok('a malformed PACKAGE version is rejected',              !PACKAGE.test('2.35'));

ok('an announced/server value 2.36.0-rc.1 is REJECTED (strict)', !STRICT.test('2.36.0-rc.1'));
ok('an announced/server value 2.35.0 is accepted (strict)',       STRICT.test('2.35.0'));
ok('a build-ish pre-release tail is still rejected strict',      !STRICT.test('2.35.0-rc.1.2'));

/* -- 1b. the announced-file rule, the one the reviewer caught -- */
ok('stable package: an announced file that matches is OK',
   classifyAnnounced('2.35.0', '2.35.0') === 'ok');
ok('stable package: an announced file that LIES is a mismatch',
   classifyAnnounced('2.35.0', '2.36.0') === 'stable-mismatch');
ok('PRE-RELEASE for the NEXT version: the announced last-stable is OK (the bug)',
   classifyAnnounced('2.35.0', '2.36.0-rc.1') === 'ok');
ok('pre-release sharing the base: the announced last-stable is OK',
   classifyAnnounced('2.35.0', '2.35.0-rc.1') === 'ok');
ok('an announced file that is itself a pre-release is bad-shape',
   classifyAnnounced('2.35.0-rc.1', '2.35.0') === 'bad-shape');

/* and the check actually routes through that rule for BOTH announced files */
ok('check-versions imports the lane rule from version-lanes.mjs',
   /from '\.\/version-lanes\.mjs'/.test(versionsSrc));
ok('check-versions classifies CLIENT_VERSION against the package version',
   /classifyAnnounced\(announced, released\)/.test(versionsSrc));
ok('check-versions classifies MCP_VERSION against the package version',
   /classifyAnnounced\(announcedMcp, releasedMcp\)/.test(versionsSrc));
ok('check-versions keeps the server VERSION on the strict shape',
   /label === 'server VERSION'[\s\S]*?STRICT\.test\(value\)/.test(versionsSrc));

/* -- 2. check-sri: served-copy enumeration admits the pre-release name,
         and the full-client set never swallows a companion -- */
const filterRegex = (src, name) => {
    const m = src.match(new RegExp('const ' + name + ' = files\\.filter\\(f => \\/(.+?)\\/\\.test\\(f\\)\\);'));
    if (!m) { console.error(`cannot find served-copy regex "${name}" in check-sri.mjs`); process.exit(1); }
    return new RegExp(m[1]);
};
const served      = filterRegex(sriSrc, 'served');
const frameServed = filterRegex(sriSrc, 'frameServed');

ok('served accepts the plain full-client copy',
   served.test('docs/annotepage-client-2.38.0-rc.1.js'));
ok('served accepts the pre-release full-client copy',
   served.test('docs/annotepage-client-2.36.0-rc.1.js'));
ok('served does NOT swallow a companion copy',
   !served.test('docs/annotepage-client-frame-2.38.0-rc.1.js'));
ok('served does NOT swallow a pre-release companion copy',
   !served.test('docs/annotepage-client-frame-2.36.0-rc.1.js'));

ok('frameServed accepts the plain companion copy',
   frameServed.test('docs/annotepage-client-frame-2.38.0-rc.1.js'));
ok('frameServed accepts the pre-release companion copy',
   frameServed.test('docs/annotepage-client-frame-2.36.0-rc.1.js'));
ok('frameServed does NOT match a full-client copy',
   !frameServed.test('docs/annotepage-client-2.38.0-rc.1.js'));

/* -- 3. release.mjs guards the announced file the same way for both packages -- */
ok('release.mjs guards CLIENT_VERSION with a strict x.y.z test',
   /if \(pkg === 'client' && \/\^\\d\+\\\.\\d\+\\\.\\d\+\$\/\.test\(version\)\) \{/.test(releaseSrc));
ok('release.mjs guards MCP_VERSION with a strict x.y.z test (unchanged)',
   /if \(pkg === 'mcp' && \/\^\\d\+\\\.\\d\+\\\.\\d\+\$\/\.test\(version\)\) \{/.test(releaseSrc));

/* -- 4. publish.yml enforces the branch<->tag contract in BOTH directions -- */
ok('publish.yml has a main-branch guard',  /refs\/heads\/main\)/.test(publishSrc));
ok('publish.yml has a next-branch guard',  /refs\/heads\/next\)/.test(publishSrc));
ok('publish.yml REFUSES a pre-release on main',
   /refs\/heads\/main\)[\s\S]*?\*-\*\)[\s\S]*?is a pre-release[\s\S]*?exit 1/.test(publishSrc));
ok('publish.yml REFUSES a stable release on next',
   /refs\/heads\/next\)[\s\S]*?is a stable release[\s\S]*?exit 1/.test(publishSrc));
ok('publish.yml ACCEPTS a pre-release on next (the *-* arm is a no-op)',
   /refs\/heads\/next\)[\s\S]*?\*-\*\) :/.test(publishSrc));

if (fail) { console.error(`\n${fail} of ${pass + fail} checks failed`); process.exit(1); }
console.log(`release-lanes: ${pass} checks pass (version shapes, announced-file rule, served-copy enumeration, branch<->tag guard)`);
