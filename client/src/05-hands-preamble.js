/* ============================================================================
   05-hands-preamble.js -- THE HANDS' PREAMBLE (frame build only).

   This file is in annotepage-frame.js and NOWHERE else: the full tool has
   00-preamble, which reads a tag, adopts a project, derives keys and decides a
   role. The hands have none of that to do. Loaded inside a sealed iframe
   (sandbox allow-scripts, no allow-same-origin), they cannot reach a network,
   a store or the host; they only touch the page they are in, on the head's word.

   So this is 00-preamble reduced to the handful of names the page-touching half
   and the shared shell mention. ROLE is fixed to 'hands'; there is no container
   (that is a host-page idea); and the host-page robustness that keeps the host
   attached across a framework's body swap (watchHost, 85-pages) is the head's,
   not wired here. Everything else a note needs -- the server, the key, the
   decryption, the panel -- is the head's, in the host page.
   ============================================================================ */

const ROLE = 'hands';

/* No container inside the iframe: the overlay fills this document's viewport,
   as the floating tool always has. buildHost (57-shell) reads these at build
   time of the host, so they are values, not lazy. */
const CONTAINER_EL = null;
const CONTAINER_SELECTOR = '';

/* Which setting named a zone: never asked here in a way that reaches this (the
   hands' zoneSource and judgeZone take their 'hands' branch), but the names
   must exist so the non-hands branches are not free variables. The zone the
   hands actually use is the one the head sends with pick:on (handsZone). */
const script = null;
const ZONE_DECLARED = false;
const ZONE_SELECTOR = '';

/* THE SAME CAPS THE FULL TOOL USES (00-preamble), and they must be the same:
   the hands compute a note's anchor -- cssPath, fingerprintOf, excerptOf
   (50-anchors) -- and send it to the head to store. A different cap here would
   file a remark the full tool anchors one way and the frame tool another. */
const MAX_SELECTOR = 500;
const MAX_FINGERPRINT = 255;
const MAX_EXCERPT = 160;

/* The hands speak to the console of the document they are in -- the iframe's.
   It is prefixed so that a line read in the browser's console is clearly the
   frame half talking, not the head. */
const complain = (line) => {
    try {
        if (window.console && typeof console.warn === 'function') {
            console.warn('annotepage (frame): ' + line);
        }
    } catch (e) {
        /* A console that throws is not a reason to fall over. */
    }
};

/* Keeping the host attached across a body swap is the head's robustness
   (85-pages). A page shown for annotation in an iframe is content, not an app
   swapping its own body; if that is ever wanted here, it is wired then. Stubbed
   so buildHost can call it unconditionally. */
const watchHost = () => {};
const unwatchHost = () => {};
