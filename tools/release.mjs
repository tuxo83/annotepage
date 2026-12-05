/* Prepares a release. It does not publish: pushing to main does, and that stays
   a deliberate act.

   What it does is the part nobody can do reliably by hand. Bumping the client
   touches ten files, the built bundle, the copy the website serves under a
   versioned name, and five SRI digests written out in prose. Miss one digest
   and the tool stops loading -- for everyone, with no message anywhere. That
   is not a mistake to leave to attention.

       node tools/release.mjs client 2.0.1
       node tools/release.mjs mcp 2.1.0
*/

import { readFileSync, writeFileSync, copyFileSync, rmSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';

const [pkg, version] = process.argv.slice(2);

/* A RELEASE CANDIDATE IS A VERSION TOO. `2.17.0-rc.1` goes out under npm's
   `next` tag, which the publish workflow derives from the `-`; the range every
   install uses keeps resolving to the last stable one, because semver ranges
   exclude pre-releases. And the client refuses to install an announced
   pre-release on anybody's site: its shape is three numbers and nothing
   around them. */
if (!['client', 'mcp'].includes(pkg)
    || !/^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/.test(version || '')) {
    console.error('usage: node tools/release.mjs <client|mcp> <x.y.z[-rc.N]>');
    process.exit(1);
}

const run = (cmd, args) => execFileSync(cmd, args, { encoding: 'utf8' });
const files = run('git', ['ls-files']).split('\n').filter(Boolean);

/* Refuse on a dirty tree. Half of this rewrites files in place; a failure
   halfway through must be recoverable with one git checkout, which it is not
   if there was already work in there. */
if (run('git', ['status', '--porcelain']).trim()) {
    console.error('the working tree is not clean. Commit or stash first:');
    console.error(run('git', ['status', '--short']));
    process.exit(1);
}

const manifestPath = `${pkg}/package.json`;
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const previous = manifest.version;

if (previous === version) {
    console.error(`${manifestPath} already declares ${version}. Nothing to do.`);
    process.exit(1);
}

manifest.version = version;
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
console.log(`  ${manifestPath}  ${previous} -> ${version}`);

/* WHAT THE SERVER TELLS THE ASSISTANTS' TOOL, the X-Annotepage-Mcp-Version
   header. Written with the release for the reason CLIENT_VERSION is: a number
   nobody writes stays behind, and a copy that hears an older one says nothing.
   A pre-release is not announced -- the header's shape is three numbers. */
if (pkg === 'mcp' && /^\d+\.\d+\.\d+$/.test(version)) {
    writeFileSync('server/webroot/MCP_VERSION', version + '\n');
    console.log('  server/webroot/MCP_VERSION');
}

if (pkg === 'client') {
    /* Read BEFORE rebuilding: afterwards the file describes the new bundle, and
       comparing it would be comparing the new digest with itself. BOTH old
       digests -- the bundle's (first line) and the companion's (the "<prev>
       frame" line) -- because the rewrite below replaces each by VALUE: a tag
       carrying the old bundle digest is a bundle tag, one carrying the old
       companion digest is a companion tag, and nothing has to be guessed from
       the words around it. That determinism is the point (see the rewrite). */
    const hashesBefore = existsSync('client/dist/HASHES.txt')
        ? readFileSync('client/dist/HASHES.txt', 'utf8').split('\n') : [];
    const digestBefore = (hashesBefore[0] || '').match(/sha384-[A-Za-z0-9+/=]+/)?.[0] || null;
    const frameDigestBefore = (hashesBefore.find((l) => l.startsWith(previous + '  frame  ')) || '')
        .match(/sha384-[A-Za-z0-9+/=]+/)?.[0] || null;

    /* The bundle carries the version, so it must be rebuilt BEFORE anything
       computes a digest from it. One build emits BOTH served files -- the full
       client and its companion annotepage-frame.js -- from the same sources. */
    run('node', ['client/tools/build.mjs']);
    const bundle = readFileSync('client/dist/annotepage.js');
    const digest = 'sha384-' + createHash('sha384').update(bundle).digest('base64');
    console.log(`  rebuilt  ${bundle.length} bytes  ${digest.slice(0, 22)}...`);

    /* THE COMPANION carries its own version and so its own digest -- a different
       subset of the same sources. It is pinned and served exactly like the
       bundle, so it is bumped exactly like it: one more digest to write, one
       more served copy to rename. */
    const frameBundle = readFileSync('client/dist/annotepage-frame.js');
    const frameDigest = 'sha384-' + createHash('sha384').update(frameBundle).digest('base64');
    console.log(`  rebuilt  companion ${frameBundle.length} bytes  ${frameDigest.slice(0, 22)}...`);

    /* THE REWRITE IS BY VALUE, NOT BY GUESS. A digest already in the tree is
       replaced by the new digest of THE SAME FILE: the old bundle digest
       becomes the new bundle digest, the old companion digest becomes the new
       companion one. Nothing is inferred from the words around a digest.

       This is deliberate, and it is the safety property: check-sri DOES read the
       words around a digest (artifactAt) to decide which file it should match,
       and if that reading were ever wrong AND the release had written by the
       same reading, the two would agree on the wrong answer and the browser
       would refuse the script in silence -- the project's cheapest catastrophe.
       By rewriting on the value instead, a misreading in check-sri can only make
       the CHECK fail loudly, never pass on a broken pin. A digest that matches
       neither old value is left untouched, and check-sri then flags it. */
    const rollDigest = (m) => m === digestBefore ? digest
        : (frameDigestBefore && m === frameDigestBefore) ? frameDigest
        : m;

    /* THE BROWSER PROOF, ON THE BUNDLE THAT IS ABOUT TO BE COPIED AND DIGESTED
       -- before anything else is written, so a refusal leaves only the version
       bump and the rebuild to undo.

       A REFUSAL AND NOT A WARNING. What it measures -- one tool per page across
       client-side navigation, a site whose observer removes it -- is invisible
       to `npm run check`, which has no document that navigates. A warning would
       scroll past between the lines below, and the push that follows publishes
       to every page that loads `@2`. "Could not run" refuses too: no browser
       is not evidence that nothing broke.

       THE ONE EXCEPTION, opt-in and loud: a machine that physically cannot run
       the proof -- no php, or a php without the relay's extensions -- and whose
       operator has set ANNOTEPAGE_RELEASE_SKIP_BROWSER_PROOF. There the release
       is PREPARED but the proof is left to .github/workflows/browser.yml, which
       runs the very same check on every push to main and next ("the copy nobody
       can skip") on a runner that has php. This tolerates only "could not run"
       (status 2): a proof that RAN AND FAILED (status 1) still stops the release
       here, override or no, because that is a regression and not a missing tool. */
    const skipProof = !!process.env.ANNOTEPAGE_RELEASE_SKIP_BROWSER_PROOF;
    console.log('  browser proof on the rebuilt bundle...');
    const proof = spawnSync(process.execPath,
        ['tools/check-navigation-browser.mjs', 'client/dist/annotepage.js', `client ${version}`],
        { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    if (proof.status !== 0) {
        process.stdout.write(proof.stdout || '');
        process.stderr.write(proof.stderr || (proof.error ? String(proof.error) + '\n' : ''));
        if (proof.status === 2 && skipProof) {
            console.error('\n  !! the browser proof COULD NOT RUN on this machine, and');
            console.error('  !! ANNOTEPAGE_RELEASE_SKIP_BROWSER_PROOF is set, so the release');
            console.error('  !! continues WITHOUT it. It is NOT skipped where it counts:');
            console.error('  !! .github/workflows/browser.yml runs it on the push to main/next.');
            console.error('  !! Do not set this on a machine that CAN run the proof.\n');
        } else {
            console.error(proof.status === 2
                ? '\nthe browser proof could not run, so this release stops here.'
                : '\nthe browser proof failed on the rebuilt bundle, so this release stops here.');
            console.error('The tree was clean when this started: `git checkout .` undoes the version bump.');
            process.exit(1);
        }
    } else {
        console.log(`  ${proof.stdout.trim().split('\n').pop()}`);
    }

    /* The website serves the client itself, under a name carrying the version.
       The name has to change: the old URL is cached for ten minutes and may sit
       in somebody's page for months, and both must keep working. */
    const older = `docs/annotepage-client-${previous}.js`;
    const newer = `docs/annotepage-client-${version}.js`;
    copyFileSync('client/dist/annotepage.js', newer);
    console.log(`  ${newer}`);
    if (existsSync(older)) {
        /* Removed on purpose: a page still pointing at the old URL carries the
           OLD digest, so it would break on a file that no longer matches it
           anyway. Leaving it would only delay the failure and hide its cause. */
        rmSync(older);
        console.log(`  removed  ${older}`);
    }

    /* The companion, served the same way, under a name carrying the version. */
    const olderFrame = `docs/annotepage-client-frame-${previous}.js`;
    const newerFrame = `docs/annotepage-client-frame-${version}.js`;
    copyFileSync('client/dist/annotepage-frame.js', newerFrame);
    console.log(`  ${newerFrame}`);
    if (existsSync(olderFrame)) {
        rmSync(olderFrame);
        console.log(`  removed  ${olderFrame}`);
    }

    /* Every written digest, and every URL naming the version. Prose included:
       these are the lines people copy. */
    let touched = 0;
    for (const file of [...files, newer, newerFrame]) {
        if (!/\.(md|html|txt|json|mjs|js)$/.test(file)) continue;
        /* Never rewrite a built file: client/dist/* and the served copies are
           bundles, not prose, and a digest or a version inside one is the file's
           own content, not a pin to update. */
        if (file.startsWith('client/dist/')
            || /^docs\/annotepage-client(-frame)?-[\d.]+\.js$/.test(file)) continue;
        let text;
        try { text = readFileSync(file, 'utf8'); } catch { continue; }
        const before = text;
        /* Each digest is rolled from its OLD value to the new one of the same
           file (rollDigest): the bundle's to the bundle's, the companion's to
           the companion's. A blind global replace would stamp the bundle's
           digest onto a companion tag and break it in silence. */
        text = text.replace(/sha384-[A-Za-z0-9+/=]+/g, rollDigest);
        text = text.split(`annotepage-client-frame-${previous}.js`)
                   .join(`annotepage-client-frame-${version}.js`);
        text = text.split(`annotepage-client-${previous}.js`)
                   .join(`annotepage-client-${version}.js`);
        text = text.split(`annotepage-client@${previous}`)
                   .join(`annotepage-client@${version}`);
        /* AND THE VERSION THAT IS NOT NEXT TO A NAME. The install page builds
           its pinned tag by concatenation -- `annotepage-client@' + VERSION` --
           so neither of the two replacements above ever touched it, and the
           digest beside it moved without it. Measured: the page handed out
           2.11.0 with 2.14.1's digest, which every browser refuses in silence.
           The constant is rewritten by name. */
        text = text.replace(
            /(var CLIENT_VERSION\s*=\s*')[\d]+\.[\d]+\.[\d]+(')/g,
            `$1${version}$2`);
        if (text !== before) { writeFileSync(file, text); touched++; console.log(`  ${file}`); }
    }
    /* AND WHAT THE SERVER TELLS ITS CLIENTS. server/webroot/CLIENT_VERSION is
       the version a server ANNOUNCES on every `list`, and it is how a client
       served by a CDN learns that a newer one exists. Nothing wrote it: it said
       2.2.0 while the client was 2.14.1, so the mechanism had been inert for
       twelve minor versions -- a client compares three numbers, sees an older
       one, and stays silent. It is written here, with everything else.

       A pre-release is NOT announced, mirroring MCP_VERSION above: the file's
       shape is three numbers, the client refuses an announced pre-release on
       anybody's site, and the candidate on the `next` lane must leave the
       announcement sitting on the last stable release. */
    if (pkg === 'client' && /^\d+\.\d+\.\d+$/.test(version)) {
        const announced = 'server/webroot/CLIENT_VERSION';
        writeFileSync(announced, version + '\n');
        console.log(`  ${announced}`);
    }

    console.log(`  ${touched} file(s) carried the digest or the version`);
    if (digestBefore === digest) {
        console.log('  note: the bundle is byte-identical to the previous version.');
        console.log('  Nothing in the published file changed; only the version did.');
    }
}

console.log('\nNow, and only if the checks pass:\n');
console.log('  npm run check');
console.log(`  git commit -am "Release ${pkg} ${version}" && git push`);
console.log('\nThe push publishes: the workflow asks the registry whether this');
console.log('version is online, and publishes the one that is not. Nothing here');
console.log('has gone out.');
