/* ============================================================================
   58-hands.js -- THE HANDS: everything that touches the annotated page.

   The pointing highlight, the numbered markers, the zone outlines, the document
   pointer and key listeners, the scrolling, and the anchoring that needs a live
   DOM. This is the half that, in frame mode, runs INSIDE the sealed iframe
   (annotepage-frame.js is built from this file and the few it leans on); in the
   ordinary tool it is this same scope as the head, and the two call each other
   directly.

   The head half -- the panel, the keys, the server, the notes -- is 60-ui.js.
   What crosses between them when they are in two documents is the bridge,
   55-bridge.js, and nothing else.
   ============================================================================ */

/* -- Hands-side plumbing (used only when the hands run apart, ROLE 'hands') --
   In 'full' and 'head' these are inert: handsZone is never read (judgeZone takes
   the preamble's zone), and the helpers below take their non-hands branch, which
   calls the head's own local functions exactly as before. */

let handsZone = null;   // the zone the head sent with pick:on: { declared, selector }

/* The state of a group's badge. In 'hands' the group's notes are the ITEMS the
   head sent, each already carrying the state the head computed (noteState needs
   the site version, which is the head's); in 'full' they are the real notes and
   the head's groupState decides. */
const markerGroupState = (list) => {
    if (ROLE !== 'hands') return groupState(list);
    let seen = 'done';
    for (let i = 0; i < list.length; i += 1) {
        const one = list[i].state || 'open';
        if (one === 'open') return 'open';
        if (one === 'pending') seen = 'pending';
    }
    return seen;
};

/* A marker was tapped. In 'full' the head is right here and opens the window; in
   'hands' the window is in the host page, so the ids go over the bridge and the
   head opens it there. */
const tapGroup = (group) => {
    if (ROLE !== 'hands') return showGroup(group);
    const ids = [];
    for (let i = 0; i < group.notes.length; i += 1) ids.push(group.notes[i].id);
    bridgeSend('tapped', { ids: ids });
};

/* WHICH NOTES ARE ORPHANED, reported to the head so its panel can show them in
   the "not found on this page" section. Only the ids cross -- the head already
   holds the notes themselves (see FRAME-DESIGN, data model). */
const reportAnchored = () => {
    const ids = [];
    for (let i = 0; i < orphans.length; i += 1) ids.push(orphans[i].id);
    bridgeSend('anchored', { orphanIds: ids });
};

/* -- The pointing highlight ---------------------------------------------- */

const place = (el, rect, margin) => {
    const m = margin || 0;
    el.style.left = Math.max(0, rect.left - m) + 'px';
    el.style.top = Math.max(0, rect.top - m) + 'px';
    el.style.width = Math.max(0, rect.width + m * 2) + 'px';
    el.style.height = Math.max(0, rect.height + m * 2) + 'px';
};

const showHighlight = (el) => {
    if (!el) return hideHighlight();
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) return hideHighlight();
    place(ui.highlight, r, 1);
    ui.highlight.style.display = 'block';

    const text = excerptOf(el);
    ui.label.textContent = text || T('form.about_no_text');
    ui.label.style.display = 'block';
    const top = r.top > 26 ? r.top - 24 : Math.min(window.innerHeight - 24, r.bottom + 4);
    ui.label.style.left = Math.max(4, Math.min(r.left, window.innerWidth - 330)) + 'px';
    ui.label.style.top = top + 'px';
};

const hideHighlight = () => {
    if (!ui) return;
    ui.highlight.style.display = 'none';
    ui.label.style.display = 'none';
};

/* -- The markers, the reposition loop, and the zone on the page --------- */

/** One badge per annotated element. It only appears in annotation mode:
    outside that mode, the page is exactly the site's.

    IT CARRIES A COUNT AND A COLOUR, and both are read at a glance without
    opening anything: how many notes sit on this element, and whether any of
    them is still waiting. Blue is work to do, amber is fixed but not yet
    deployed -- the defect is still on screen -- and a hollow badge is history.
    The colour is never the only carrier: the count is written in it and the
    state is spelled out in the badge's accessible name.

    AND CLICKING IT OPENS THE WINDOW. It used to bring the matching row forward
    in the panel, which answers "where is it in the list" -- a question nobody
    asks while pointing at the element itself. What they want is the note,
    and the window is where a note is read. */
/* WHERE A BADGE SITS, given the element's rectangle and the viewport size. The
   value returned is the badge's TOP-LEFT corner, in viewport pixels.

   THE RULE: a badge never covers the element's own text. It sits in the margin
   just OUTSIDE the element -- ABOVE it by preference (the badge's bottom meeting
   the element's top, its horizontal place kept), then to its LEFT (the badge's
   right meeting the element's left), then to its RIGHT, then BELOW -- the first
   of those with room for the badge. Only an element filling a corner of a small
   screen, with room on no side, falls back to the pinned position.

   THIS CHANGED, and every page with badges will show it. The tool used to draw
   the badge 8px up and to the left of the element's corner, leaning over it into
   the first glyphs. On anything not flush to the left edge that reads as
   "1exte": a paragraph indented from the margin (common), and every element of a
   page shown inside a padded iframe (frame mode). Only the flush-left case was
   ever lifted clear; now every badge is, so the number marks the element without
   hiding the start of it.

   A badge is about 28px (min-width/height 22px plus its 2px halo, .ap-marker),
   and 28 is the reach the on-screen clamp here assumes (vw/vh - 30, two px shy
   of the edge). Lifting or shifting by it clears a 26px badge with room to spare
   where there is room; where there is not -- an element in the top-left corner
   -- it falls back to the clamped pinned position. */
const badgePosition = (r, vw, vh) => {
    const BADGE = 28;
    // Pinned to the element's top-left, kept on screen: the last resort, for an
    // element that fills a corner of a small screen with no clear margin at all.
    const left = Math.max(2, Math.min(r.left - 8, vw - 30));
    const top = Math.max(2, Math.min(r.top - 8, vh - 30));
    // Clear the element's OWN text by taking the nearest margin with room for
    // the badge: ABOVE first (its bottom meeting the element's top, horizontal
    // place kept), then LEFT (its right meeting the element's left), then RIGHT,
    // then BELOW. On a narrow screen a heading near the top-left has no room
    // above or to its left -- the badge used to lean over the first glyph
    // ("1exte"); now it takes the room to the right or below instead.
    if (r.top >= BADGE + 2) {
        return { left, top: Math.max(2, r.top - BADGE) };
    }
    if (r.left >= BADGE + 2) {
        return { left: Math.max(2, r.left - BADGE), top };
    }
    if (vw - r.right >= BADGE + 2) {
        return { left: Math.min(r.right + 2, vw - 30), top };
    }
    if (vh - r.bottom >= BADGE + 2) {
        return { left, top: Math.min(r.bottom + 2, vh - 30) };
    }
    return { left, top };
};

const drawMarkers = () => {
    // The zones move with the page exactly when the badges do.
    drawZones();
    empty(ui.markers);
    if (!mode) return;
    for (let i = 0; i < anchored.length; i += 1) {
        const group = anchored[i];
        const r = group.element.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) continue;
        if (r.bottom < 0 || r.top > window.innerHeight) continue;
        const n = group.notes.length;
        const state = markerGroupState(group.notes);
        const badge = create('button', 'ap-marker ap-marker-' + state, String(n));
        badge.type = 'button';
        const what = n === 1 ? T('marker.one') : T('marker.n', { n: n });
        const how = T(state === 'open' ? 'list.state_open'
            : (state === 'pending' ? 'list.state_pending' : 'list.state_done'));
        /* A note in this group changed since the reader last looked: a dot on
           the number. `_new` in full mode, `fresh` on the item the head sent in
           frame mode -- the same fact under the two shapes group.notes can hold. */
        let fresh = false;
        for (let k = 0; k < group.notes.length; k += 1) {
            if (group.notes[k]._new || group.notes[k].fresh) { fresh = true; break; }
        }
        badge.title = what + ' \u2014 ' + how + (fresh ? ' \u2014 ' + T('mark.new') : '');
        badge.setAttribute('aria-label', T('marker.open') + ' \u2014 ' + what
            + ' \u2014 ' + how + (fresh ? ' \u2014 ' + T('mark.new') : ''));
        if (fresh) {
            badge.classList.add('ap-marker-new');
            const dot = create('span', 'ap-marker-dot');
            dot.setAttribute('aria-hidden', 'true');
            badge.appendChild(dot);
        }
        const at = badgePosition(r, window.innerWidth, window.innerHeight);
        badge.style.left = at.left + 'px';
        badge.style.top = at.top + 'px';
        badge.addEventListener('click', ((g) => () => tapGroup(g))(group));
        ui.markers.appendChild(badge);
    }
};

/**
 * Redoes the anchoring when -- and only when -- the page has moved under us.
 *
 * Two triggers, on purpose. `domDirty` is raised by the MutationObserver,
 * which sees everything including a swap that leaves the badge in exactly the
 * same place; `anchorsStale()` sees a detached node even when no observer is
 * running. Either one alone would have a blind spot.
 *
 * THE PANEL IS ONLY REDRAWN IF THE RESULT CHANGED. drawPanel() rebuilds the
 * list from nothing: called at every tick it would wipe the reader's scroll
 * position, the focus, and any reply being typed. The signature says whether
 * a note actually changed side; the markers, cheap and stateless, are redrawn
 * by the caller in any case.
 */
const reanchor = () => {
    if (!domDirty && !anchorsStale()) return;
    domDirty = false;
    const before = anchorSignature();
    anchor();
    /* A note can also come BACK from the orphan list here: the page had not
       finished rendering when we first looked, and now it has. That is a real
       change, and it is worth the redraw. In 'hands' the panel is in the host
       page, so the change is reported and the head redraws it. */
    if (anchorSignature() !== before) {
        if (ROLE === 'hands') reportAnchored();
        else drawPanel();
    }
};

const refreshPositions = () => {
    if (rafPending) return;
    rafPending = true;
    window.requestAnimationFrame(() => {
        rafPending = false;
        if (!mode) return;
        // BEFORE drawing: the markers must be measured on the elements that
        // are in the document now, not on the ones that were.
        reanchor();
        drawMarkers();
        /* A zone the page has since taken away puts the aim out. Without a
           zone pickable() is always true, and this is the line it replaced. */
        if (hovered && document.contains(hovered)) {
            if (pickable(hovered)) showHighlight(hovered);
            else hideHighlight();
        }
        // The new-note form floats over its element only when it is in this
        // same document (full mode). In 'hands' the form is in the host panel.
        if (ROLE !== 'hands' && target && document.contains(target)) positionForm(target);
    });
};

/* -- 14 bis. The zone, on the page ----------------------------------------
   The pure half -- what a selector is, which element holds which -- is in
   30-state. This half asks the document, and it asks AT EVERY PICK AND EVERY
   FRAME: a framework renders the zone after the boot, replaces it at a
   client-side navigation (85-pages), or never renders it on some pages. A
   list of zone elements kept from the boot would be a list of detached nodes
   by the second page. */

/* The browser's own parser, asked about one selector. A fragment and not the
   document: nothing is searched, and nothing the page holds can make the
   answer slow. */
const selectorCompiles = (selector) => {
    try {
        document.createDocumentFragment().querySelector(selector);
        return true;
    } catch (e) {
        return false;
    }
};

/* Which setting to name in the console: the reader has one or the other. In
   'hands' the zone was set on the host page and sent over, so the console line
   (shown in the host page's console, where the head runs) names it as such. */
const zoneSource = () => (ROLE === 'hands' ? 'the host page\'s zone'
    : (script ? 'data-zone' : 'zone in window.annotepageConfig'));

let zoneJudged = null;
let zoneMissingSaid = false;
let zoneNoticeTimer = null;

/* Judged ONCE: a selector that does not parse will not start parsing, and the
   line that says so is said once for the copy. */
const judgeZone = () => {
    if (zoneJudged) return zoneJudged;
    // In 'hands' the zone is whatever the head sent with pick:on; in 'full'/'head'
    // it is this page's own data-zone (00-preamble). The ternary keeps the
    // preamble names out of the hands build, where they do not exist.
    const declared = ROLE === 'hands' ? !!(handsZone && handsZone.declared) : ZONE_DECLARED;
    const selector = ROLE === 'hands' ? (handsZone ? handsZone.selector : '') : ZONE_SELECTOR;
    zoneJudged = zoneFrom(declared, selector, selectorCompiles);
    if (zoneJudged.declared && !zoneJudged.valid) {
        complain('the zone ' + JSON.stringify(zoneJudged.selector) + ' (' + zoneSource()
            + ') is not a valid CSS selector list: ' + JSON.stringify(zoneJudged.broken)
            + ' does not parse. No note can be written on this page until it is '
            + 'corrected; the notes already written are still shown.');
    }
    return zoneJudged;
};

const pickable = (el) => {
    const verdict = pickVerdict(judgeZone(), el);
    return verdict === 'anywhere' || verdict === 'inside';
};

/* The zone elements on the page NOW, and ours excluded: `*` or `body > *`
   would otherwise match the host, and frame the whole viewport. */
const zoneElements = () => {
    const zone = judgeZone();
    if (!zone.declared || !zone.valid) return [];
    const found = document.querySelectorAll(zone.selector);
    const kept = [];
    for (let i = 0; i < found.length; i += 1) {
        if (!inTool(found[i])) kept.push(found[i]);
    }
    return kept;
};

/* A selector that parses and matches nothing is said too, once for the copy:
   it is the typo (.artcle) that otherwise looks like a tool refusing every
   click for no reason. Asked when the mode opens and when a pick is refused,
   never at every frame, so a zone rendered a moment later is not reported
   missing at the moment it arrives. */
const zoneMissing = () => {
    const zone = judgeZone();
    if (!zone.declared || !zone.valid || zoneElements().length) return false;
    if (!zoneMissingSaid) {
        zoneMissingSaid = true;
        complain('the zone ' + JSON.stringify(zone.selector) + ' (' + zoneSource()
            + ') matches nothing on this page, so no note can be written here. '
            + 'The notes already written are still shown.');
    }
    return true;
};

/* CAPPED, because a selector is the site's to write and `p` matches hundreds:
   a frame per paragraph, redrawn at every frame of a scroll, is the tool
   making the page slow in order to decorate it. Document order puts an
   ancestor before what it contains, so the frames dropped are the last ones
   down the page -- and picking inside them still works. */
const ZONES_DRAWN = 64;

const drawZones = () => {
    empty(ui.zones);
    if (!mode) return;
    const zone = judgeZone();
    if (!zone.declared || !zone.valid) return;
    const outer = outermostZones(zoneElements(), zone.selector);
    for (let i = 0, drawn = 0; i < outer.length && drawn < ZONES_DRAWN; i += 1) {
        const r = outer[i].getBoundingClientRect();
        if (r.width === 0 && r.height === 0) continue;
        if (r.bottom < 0 || r.top > window.innerHeight) continue;
        const frame = create('div', 'ap-zone');
        place(frame, r, 4);
        ui.zones.appendChild(frame);
        drawn += 1;
    }
};

/* WHY NOTHING OPENED, next to the hand that clicked. A click outside the zone
   that did nothing at all would be read as a broken tool; a form refused in
   the panel, a whole band away, would not be read at all. It goes by itself:
   it answers one click, and the next click is the reader's. */
const sayOutsideZone = (event, label) => {
    const notice = ui.zoneNotice;
    notice.textContent = T(label);
    notice.style.display = 'block';
    const x = typeof event.clientX === 'number' ? event.clientX : window.innerWidth / 2;
    const y = typeof event.clientY === 'number' ? event.clientY : window.innerHeight / 2;
    notice.style.left = Math.max(8, Math.min(x + 12, window.innerWidth - notice.offsetWidth - 8)) + 'px';
    notice.style.top = Math.max(8, Math.min(y + 16, window.innerHeight - notice.offsetHeight - 8)) + 'px';
    if (zoneNoticeTimer) window.clearTimeout(zoneNoticeTimer);
    zoneNoticeTimer = window.setTimeout(hideZoneNotice, 2600);
};

const hideZoneNotice = () => {
    if (zoneNoticeTimer) window.clearTimeout(zoneNoticeTimer);
    zoneNoticeTimer = null;
    if (ui) ui.zoneNotice.style.display = 'none';
};

/* -- Showing an element (scroll into view) ------------------------------ */

const showElement = (note) => {
    let el = null;
    for (let i = 0; i < anchored.length; i += 1) {
        if (anchored[i].notes.indexOf(note) !== -1) el = anchored[i].element;
    }
    if (!el || !document.contains(el)) return 'gone';
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) return 'hidden';
    // scrollIntoView moves the viewpoint, never the document: no node, no
    // style of the site is touched.
    el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    window.setTimeout(() => {
        showHighlight(el);
        window.setTimeout(hideHighlight, 1400);
    }, 350);
    return 'scrolled';
};

/* -- 17. Annotation mode ------------------------------------------------- */

/* NOTHING IS AIMED AT WHILE A WINDOW IS OPEN. Reading a note with the
   pointer resting anywhere over the page meant the outline kept jumping from
   paragraph to paragraph behind the window, and the label with it -- the tool
   proposing the next thing to annotate to somebody who is busy reading the
   last one. Reported as exactly that: it is distracting.

   The aim is FROZEN, not merely hidden: `hovered` is left where it was, so
   closing the window puts the reader back on the element they had, rather than
   on whatever happens to be under a pointer that has not moved. */

const onHover = (event) => {
    /* The aim is frozen while a window is open -- a head decision. In 'hands'
       the window is the head's, in another document, and this page does not
       know it is open; it keeps its aim (a documented divergence, FRAME-DESIGN
       hard problem 1). The guard applies only where the pop is this scope's. */
    if (ROLE !== 'hands' && pop) return;
    /* AND NOT WHILE A NOTE IS BEING WRITTEN, for the same reason and on the
       same report: the outline and its label kept moving from paragraph to
       paragraph behind the form, so the tool was proposing the next thing to
       annotate to somebody in the middle of annotating this one. The element
       being written about stays outlined until the form closes -- which is
       what a reader looking away from their own sentence needs to find.

       In 'hands' there is no form in this document (it is in the host panel):
       ui.form is absent, and the guard simply does not apply here. */
    if (ui.form && ui.form.classList.contains('ap-open')) return;
    const el = event.target;
    if (!el || el.nodeType !== 1 || inTool(el)) return;
    if (el === document.body || el === document.documentElement) return;
    /* Outside the zone the aim goes out: an outline there offers a note
       the click is going to refuse. */
    if (!pickable(el)) {
        hovered = null;
        hideHighlight();
        return;
    }
    hovered = el;
    showHighlight(el);
};

const onClick = (event) => {
    const el = event.target;
    // A click on the tool itself: we let the event go down into the shadow
    // root, where our own buttons are waiting for it.
    if (inTool(el)) return;
    // Everything else is captured: in annotation mode one points, one does
    // not navigate. That is what keeps a click on a link from carrying the
    // person away at the moment they meant to comment on it.
    event.preventDefault();
    event.stopPropagation();
    if (event.type !== 'click') return;

    /* THE POP/FORM DECISION IS THE HEAD'S. In 'full' the head is this same
       scope, so the two rules below run right here. In 'hands' the window and
       the form are in the host panel, which this sealed document cannot see; so
       the hands do not decide -- they report the pick, and the head closes an
       open window, keeps a half-written form, or opens a new one (FRAME-DESIGN,
       hard problem 1). */
    if (ROLE !== 'hands') {
        /* A CLICK OUTSIDE THE WINDOW CLOSES IT, rather than opening a form on
           whatever was clicked. Same reason as the frozen aim, and the same
           rule Escape follows: the window is the thing on top, so a click not
           in it dismisses it -- one gesture, and the page is not annotated by
           the gesture that puts the note away. The next click aims and opens
           a form as usual: nothing is trapped. */
        if (pop) {
            /* The click says where the pointer is, which the frozen aim does
               not know: taking it here means the outline comes back UNDER THE
               HAND rather than on the element it was left on three scrolls
               ago. */
            if (el && el.nodeType === 1 && el !== document.body
                && el !== document.documentElement) hovered = pickable(el) ? el : null;
            closePop();
            return;
        }
        /* AND A CLICK ELSEWHERE DOES NOT THROW A NOTE AWAY. openForm()
           rebuilds the form from nothing, so aiming at another element while
           something was written DISCARDED it -- silently, on a click the reader
           may not have meant. Nothing typed: aiming again costs nothing.
           Something typed: the form stays. Escape and Cancel are the two ways
           out, and both are on screen. */
        if (ui.form.classList.contains('ap-open')) {
            const written = ui.form.querySelector('.ap-area');
            if (written && written.value.trim() !== '') return;
        }
    }
    if (!el || el.nodeType !== 1) return;
    if (el === document.body || el === document.documentElement) return;
    /* OUTSIDE THE ZONE, NOTHING IS CREATED, and a form already open stays as
       it is: it is about an element inside. The click was still captured
       above, so a link out there does not carry the reader away either. */
    if (!pickable(el)) {
        const nowhere = pickVerdict(judgeZone(), el) === 'nowhere' || zoneMissing();
        sayOutsideZone(event, nowhere ? 'zone.none' : 'zone.outside');
        return;
    }
    hideZoneNotice();
    if (ROLE === 'hands') {
        /* The element lives in this sealed document; the head cannot reach it,
           so the hands send its anchor -- the very fields openForm would have
           computed on save (cssPath/fingerprintOf/excerptOf). The hands also
           keep the local aim on it, for the context the reader needs while the
           form is in the other document. */
        hovered = el;
        showHighlight(el);
        bridgeSend('picked', {
            selector: cssPath(el),
            fingerprint: fingerprintOf(el),
            excerpt: excerptOf(el)
        });
        return;
    }
    openForm(el);
};

const onKey = (event) => {
    if (event.key !== 'Escape') return;
    /* In 'hands' the window, the form and the mode are all the head's: Escape
       pressed over the sealed page is relayed, and the head runs exactly the
       cascade below in its own scope. */
    if (ROLE === 'hands') {
        bridgeSend('escape');
        return;
    }
    /* The window first: it is the thing on top, and Escape closes what is on
       top. Leaving annotation mode from under an open window would take the
       page away and leave the window floating over it. */
    if (pop) {
        closePop();
        return;
    }
    if (ui.form.classList.contains('ap-open')) {
        closeForm();
        return;
    }
    leaveMode();
};

/* THE HANDS ENTER THE MODE: the listeners, the observer and the first draw --
   the half of the old enterMode that touches the page. In 'full' the head's
   enterMode calls this straight after raising the panel; in 'hands' the
   `pick:on` handler calls it when the head says so. It never touches the button
   or the panel, and it never asks the server: those are the head's.

   THE PAGE REDRAWS ITSELF, AND THE BADGES MUST NOT DIE OF IT. A click on the
   site's own button can replace a whole block: the node we remembered is then
   detached, it measures 0x0, and the badge simply stops being drawn. The
   observer's callback raises a flag AND NOTHING ELSE; all the work happens in
   the animation frame of refreshPositions, at most once per frame, so a page
   that mutates in a loop does not pay a full re-anchoring per mutation record.
   It is observed on document.body, childList and subtree, and never crosses
   into the shadow root -- the tool cannot see, or answer, its own drawing. */
const handsEnter = () => {
    mode = true;
    document.addEventListener('pointerover', onHover, true);
    document.addEventListener('pointerdown', onClick, true);
    document.addEventListener('click', onClick, true);
    document.addEventListener('auxclick', onClick, true);
    document.addEventListener('keydown', onKey, true);
    window.addEventListener('scroll', refreshPositions, true);
    window.addEventListener('resize', refreshPositions);
    // A carousel, a dropdown menu, an image loaded late move the elements
    // without emitting either scroll or resize.
    timer = window.setInterval(refreshPositions, 500);

    if (typeof MutationObserver === 'function') {
        observer = new MutationObserver(() => {
            domDirty = true;
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }
    domDirty = false;
    zoneMissing();

    // The markers for what we ALREADY know, straight away; in 'full' the server
    // is asked next (the head's reload) and corrects anything new, and in
    // 'hands' the head sends the list over the bridge. Waiting for either to
    // show what is already on screen would suggest an empty page.
    drawMarkers();
};

/* THE HANDS LEAVE THE MODE: the exact undoing of handsEnter, and nothing of the
   head's. */
const handsLeave = () => {
    mode = false;
    hideHighlight();
    hovered = null;
    if (ui.markers) empty(ui.markers);
    if (ui.zones) empty(ui.zones);
    hideZoneNotice();

    document.removeEventListener('pointerover', onHover, true);
    document.removeEventListener('pointerdown', onClick, true);
    document.removeEventListener('click', onClick, true);
    document.removeEventListener('auxclick', onClick, true);
    document.removeEventListener('keydown', onKey, true);
    window.removeEventListener('scroll', refreshPositions, true);
    window.removeEventListener('resize', refreshPositions);
    // Outside annotation mode the tool watches nothing: the site is the
    // site's again, and it pays nothing for us.
    if (observer) {
        observer.disconnect();
        observer = null;
    }
    domDirty = false;
    if (timer) {
        window.clearInterval(timer);
        timer = null;
    }
};
