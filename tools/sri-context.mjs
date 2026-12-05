/* WHICH ARTIFACT A DIGEST (OR A PINNED URL) DESCRIBES, read from the text
   around it.

   The full client (annotepage.js) and its companion (annotepage-frame.js) are
   two subsets of the same sources, so they carry DIFFERENT sha384 digests. A
   line that writes a digest names the file it pins, by filename: a companion
   line names annotepage-frame.js (in a CDN path, `.../dist/annotepage-frame.js`)
   or annotepage-client-frame-<version>.js (the served copy); everything else is
   the full bundle.

   The NEAREST such filename token wins -- not merely one present in the window.
   A page that shows both install tags a few lines apart would otherwise read
   the companion's name next to the bundle's digest and call a correct digest
   stale; nearest-token reads each digest against the file it actually pins.

   Shared by check-sri.mjs, which COMPARES each digest with the file it names,
   and release.mjs, which REWRITES each digest to the file it names. The two must
   read a line the same way or a release would write a digest the check then
   rejects -- so the reading lives here once, not copied into both. */

export const FRAME_TOKEN = /annotepage(-client)?-frame[-.]/g;

/* The full bundle's names: the CDN pin `annotepage-client@`, the bundle leaf
   `annotepage.js` (which never occurs inside `annotepage-frame.js` -- there the
   leaf is preceded by `-frame`), and the served copy `annotepage-client-<digit>`.
   Deliberately NOT a bare `annotepage`, which both names share. */
export const MAIN_TOKEN = /annotepage(-client@|\.js|-client-[\d])/g;

const nearest = (re, win, here) => {
    let best = -1;
    for (const m of win.matchAll(re)) {
        const d = Math.abs(m.index - here);
        if (best === -1 || d < best) best = d;
    }
    return best;
};

/* 'frame' or 'main'. With no companion token anywhere near, it is the bundle:
   the overwhelming common case, and the answer the whole project gave before a
   companion existed. */
export const artifactAt = (text, index) => {
    const start = Math.max(0, index - 400);
    const win = text.slice(start, index + 400);
    const here = index - start;
    const frameAt = nearest(FRAME_TOKEN, win, here);
    const mainAt = nearest(MAIN_TOKEN, win, here);
    if (frameAt !== -1 && (mainAt === -1 || frameAt <= mainAt)) return 'frame';
    return 'main';
};
