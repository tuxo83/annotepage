/* Every SRI digest written anywhere must match the file that is actually
   shipped.

   This is the cheapest catastrophe in the project. The digest appears in the
   README that people copy from, and in the website. If it does not match the
   published bundle, the browser refuses the script -- for every visitor, with
   no message on the page and nothing in the server logs. The tool simply does
   not appear, and the site owner has no way to guess why.

   It goes stale on its own: any edit to a source file changes the bundle, and
   the digest written in prose does not follow. */

import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execSync } from 'node:child_process';
import { artifactAt } from './sri-context.mjs';

const BUNDLE = 'client/dist/annotepage.js';

if (!existsSync(BUNDLE)) {
    console.error(`missing ${BUNDLE} -- run "npm run build" in client/ first`);
    process.exit(1);
}

/* THE BUNDLE MUST HAVE BEEN BUILT FROM THIS package.json, and that is not a
   detail: the build stamps "Package version : x.y.z" into the file's own
   header, so a dist built before a version bump hashes DIFFERENTLY from the
   one the release will publish.

   It happened. 2.0.2 was built, then the version was bumped, then the digest
   of that stale build was written into both READMEs and into the site's
   locked tag -- and every check here passed, because they all compared it
   with the same stale file. What the CDN then served hashed to something
   else. A wrong digest is a silent failure: the browser refuses the script,
   nothing appears on the page and nothing appears in the logs.

   So the comparison is not "do the digests match the file", it is "does the
   file come from the version we are about to publish". */
const pkgVersion = JSON.parse(
    readFileSync('client/package.json', 'utf8')).version;
const bundleText = readFileSync(BUNDLE, 'utf8');
const stamped = bundleText.match(/Package version\s*:\s*([0-9A-Za-z.+-]+)/);
if (!stamped) {
    console.error(`${BUNDLE} carries no "Package version" line.`);
    console.error('The build writes one; a bundle without it was not built by it.');
    process.exit(1);
}
if (stamped[1] !== pkgVersion) {
    console.error(`${BUNDLE} was built at ${stamped[1]}, `
        + `client/package.json says ${pkgVersion}.`);
    console.error('Every digest below would be the digest of a file nobody will');
    console.error('ever serve. Run "npm run build" in client/ and copy them again.');
    process.exit(1);
}

const expected = 'sha384-' + createHash('sha384')
    .update(readFileSync(BUNDLE)).digest('base64');

/* THE COMPANION, annotepage-frame.js, carries a DIFFERENT digest -- it is a
   different subset of the same sources (the hands, loaded inside the sealed
   iframe). So "every digest must equal the bundle's" stops being true the day
   the companion ships: a frame tag's digest describes the frame file, not this
   one. Each digest below is therefore matched against the file it NAMES, told
   apart by the artifact token nearest to it. The companion is held to the same
   version guard as the bundle: a stale frame build hashes to a file nobody will
   serve, the same silent refusal. */
const FRAME_BUNDLE = 'client/dist/annotepage-frame.js';
let expectedFrame = null;
if (existsSync(FRAME_BUNDLE)) {
    const frameText = readFileSync(FRAME_BUNDLE, 'utf8');
    const frameStamped = frameText.match(/Package version\s*:\s*([0-9A-Za-z.+-]+)/);
    if (!frameStamped) {
        console.error(`${FRAME_BUNDLE} carries no "Package version" line.`);
        console.error('The build writes one; a bundle without it was not built by it.');
        process.exit(1);
    }
    if (frameStamped[1] !== pkgVersion) {
        console.error(`${FRAME_BUNDLE} was built at ${frameStamped[1]}, `
            + `client/package.json says ${pkgVersion}.`);
        console.error('Run "npm run build" in client/ and copy its digests again.');
        process.exit(1);
    }
    expectedFrame = 'sha384-' + createHash('sha384')
        .update(readFileSync(FRAME_BUNDLE)).digest('base64');
}

/* Which digest a line wants -- the companion's when the text around it names
   the companion, the bundle's otherwise (artifactAt, tools/sri-context.mjs).
   With no companion built there is nothing to tell apart. */
const expectedAround = (text, index) =>
    (expectedFrame && artifactAt(text, index) === 'frame') ? expectedFrame : expected;

/* Files are listed by git rather than walked, so an ignored build artefact or
   a stray copy never enters the comparison. --others is not optional: without
   it a file that is written but not yet committed is skipped, which is exactly
   the file most likely to carry a digest someone just pasted by hand. */
const files = execSync('git ls-files --cached --others --exclude-standard', { encoding: 'utf8' })
    .split('\n').filter(Boolean);

/* client/dist/HASHES.txt is a HISTORY -- one line per version, older ones kept
   on purpose so a digest found in an old page can still be identified. Only its
   first line describes the bundle that exists now. Sweeping the whole file would
   flag every past release and block every future one. */
const HISTORY = 'client/dist/HASHES.txt';
if (existsSync(HISTORY)) {
    const written = (readFileSync(HISTORY, 'utf8').split('\n')[0] || '')
        .match(/sha384-[A-Za-z0-9+/=]+/)?.[0];
    if (written !== expected) {
        console.error(`${HISTORY}:1  says ${String(written).slice(0, 24)}...`);
        console.error('Its first line must describe the bundle as it is now. Rebuild.');
        process.exit(1);
    }
    /* And the companion's line for this version, written right after the
       bundle's by the build. Its digest must describe the frame file as it is
       now, for the same reason the first line must describe the bundle. */
    if (expectedFrame) {
        const lines = readFileSync(HISTORY, 'utf8').split('\n');
        const frameLine = lines.find((l) => l.startsWith(pkgVersion + '  frame  '));
        const frameWritten = frameLine && frameLine.match(/sha384-[A-Za-z0-9+/=]+/)?.[0];
        if (frameWritten !== expectedFrame) {
            console.error(`${HISTORY}  the "${pkgVersion}  frame" line `
                + `${frameWritten ? 'says ' + frameWritten.slice(0, 24) + '...' : 'is missing'}`);
            console.error('It must describe the companion as it is now. Rebuild.');
            process.exit(1);
        }
    }
}

let wrong = 0, found = 0;
for (const file of files) {
    if (file === HISTORY) continue;
    let text;
    try { text = readFileSync(file, 'utf8'); } catch { continue; }
    for (const m of text.matchAll(/sha384-[A-Za-z0-9+/=]+/g)) {
        found++;
        const want = expectedAround(text, m.index);
        if (m[0] !== want) {
            const line = text.slice(0, m.index).split('\n').length;
            const which = want === expectedFrame ? ' (companion)' : '';
            console.error(`${file}:${line}  stale digest${which} ${m[0].slice(0, 24)}...`);
            wrong++;
        }
    }
}

/* The site serves the client itself, from docs/, under a versioned filename.
   That copy is what visitors actually load -- so if it drifts from the built
   bundle, every digest in the repository still agrees with the bundle and
   disagrees with the file being served. The page would look right and the
   script would be refused by every browser. Compare the bytes, not the name. */
/* The version in the filename may be a pre-release -- release.mjs writes
   docs/annotepage-client-2.35.0-rc.1.js on the `next` lane, exactly as it names
   the package -- so the enumeration has to admit the hyphen or the rc's served
   copy is never counted and the check fails for the candidate it should pass.
   Only the ENUMERATION widens: the bytes below are still compared whole. The
   version is anchored to a leading digit so `-frame-` copies (a letter after
   the prefix) stay out of this set and keep their own below. */
const served = files.filter(f => /^docs\/annotepage-client-\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?\.js$/.test(f));
for (const copy of served) {
    /* Tracked but gone from disk: exactly what a release looks like halfway
       through, once the previous version's file is removed and before the commit.
       Not an error -- it is simply not being served any more. */
    if (!existsSync(copy)) continue;
    if (!readFileSync(copy).equals(readFileSync(BUNDLE))) {
        console.error(`${copy} differs from ${BUNDLE}.`);
        console.error('It is the file the site actually serves. Copy the built bundle over it.');
        wrong++;
    }
}
const declared = JSON.parse(readFileSync('client/package.json', 'utf8')).version;
const wanted = `docs/annotepage-client-${declared}.js`;
if (!existsSync(wanted)) {
    console.error(`${wanted} is missing -- the site links to the DECLARED version.`);
    console.error('A release that bumped package.json and forgot the served copy');
    console.error('would otherwise pass this check.');
    wrong++;
} else if (!readFileSync(wanted).equals(readFileSync(BUNDLE))) {
    console.error(`${wanted} differs from ${BUNDLE}.`);
    wrong++;
}

/* THE COMPANION'S SERVED COPY, held to the same rule: the site serves
   annotepage-frame.js too, under a versioned name, and a page loading it inside
   its iframe checks it against a digest. If the served bytes drift from the
   frame bundle, that digest agrees with the bundle and disagrees with the file
   -- the companion is refused inside the iframe and the panel waits on a hand
   that never reports. Only when a companion is built: before it ships there is
   no served copy to want. */
if (expectedFrame) {
    const frameServed = files.filter(f => /^docs\/annotepage-client-frame-\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?\.js$/.test(f));
    for (const copy of frameServed) {
        if (!existsSync(copy)) continue;
        if (!readFileSync(copy).equals(readFileSync(FRAME_BUNDLE))) {
            console.error(`${copy} differs from ${FRAME_BUNDLE}.`);
            console.error('It is the companion the site actually serves. Copy the built one over it.');
            wrong++;
        }
    }
    const wantedFrame = `docs/annotepage-client-frame-${declared}.js`;
    if (!existsSync(wantedFrame)) {
        console.error(`${wantedFrame} is missing -- the site links to the DECLARED companion.`);
        wrong++;
    } else if (!readFileSync(wantedFrame).equals(readFileSync(FRAME_BUNDLE))) {
        console.error(`${wantedFrame} differs from ${FRAME_BUNDLE}.`);
        wrong++;
    }
}

if (!served.filter(existsSync).length) {
    console.error(`no docs/annotepage-client-<version>.js found -- the site links to one.`);
    wrong++;
}

/* AND THE ADDRESS BESIDE THE DIGEST NAMES THE SAME VERSION. Everything above
   asks "does this digest match the bundle" and nothing asked "does the file
   this tag actually fetches". Measured while this was written: README.md told
   readers to load annotepage-client-2.0.1.js -- which answers 404 -- with
   2.11.0's digest under it, and client/README.md named 2.5.0 twice. Three
   broken install tags, and every check in this file passed, because all three
   digests were right. A digest is half of a pin; the other half is the URL,
   and a pin whose halves disagree fails the way the FAQ describes: the browser
   refuses the script, the page says nothing, the logs say nothing.

   THE WINDOW AND NOT THE TAG. Matching `<script ...>` looked obvious and was
   wrong: client/README.md writes `https://<your-cdn>/...`, and the `>` in that
   placeholder ends the tag before the digest is reached -- so the two broken
   pins in that file went unseen by the first version of this check. What is
   read instead is the text AROUND each digest, which no placeholder can cut.

   Only a version written near a digest is checked. An address in prose, in a
   changelog, in an example of an older release, names what it names. */
let pins = 0;
/* AND THE VERSION THAT IS NOT WRITTEN NEXT TO ANYTHING. The install page holds
   it in a constant and builds the address by concatenation, so the window
   search below never sees it -- and the digest beside it can move without it.
   It did: the page handed out annotepage-client@2.11.0 with 2.14.1's digest,
   refused by every browser with nothing on the page and nothing in the logs,
   for as long as it was up. Anything calling itself CLIENT_VERSION names the
   released client, wherever it lives. */
for (const file of files) {
    let text;
    try { text = readFileSync(file, 'utf8'); } catch { continue; }
    for (const m of text.matchAll(/CLIENT_VERSION\s*=\s*'([\d]+\.[\d]+\.[\d]+)'/g)) {
        if (m[1] === pkgVersion) continue;
        const line = text.slice(0, m.index).split('\n').length;
        console.error(`${file}:${line}  CLIENT_VERSION is ${m[1]}, the released client is ${pkgVersion}.`);
        console.error('  Whatever this builds carries a digest that describes another file.');
        pins++;
    }
}

for (const file of files) {
    if (file === HISTORY) continue;
    let text;
    try { text = readFileSync(file, 'utf8'); } catch { continue; }
    for (const m of text.matchAll(/sha384-[A-Za-z0-9+/=]+/g)) {
        const around = text.slice(Math.max(0, m.index - 400), m.index + 400);
        for (const v of around.matchAll(/annotepage-client[-@]([\d]+\.[\d]+\.[\d]+)/g)) {
            if (v[1] === pkgVersion) continue;
            const line = text.slice(0, m.index).split('\n').length;
            console.error(`${file}:${line}  pinned tag names ${v[1]}, `
                + `the digest beside it is ${pkgVersion}'s.`);
            pins++;
        }
    }
}

if (pins) {
    console.error(`\n${pins} pin(s) name a version the digest does not describe.`);
    console.error('A browser fetches the URL and checks it against the digest:');
    console.error('they have to be the same release, or the script is refused in silence.');
    process.exit(1);
}

if (wrong) {
    console.error(`\nexpected ${expected}`);
    console.error(`${wrong} of ${found} digests do not match ${BUNDLE}.`);
    console.error('Rebuild the client, then copy the digest it prints.');
    process.exit(1);
}
console.log(`sri: ${found} digest(s), each pinned to ${pkgVersion}, and `
    + `${served.filter(existsSync).length} served copy, all matching ${BUNDLE}`
    + (expectedFrame ? ` (companion annotepage-frame.js checked too)` : ''));
