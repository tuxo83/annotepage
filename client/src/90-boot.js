/* -- 20. Reading the notes ----------------------------------------------- */

const redraw = () => {
    if (!ui) return;
    /* In head/frame mode the anchoring and the markers belong to the hands, in
       the iframe: the head sends them the dataset and draws only its panel. The
       hands' `anchored` reply then fills the orphan section (headAnchored). In
       'full' the head is also the hands, and does all three right here. */
    if (ROLE === 'head') {
        sendMarkers();
        drawPanel();
        return;
    }
    anchor();
    drawPanel();
    drawMarkers();
};

/* A LIST BELONGS TO THE PAGE IT WAS ASKED FOR. The tool now outlives its
   first page (85-pages), so an answer can land after the reader has moved on:
   a slow list, or a reply sent just before Back. Applied, it would put the
   notes of the page that left on the page that came -- the very defect being
   fixed -- so the index is remembered at the question and compared at the
   answer, twice, since decrypting takes a turn of its own. No index at all is
   the gap while the next one is computed: nothing is asked then. */
const reload = () => {
    const index = PAGE_INDEX;
    if (!index) return Promise.resolve(null);
    return call('list').then((r) => {
        if (index !== PAGE_INDEX) return null;
        if (!r.ok) {
            // The tool is already in place: we no longer keep quiet. The
            // notes already on screen stay, with the warning that they may
            // be incomplete.
            const failure = failureFrom(r, 'error.title_read');
            failure.detail = failure.detail + '\n' + T('error.partial_read');
            currentFailure = failure;
            redraw();
            return null;
        }
        totals = readTotals(r.data);
        retention = readRetention(r.data);
        expired = readExpired(r.data);
        serverWide = readServerTotals(r.data);
        world = readWorld(r.data);
        return readList(r.data).then((read) => {
            if (index !== PAGE_INDEX) return null;
            notes = read;
            /* Decide what is "new" against what the reader last saw, BEFORE the
               draw -- the list rows and the badges read the flag it sets. */
            markNewness(notes);
            currentFailure = null;
            redraw();
            return null;
        });
    });
};

/* -- 21. Startup ----------------------------------------------------------
   The order matters: we ask the API BEFORE touching the DOM. If it does not
   answer what it should, the site never saw anything go by.

   One exception, accepted: the setup and key-pasting screens, which CANNOT
   ask the API -- without a key there is no page index to give it. They are
   declared (data-setup) or asked for by a tag that already carries a
   project: either way, somebody put that tag here on purpose. */

let labelsLoaded = false;

/**
 * The labels this page speaks, fetched if there is a file to fetch.
 *
 * WHICH FILE IS NOT DECIDED HERE: labelsFileFor (80-upgrade) holds the order
 * -- a file declared on the tag, failing that the set this package ships for
 * the language the page declares, failing that nothing at all. No URL means
 * no request and no <script>, which is how a language nobody ships costs a
 * visitor exactly nothing.
 *
 * A FAILURE IS SILENT, and it has to be: the file is not there, the CDN is
 * down, what arrives is not a label set -- in every one of those cases
 * window.Annotepage.labels is simply never written, T() falls back on the
 * English set (10-utils), and the panel opens in English. A host page is
 * never broken over a translation.
 *
 * No integrity attribute, deliberately: this address is not a pinned version
 * -- it follows whatever the tag pinned -- and there is no digest to write
 * for a range. A policy that already allows the client's own CDN in
 * script-src allows this, because it is that same CDN.
 */
const loadLabels = () => {
    const url = labelsFileFor(LOCAL_LABELS_URL, SCRIPT_SRC, pageLanguage());
    if (!url || labelsLoaded || !root) return Promise.resolve();
    labelsLoaded = true;
    return new Promise((resolve) => {
        const s = document.createElement('script');
        s.src = url;
        s.addEventListener('load', () => resolve(true));
        s.addEventListener('error', () => resolve(false));
        // INSIDE THE SHADOW ROOT, and not in <head> or <body>: a script
        // inserted into a shadow root runs like any other -- it is connected
        // to the document -- but it appears neither in
        // document.querySelectorAll('script') nor in the page's node count.
        // The only node the site receives stays the host element, and that
        // is checkable: +1 element, not +2.
        root.appendChild(s);
    });
};

/**
 * The tool leaves the page, and leaves NOTHING behind.
 *
 * Removing the host element is not enough on its own and never was: in
 * annotation mode the listeners sit on `document` and on `window`, not on the
 * host, and a repeating timer is running. Dropping the element would leave
 * them hovering, clicking and measuring a layer that no longer exists. That
 * did not show while withdrawal only ever happened before anything was built;
 * it does the moment a copy withdraws in favour of a newer one (80-upgrade).
 *
 * leaveMode() is the one place that knows the whole list, and it is called
 * rather than copied: two lists drift, and the one that drifts is the one
 * nobody runs.
 */
const withdraw = () => {
    if (ui && mode) leaveMode();
    if (host) host.remove();
    // The watch that puts the host back (85-pages) goes with it, or the next
    // body swap would find nothing to restore and keep observing for ever.
    unwatchHost();
    host = null;
    root = null;
    ui = null;
};

/* box.annotepage.destroy(): take the tool down and GIVE THE DOCUMENT BACK.
   withdraw() already drops everything this copy holds -- the element, the
   annotation-mode listeners, the repeating timer, the host watcher. Clearing
   the slot is the rest: the page listeners installed once per document go quiet
   with it (they read the slot when they fire, 85-pages), and a later boot -- a
   new tag, or configure() -- can claim the document again. Idempotent: a second
   call withdraws nothing and clears an already-clear slot. */
const teardown = () => {
    // A boot still on the network belongs to the tool that is leaving.
    bootRun += 1;
    withdraw();
    // In frame mode the head holds one window listener for the iframe; in
    // 'full' there is none and this does nothing.
    bridgeStop();
    slotOf(document).copy = null;
};

/* box.annotepage.configure(options): point the RUNNING tool at another page,
   version, project (key) or iframe (frame), without the host reloading the
   whole script -- for a single-page app that opens one document after another
   in the same window. Only the fields given change; the rest stays. Returns a
   promise that settles when the change has taken, so the caller can await it.

   Two kinds of change, and the second is why the whole boot was made callable
   again (start returns its promise):

     - a LABEL: `version` restamps and redraws; `page` re-lists for the new page
       through the very path a router's pushState takes. Nothing is torn down.

     - a STRUCTURE: `key` (another project, its own identity and keys) or `frame`
       (another iframe, its own bridge) RE-BOOTS -- withdraw, re-point, start
       again. One call re-boots once and carries any page/version with it, so
       switching document is a single rebuild.

   A call that cannot be honoured in full changes NOTHING (half a configuration
   is the very defect being avoided): every field is checked before any is
   applied. */
const reconfigure = (options) => {
    const opts = (options && typeof options === 'object') ? options : {};

    // -- Check first, apply nothing yet. --
    if ('key' in opts && !keyFromText(String(opts.key))) {
        return Promise.reject(new Error('annotepage.configure: "key" is not a key.'));
    }
    if ('frame' in opts && !(opts.frame && opts.frame.nodeType === 1
            && opts.frame.tagName === 'IFRAME')) {
        return Promise.reject(new Error(
            'annotepage.configure: "frame" must be an <iframe> element.'));
    }
    if ('page' in opts && pageProblem(String(opts.page), '')) {
        return Promise.reject(new Error(
            'annotepage.configure: "page" is not a page path (a single leading '
            + 'slash, no "..", ' + MAX_PAGE + ' characters at most).'));
    }

    // -- Apply the labels. --
    if ('version' in opts) SITE_VERSION = String(opts.version);
    if ('page' in opts) {
        DECLARED_PAGE = String(opts.page);
        PAGE_PATH = pagePath();
    }

    // -- A structural change re-boots. One rebuild carries the page/version set
    //    just above (start() reads the declared page and stamps the version). --
    if ('frame' in opts || 'key' in opts) {
        if ('frame' in opts) {
            /* Tell the hands in the OLD iframe to stop, in case the host keeps
               it around; if it has already removed it, the word falls into a
               gone window and bridgeSend does nothing (55-bridge). Then the one
               window listener goes, so the new bridge can pin to the new iframe
               rather than keep rejecting it as the wrong source. */
            bridgeSend('stop');
            bridgeStop();
            FRAME_EL = opts.frame;
            ROLE = 'head';
        }
        if ('key' in opts) {
            /* Re-point the identity. The id is DERIVED from the key by start(),
               never carried over, so the project left behind is cleared -- and
               with it the keys and the notes it decrypted, which a key the tool
               no longer holds must not leave on screen (forgetKey, next door). */
            DECLARED_KEY = String(opts.key);
            KEY_DECLARED = true;
            DECLARED_PROJECT = '';
            PROJECT = '';
            PUBLIC_KEY = false;
            keyText = '';
            keys = null;
        }
        notes = [];
        PAGE_INDEX = '';
        withdraw();
        return start();
    }

    // -- No reboot: re-sync the running tool in place. --
    if ('page' in opts && keys && ui) return changePage();
    if ('version' in opts && ui) redraw();
    return Promise.resolve();
};

/** The one reading of bootIsStale (85-pages) this file makes, against the
    boot and the page as they are now. */
const staleBoot = (run, index) => bootIsStale({
    run: run, current: bootRun, index: index, pageIndex: PAGE_INDEX });

/** A blocking screen: the host exists from now on, the labels come first.
    A screen whose labels land after the reader left the prefix is not opened:
    stepAside has already taken its host down. */
const showScreen = (open) => {
    const run = bootRun;
    buildHost();
    loadLabels().then(() => {
        if (!staleBoot(run)) open();
    });
};

/**
 * Does the server have something to SAY at startup?
 *
 * "inactive", "nonjson" and "network" are silences: the tool is not
 * configured here, PHP is not running, or the browser is offline. Nobody has
 * written anything yet, there is nothing to announce.
 *
 * A REFUSAL, on the other hand, gets said -- and that is a deliberate change
 * from the original tool. A firewall answering 403 on the very first request
 * made the tool entirely invisible: one looked for the failure in the wrong
 * file for half a day. The tag carries a project, so somebody put it here on
 * purpose: we speak.
 */
const speaksAtStartup = (r) =>
    r.cause === 'server' || r.cause === 'failure' || String(r.cause).indexOf('refused') === 0;

/**
 * The key is known and checked: we derive the page index, we ask the
 * server, and the tool takes its normal shape.
 */
function startWithSalt(text, derived) {
    keyText = text;
    keys = derived;

    /* The path is read HERE and not at the top of start(): a key pasted on
       the key screen can arrive several pages after the boot began. */
    PAGE_PATH = pagePath();
    const run = bootRun;
    return indexOfPath(keys.indexKey, PAGE_PATH).then((index) => {
        if (staleBoot(run)) return null;
        PAGE_INDEX = index;
        return call('list').then((first) => {
            /* The reader left the declared prefix while this boot was on the
               network -- and may already be back in it, under a boot of its
               own (bootIsStale, 85-pages). Either way this answer is about a
               page that left, and nothing is done with it: not shown, and not
               a silence that would withdraw the newer boot's tool. */
            if (staleBoot(run, index)) return null;
            if (!first.ok && !speaksAtStartup(first)) {
                // Complete silence: no node, no pixel, no message. If a key
                // screen was open, it goes away with the rest.
                withdraw();
                return null;
            }

            /* THE SEAM. This is the one moment where a copy can discover it
               is out of date having drawn nothing, listened to nothing and
               decrypted nothing -- so it withdraws instead of undoing. The
               answer that carries the announcement is the one we were
               waiting for anyway: nothing was added in front of the boot,
               and a page that is up to date pays exactly nothing.

               WHAT HAPPENS NEXT DEPENDS ON WHERE THIS FILE CAME FROM, and
               that distinction is the whole design:

                 from a CDN -- the seven-day cache is what put us here, and
                 pulling the pinned version walks around it. We hand over.

                 from anywhere else -- the site serves its own copy, which
                 somebody CHOSE to do, and going to a CDN behind their back
                 would add the dependency they deliberately removed. We say
                 it in the panel and we load nothing. */
            const newer = first.ok ? announcedVersion(first.data) : null;
            /* SCRIPT_SRC is empty when this copy was configured by the page
               rather than by a tag (00-preamble): there is then no address to
               recognise, cdnServing says no, and we fall to the branch below
               -- which is right. Whatever concatenated this file chose where
               it comes from, and replacing ourselves from a CDN would undo
               that choice behind their back. */
            const cdn = newer ? cdnServing(SCRIPT_SRC) : null;
            if (cdn && handOverTo(cdn, newer, () => { proceed(first, run, index); })) return null;
            if (newer) upgradeAvailable = newer;

            return proceed(first, run, index);
        });
    });
}

/**
 * THE OTHER WAY ROUND: the key leaves this browser.
 *
 * The exact undoing of startWithSalt, and it is written next to it for that
 * reason -- the state a key brings in is the state its removal has to take
 * back out. Anything left behind here is a note decrypted with a key the
 * tool now claims not to have.
 *
 * What actually leaves is ONE entry, `annotepage/key/<project>`: this
 * project, this origin. Another project reviewed from the same browser keeps
 * its own key, and so does this project on another domain -- localStorage is
 * per origin, and forgetting cannot reach further than it (30-state).
 *
 * Nothing is deleted anywhere else. The notes stay on the server, encrypted;
 * pasting the key again brings the whole page back. That is what the
 * confirmation says, and it is the whole reason it can be said calmly.
 */
const forgetKey = () => {
    forgetSalt(PROJECT);

    // Annotation mode holds listeners on `document` and `window` and a
    // repeating timer, none of which sit on the host: leaving the mode is
    // what takes them down. It has to happen while `ui` still exists.
    if (ui && mode) leaveMode();

    keyText = '';
    keys = null;
    PAGE_INDEX = '';
    // The page's own state, from the one list of it (85-pages): a navigation
    // drops the same things, and two copies of that list would drift.
    forgetPage();

    // And the tool is back where it was before the key was pasted: the
    // screen that asks for it. openSaltScreen clears the layer it replaces.
    openSaltScreen();
};

/** Everything the tool does once it has decided to stay -- for the boot
    numbered `run`, which asked with `index`. Checked at every turn it takes:
    it is also called late, when a hand-over fails (80-upgrade). */
function proceed(first, run, index) {
    if (staleBoot(run, index)) return Promise.resolve(null);
    // From here on the tool EXISTS, and will no longer keep quiet
    // about its failures.
    buildHost();
    return loadLabels().then(() => {
        if (staleBoot(run, index)) return null;
        clearLayer();
        buildUi();
        /* In head/frame mode the hands live in the sealed iframe: open the one
           bridge to them now that the panel exists. The hands announce
           themselves (`ready`) when they boot, and the head catches them up
           then (startHeadBridge). Nothing here touches the iframe's DOM. */
        if (ROLE === 'head' && FRAME_EL) {
            /* The seal is the integrator's to set, and the tool cannot enforce
               it -- it did not create the iframe. But the one misconfiguration
               that quietly undoes end-to-end safety is worth a word: a sandbox
               granting allow-same-origin lets the hands reach storage and the
               host, and no sandbox at all is no seal. A warning, not a refusal. */
            const sandbox = (FRAME_EL.getAttribute && FRAME_EL.getAttribute('sandbox')) || '';
            if (!sandbox) {
                complain('the frame has no sandbox attribute; annotate only '
                    + 'content you trust, or seal it with sandbox="allow-scripts".');
            } else if (/(^|\s)allow-same-origin(\s|$)/.test(sandbox)) {
                complain('the frame\'s sandbox grants allow-same-origin, which '
                    + 'unseals it: the companion could then reach storage and the '
                    + 'host. Remove allow-same-origin.');
            }
            startHeadBridge(FRAME_EL.contentWindow);
        }
        if (first.ok) {
            totals = readTotals(first.data);
            retention = readRetention(first.data);
            expired = readExpired(first.data);
            serverWide = readServerTotals(first.data);
            world = readWorld(first.data);
            return readList(first.data).then((read) => {
                if (staleBoot(run, index)) return null;
                notes = read;
                redraw();
                return null;
            });
        }
        currentFailure = failureFrom(first, 'error.title_read');
        redraw();
        return null;
    }).then(() => {
        if (staleBoot(run, index)) return null;
        /* THE ADDRESS MAY HAVE MOVED DURING THE BOOT: a derivation, a request
           and a label file is long enough for a router to push a page. The
           signs that arrived meanwhile were told to wait (pageStep), so this
           is where they are answered -- and on a page that did not move it
           compares two equal strings. */
        followPage();
        return null;
    });
}

const start = () => {
    // A boot of its own: whatever an earlier one still has on the network is
    // dropped when it lands (bootIsStale, 85-pages).
    bootRun += 1;
    const run = bootRun;
    /* A DECLARED author wins and is NOT read from storage; otherwise the name
       this browser remembers, exactly as before. Trimmed and clipped here,
       where 10-utils exists -- the preamble that read it could not. */
    author = AUTHOR_FIXED ? clip(normalize(DECLARED_AUTHOR), MAX_AUTHOR) : readAuthor();
    // Read ONCE, here, and never again: the side is asked of the storage at
    // startup like the name, not at every draw.
    side = readSide();

    /* THE CONFIGURATION ITSELF IS BROKEN, and that comes before everything
       else -- including the scope, which is one of the settings in dispute.
       00-preamble adopted nothing, so there is no project, no key and no
       address to act on; what there is, is a page whose source says two
       things at once, or says one thing wrongly. It gets said out loud, on
       the page that carries it, for the same reason a tag with a malformed
       key does: somebody wrote that declaration on purpose, and a tool that
       quietly does not appear is the failure nobody finds. The console
       already has the same sentence in English (00-preamble). */
    if (CONFIG_FAILURE) {
        showScreen(() => openTagScreen(
            T(CONFIG_FAILURE.label, CONFIG_FAILURE.values), T('tag.title_config')));
        return Promise.resolve(null);
    }

    // Outside the project's scope: silence. So the declaration can live in a
    // template shared by the whole site.
    //
    // And the reason is REMEMBERED: it is the only silence that a later
    // navigation can lift (85-pages).
    PAGE_PATH = pagePath();
    outOfScope = !inScope();
    if (outOfScope) return Promise.resolve(null);

    if (!CRYPTO) {
        // Without a secure context nothing is possible -- but if somebody
        // declared a project here, they have a right to know why.
        if (PROJECT || KEY_DECLARED || SETUP_REQUESTED) showScreen(openContextScreen);
        return Promise.resolve(null);
    }

    /* THE TAG CARRIES THE KEY: the project is public, and that settles the
       mode before anything else. Nothing is asked, nothing is read from
       localStorage and NOTHING IS WRITTEN TO IT -- the key is in the page,
       and a stored copy would buy nothing except a divergent state on the
       day the tag changes. The interface then says so at every draw
       (PUBLIC_KEY, 60-ui). */
    if (KEY_DECLARED) {
        const keyBytes = keyFromText(DECLARED_KEY);
        if (!keyBytes) {
            /* An attribute somebody wrote on purpose, and it is not a key.
               Staying silent here would be the behaviour of a tag carrying
               no project at all, and the difference is exactly what nobody
               would find. */
            showScreen(() => openTagScreen(T('tag.key_shape')));
            return Promise.resolve(null);
        }

        return derive(keyBytes).then((derived) => {
            if (staleBoot(run)) return null;
            /* Both attributes on one tag: they have to AGREE, and the id is
               the one thing the key can check itself against (FORMAT.md
               1.2). Disagreement is refused exactly as a wrongly pasted key
               is -- nothing sent, nothing decrypted -- and no winner is
               picked: one of the two is a typo, and guessing buries it in a
               project whose notes nobody will ever see. */
            if (DECLARED_PROJECT && derived.id !== DECLARED_PROJECT) {
                showScreen(() => openTagScreen(T('tag.key_mismatch')));
                return null;
            }
            // The id is DERIVED, never declared twice: see 00-preamble.
            PROJECT = derived.id;
            PUBLIC_KEY = true;
            return startWithSalt(DECLARED_KEY, derived);
        }, () => {
            // derive() only fails when WebCrypto itself does, which is what
            // that screen is about.
            if (!staleBoot(run)) showScreen(openContextScreen);
        });
    }

    if (!PROJECT) {
        if (SETUP_REQUESTED) showScreen(openSetupScreen);
        return Promise.resolve(null);
    }

    const text = readSalt(PROJECT);
    const bytes = keyFromText(text);
    if (!bytes) {
        showScreen(openSaltScreen);
        return Promise.resolve(null);
    }

    return derive(bytes).then((derived) => {
        if (staleBoot(run)) return null;
        if (derived.id !== PROJECT) {
            // The key stored under this key does not derive this id: the
            // tag has changed project, or the storage was tampered with. We
            // ask again, we do not guess.
            showScreen(openSaltScreen);
            return null;
        }
        return startWithSalt(text, derived);
    }, () => {
        if (!staleBoot(run)) showScreen(openSaltScreen);
    });
};

/* THIS COPY, AS OTHER COPIES SEE IT. The shape is a contract with versions
   that do not exist yet: see 00-preamble. The claim cannot fail here -- a copy
   that found the document held has already returned from the preamble, and
   nothing between the two is asynchronous. `identity` is what a later copy
   compares its own configuration with, to know whether it is this one
   executed again or a second tool it must refuse. */
const thisCopy = { version: TOOL_VERSION, identity: COPY_IDENTITY, recheck: recheck };
claimDocument(document, thisCopy);

/* Listening starts before the boot and whatever the boot decides: a page
   outside the declared prefix is exactly the one that needs to hear the next
   navigation. */
listenForPages(window, document);

if (document.body) {
    start();
} else {
    document.addEventListener('DOMContentLoaded', start);
}
