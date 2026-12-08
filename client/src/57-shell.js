/* ============================================================================
   57-shell.js -- THE SHELL BOTH HALVES BUILD.

   The host element, its shadow root and the one layer inside it, plus the
   container controller. Shared because BOTH roles build a host-and-layer: the
   head builds the panel into it, the hands build the page overlay into it, and
   buildUi (role-gated, see its own note) decides which. In 'hands' the head
   branches of buildUi are never reached, so the head-only names they mention
   (toggleMode, applySide, ...) are never evaluated there.
   ============================================================================ */

/* -- 13. Building the interface -------------------------------------------
   Everything below lives in the shadow root. The host site sees none of it,
   and is seen by none of it. */

/**
 * The host element and its shadow root, and NOTHING ELSE.
 *
 * It is created before the labels are loaded -- a shadow root is needed to
 * load them into -- but it shows nothing: the interface itself is only built
 * once the texts are available.
 */
/* The first element matching a selector, or null -- and null, not a throw, for
   a selector the browser cannot parse. The container option takes a selector
   from the host page, and a mistake in it must not take the whole tool down. */
const firstMatch = (selector) => {
    try {
        return document.querySelector(selector);
    } catch (e) {
        return null;
    }
};

const buildHost = () => {
    // IDEMPOTENT, and this is not a stylistic precaution: the key-pasting
    // screen built the host BEFORE the normal startup asked for it in turn.
    // Without this guard, the site received TWO elements, one of them empty
    // and orphaned -- the promise "one single element added" fell over at the
    // first pasted key.
    if (host) return;
    host = document.createElement('annotepage-notes');

    /* WHERE THE TOOL IS DRAWN. By default it floats: the host is a full-screen,
       click-through layer pinned to the viewport, exactly as it has always
       been. With the `container` option it is DOCKED instead -- the host fills
       the element the host page handed over, the panel fills the host, and
       there is no floating button (the page opens and closes it, see buildUi).
       A container asked for but not found on the page is said once and the tool
       floats: a tool that draws nothing, silently, is the failure nobody finds. */
    dockEl = CONTAINER_EL
        || (CONTAINER_SELECTOR ? firstMatch(CONTAINER_SELECTOR) : null);
    if (!dockEl && (CONTAINER_EL || CONTAINER_SELECTOR)) {
        complain('the container "' + (CONTAINER_SELECTOR || '[element]') + '" was not '
            + 'found on the page; the tool falls back to its floating button.');
    }

    // These properties are set INLINE and with !important, on our own
    // element: a site rule aiming at "body > div" must not be able to move
    // the layer. "all: initial" also cuts off any inheritance from the site
    // into the tool.
    if (dockEl) {
        /* DOCKED: the host fills the element it was given and takes part in its
           layout (position: relative, so the panel's absolute fill is measured
           against it). Still click-through at the host -- only the panel inside
           takes clicks -- and the markers and highlight stay viewport-fixed, so
           pointing at the page works exactly as when floating. */
        host.style.cssText =
            'all: initial !important;' +
            'position: relative !important;' +
            'display: block !important;' +
            'width: 100% !important; height: 100% !important;' +
            'margin: 0 !important; padding: 0 !important; border: 0 !important;' +
            'pointer-events: none !important;' +
            'z-index: 2147483000 !important;';
        dockEl.appendChild(host);
    } else {
        host.style.cssText =
            'all: initial !important;' +
            'position: fixed !important;' +
            'top: 0 !important; left: 0 !important;' +
            'right: 0 !important; bottom: 0 !important;' +
            'width: auto !important; height: auto !important;' +
            'margin: 0 !important; padding: 0 !important; border: 0 !important;' +
            'pointer-events: none !important;' +
            'z-index: 2147483000 !important;';
        document.body.appendChild(host);
    }
    // And kept there: a router that swaps the body takes it along (85-pages).
    watchHost();
    root = host.attachShadow({ mode: 'open' });

    /* The stylesheet is PUT HERE, in a <style>, and not loaded by a <link>
       as in the original tool.

       Reason: the client goes to a CDN under SRI. A second request to a
       neighbouring file would mean a second digest to keep up to date, and
       nobody keeps two digests in agreement for long. One file, one digest,
       one thing to check.

       Pleasant side effect: the sheet is there before the first pixel. The
       hiding and then showing of the host element, which existed so as not
       to show the tool unstyled for a fraction of a second, no longer has
       any reason to be and is gone.

       The price, to be stated: the sheet weighs in the served file, and the
       styling can no longer be replaced by changing a neighbouring file -- it
       has to be rebuilt. */
    /* Two routes, and the first is not vanity: a strict content security
       policy (style-src without 'unsafe-inline') BLOCKS a <style> element,
       and the tool would show up unstyled -- which looks like a broken page.
       A CONSTRUCTED sheet, on the other hand, is not an inline sheet in the
       policy's sense, and goes through. We keep <style> for the browsers
       that do not construct sheets. */
    let placed = false;
    try {
        if (root.adoptedStyleSheets && typeof CSSStyleSheet === 'function') {
            const sheet = new CSSStyleSheet();
            sheet.replaceSync(STYLES);
            root.adoptedStyleSheets = [sheet];
            placed = true;
        }
    } catch (e) {
        placed = false;
    }
    if (!placed) {
        const style = document.createElement('style');
        style.textContent = STYLES;
        root.appendChild(style);
    }
};

/** The interface. Built AFTER the labels: no fallback text to put in. */
/* THE ONE LAYER, BUILT FOR THIS ROLE. In 'full' every branch is taken and the
   layer holds everything, exactly as the tool always has -- same elements, same
   order, so the floating stylesheet and the pixels are untouched. In 'head' the
   page-overlay pieces are skipped: the highlight, the numbers and the zone
   frames are drawn by the hands, in the iframe's own layer. In 'hands' it is the
   other way round: no button, no panel, no form -- only the overlay. The append
   ORDER is kept identical to the original for the full tool, so nothing about it
   can move a pixel. */
const buildUi = () => {
    const layer = create('div', 'ap-layer');
    // DOCKED (container option): the panel fills the host and there is no
    // floating button. One class carries both, so the floating stylesheet is
    // untouched -- without `container`, this class is never added.
    if (dockEl) layer.classList.add('ap-docked');
    root.appendChild(layer);

    let button = null, buttonText = null, buttonCount = null;
    let zones = null, zoneNotice = null, highlight = null, label = null, markers = null;
    let panel = null, sideToggle = null, body = null, keeps = null, footer = null, form = null;

    /* -- the button (head) -- */
    if (ROLE !== 'hands') {
        button = create('button', 'ap-button');
        button.type = 'button';
        button.setAttribute('aria-pressed', 'false');
        button.title = T('button.help');
        const dot = create('span', 'ap-button-dot');
        buttonText = create('span', null, T('button.open'));
        buttonCount = create('span', 'ap-button-count');
        button.appendChild(dot);
        button.appendChild(buttonText);
        button.appendChild(buttonCount);
        button.addEventListener('click', () => toggleMode());
        layer.appendChild(button);
    }

    /* -- the page overlay (hands): zones, pointing highlight, markers --
       The zones come before the highlight, so that the outline of the element
       being pointed at is drawn over the frame of the zone that holds it. */
    if (ROLE !== 'head') {
        zones = create('div', 'ap-zones');
        layer.appendChild(zones);
        zoneNotice = create('div', 'ap-zone-notice');
        zoneNotice.setAttribute('role', 'status');

        highlight = create('div', 'ap-highlight');
        label = create('div', 'ap-highlight-label');
        layer.appendChild(highlight);
        layer.appendChild(label);
        layer.appendChild(zoneNotice);

        markers = create('div', 'ap-markers');
        layer.appendChild(markers);
    }

    /* -- the panel and the new-note form (head) -- */
    if (ROLE !== 'hands') {
        panel = create('aside', 'ap-panel');
        panel.setAttribute('role', 'complementary');
        const header = create('div', 'ap-panel-header');
        const title = create('span', 'ap-panel-title', T('panel.title'));
        const close = create('button', 'ap-link', T('panel.close'));
        close.type = 'button';
        close.addEventListener('click', () => leaveMode());
        /* A REAL BUTTON, in the header, beside Close -- not a draggable title
           bar. A title bar reads as a title and not as a handle; without
           snapping, a dragged panel ends up crooked; and under a finger the drag
           fights the page's own scrolling. Being a button, it is reachable from
           the keyboard for free, which is why there is no shortcut for this:
           onKey is a capturing document listener and would fire while somebody
           is typing their note in the textarea.

           FLOATING ONLY. Docked (the `container` option), the panel fills the
           element the host handed over: there is no side for it to sit on, no
           floating button to follow it, and the move-left/right toggle means
           nothing. So it is not built at all when docked -- the stylesheet
           already hides it there (.ap-docked .ap-side-toggle), and applySide
           steps over a sideToggle that is not there. Without `container` this
           header is exactly what it always was: title, toggle, close. */
        header.appendChild(title);
        if (!dockEl) {
            sideToggle = create('button', 'ap-link ap-side-toggle');
            sideToggle.type = 'button';
            sideToggle.addEventListener('click', () => moveSide());
            header.appendChild(sideToggle);
        }
        header.appendChild(close);
        const instructions = create('div', 'ap-panel-instructions');
        /* With a zone, the sentence says where to click: frames on the page with
           nothing explaining them read as the site's own decoration. And the zone
           is judged HERE, once the tool exists on this page, so that a selector
           that does not parse is said in the console at load -- not on the day a
           reviewer first tries to click. */
        instructions.appendChild(create('div', null,
            T(judgeZone().declared ? 'panel.instructions_zone' : 'panel.instructions')));
        /* "Press Escape" says nothing without a keyboard. Only when we can
           CONFIRM there is no fine pointer -- a touchscreen phone -- does the
           hint name the Close button instead; absent matchMedia (or any window,
           as when this builds outside a browser) it keeps the Escape wording.
           any-pointer, not pointer, so a hybrid laptop (a finger AND the Escape
           key) still reads as having one. */
        const noFinePointer = typeof window !== 'undefined'
            && typeof window.matchMedia === 'function'
            && !window.matchMedia('(any-pointer: fine)').matches;
        instructions.appendChild(create('div', null, noFinePointer
            ? T('panel.escape_touch', { close: T('panel.close') })
            : T('panel.escape')));
        /* HOW LONG THIS SERVER KEEPS A THREAD, AND ONLY WHERE IT KEEPS ONE FOR A
           WHILE. "Nothing is ever deleted" is what this tool promises and what it
           does everywhere except on a server whose operator set an age -- and
           somebody about to write a note is entitled to know their note has a
           date on it. It goes here, at the top of the panel, read once when the
           panel opens: under the form it would be repeated at every note, and
           behind a button it would be findable rather than said.

           The element is created and left EMPTY when nothing expires, so the
           panel's own layout is identical on the servers that keep everything --
           which is all but one of them. */
        keeps = create('div', 'ap-panel-keeps');
        instructions.appendChild(keeps);
        body = create('div', 'ap-panel-body');
        footer = create('div', 'ap-panel-footer');
        panel.appendChild(header);
        panel.appendChild(instructions);
        panel.appendChild(body);
        panel.appendChild(footer);
        layer.appendChild(panel);

        form = create('div', 'ap-form');
        // In head/frame mode the new-note form lives IN the panel (decision
        // A), where it can fill it; in full mode it floats over the page, as a
        // layer child. 'full' keeps the layer, so nothing moves.
        (ROLE === 'head' ? panel : layer).appendChild(form);
    }

    ui = {
        layer: layer,
        button: button,
        buttonText: buttonText,
        buttonCount: buttonCount,
        highlight: highlight,
        label: label,
        markers: markers,
        panel: panel,
        sideToggle: sideToggle,
        body: body,
        keeps: keeps,
        footer: footer,
        form: form,
        zones: zones,
        zoneNotice: zoneNotice
    };

    if (ROLE !== 'hands') applySide();
    if (ROLE !== 'hands') publishController();
};

/* THE HOST PAGE'S HANDLE ON THE TOOL. The page is handed a small controller to
   open and close annotation mode, point the tool at another page or version,
   and take it down -- and a `ready` event is raised when it is there. The event
   may be missed by a listener attached too late; the handle is a property as
   well, so the page can either wait for the event or read `.annotepage` when it
   likes.

   ON THE ELEMENT THE TOOL CREATES, in every mode. A single-page app then always
   has one way in -- the `<annotepage-notes>` element the tool appends -- whether
   the tool floats or is docked:

       const box = document.querySelector('annotepage-notes');
       box.annotepage.configure({ page: '/docs/budget.html' });

   AND ON THE CONTAINER TOO, when the page handed one over (the container
   option): a page that passed its own element reads the handle on it, which is
   what the docs have always shown.

       const box = document.querySelector('#notes');
       const wire = () => myButton.onclick = () => box.annotepage.toggle();
       box.annotepage ? wire() : box.addEventListener('annotepage:ready', wire);

   Nothing here reaches into the page; the page reaches into nothing of ours. */
const publishController = () => {
    const controller = {
        open: () => { if (!mode) enterMode(); },
        close: () => { if (mode) leaveMode(); },
        toggle: () => toggleMode(),
        get isOpen() { return mode; },
        // Re-read the notes in place, without closing or reopening the panel:
        // the host calls it when it knows a reply has landed. Returns reload's
        // promise so the host can wait for the read if it wants to.
        refresh: () => reload(),
        configure: (options) => reconfigure(options),
        destroy: () => teardown()
    };
    // The host is the one element always present; the container, when there is
    // one, carries the handle too and is not the host.
    const targets = [host];
    if (dockEl && dockEl !== host) targets.push(dockEl);
    targets.forEach((el) => {
        if (!el) return;
        try {
            el.annotepage = controller;
        } catch (e) {
            // A frozen or exotic element we cannot write a property on: the
            // event below still fires, and the page keeps its reference from it.
        }
        try {
            el.dispatchEvent(new CustomEvent('annotepage:ready', {
                detail: { annotepage: controller }
            }));
        } catch (e) {
            // CustomEvent absent (it is everywhere the tool runs) or dispatch
            // refused: the property above remains the way in.
        }
    });
};
