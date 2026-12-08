/* ============================================================================
   annotepage -- the annotation layer, browser side.

   Package version : 2.39.0-rc.1
   Format version  : 2   (see FORMAT.md)
   Licence : MIT

   GENERATED FILE -- do not edit it by hand. The sources are in src/, and
   "npm run build" remakes this file. A fix made here would be lost at the
   next build, and the published SRI digest would no longer match anything.
   ============================================================================ */

(function () {
    'use strict';

    /* Injected by the build: they come from package.json and from
       src/styles.css, so that no value is written in two places and can
       therefore diverge. */
    const TOOL_VERSION = "2.39.0-rc.1";
    const FORMAT = 2;
    const STYLES = "/* ============================================================================\n   styles.css -- THE STYLES OF THE TOOL, AND OF NO OTHER ELEMENT.\n\n   This sheet is INLINED into the served file by the build, then put into the\n   tool's shadow root -- as a constructed sheet when the browser can do it, in\n   a <style> otherwise. It was loaded by a <link> in the original tool; the\n   move to a CDN under SRI brought it inside the file, so that there is only\n   one digest to keep up to date. The containment itself has not changed, and\n   is still twofold:\n\n     - from the tool towards the site: no rule from here can reach an element\n       of the host site, the browser sees to that. That is what makes the\n       claim \"the layer touches nothing\" checkable rather than promised;\n     - from the site towards the tool: no rule of the site can reach an\n       element here. A redesign of the site's stylesheet therefore cannot\n       distort the tool, nor the other way round.\n\n   The \"ap-\" prefix on every class is the third safeguard: the day somebody\n   loads these styles WITHOUT a shadow root -- by mistake, or to debug --\n   nothing would answer a selector of the site.\n\n   NO RULE TARGETS html, body, * OR ANY SELECTOR OF THE SITE. That is the one\n   absolute prohibition of this file.\n\n   COLOURS: the tool has its OWN palette, defined on the shadow root. It\n   reads neither the site's variables nor its theme attribute: it has no\n   reason to know how the site names its colours, and it must stay readable\n   on a light site as on a dark one. The switch follows the system\n   preference, the only information the tool has without asking anyone.\n   ============================================================================ */\n\n\n:host {\n    --ap-bg: #ffffff;\n    --ap-bg-soft: #f4f6f8;\n    --ap-bg-raised: #e9edf2;\n    --ap-text: #1a1d21;\n    --ap-text-soft: #5b6570;\n    --ap-border: #d5dbe2;\n    --ap-accent: #2f6fed;\n    --ap-accent-dark: #1d55c8;\n    --ap-accent-text: #ffffff;\n    --ap-accent-veil: rgba(47, 111, 237, 0.14);\n    --ap-alert-bg: #fdeceb;\n    --ap-alert-border: #e3a9a4;\n    --ap-alert-text: #8a1f16;\n    /* THE TWO STATES A NOTE CAN BE IN ONCE IT IS ANSWERED, as tokens rather\n       than as literals. They were literals, written once inside the card's\n       state mark -- which meant the dark theme drew them at the LIGHT theme's\n       ink: measured, 2.42:1 for \"resolved\" and 2.02:1 against the veil they\n       sit on, where WCAG 1.4.3 asks 4.5. Below they are 4.68 and 5.23 in the\n       light theme, 6.43 and 6.64 in the dark one, on the same composite.\n\n       `pending` is the state that must never be mistaken for done: resolved,\n       but not deployed -- the defect is still on the reader's screen. `fill`\n       is the same colour asked to carry --ap-accent-text on top of it, for the\n       badge on the page: 5.93:1 in light, 10.14:1 in dark. */\n    --ap-done-ink: #0f7a52;\n    --ap-done-veil: rgba(16, 185, 129, 0.14);\n    --ap-pending-ink: #8a5a00;\n    --ap-pending-veil: rgba(245, 158, 11, 0.16);\n    --ap-pending-fill: #8a5a00;\n    --ap-shadow: 0 6px 24px rgba(16, 24, 40, 0.18);\n    --ap-radius: 10px;\n    --ap-font: system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\",\n                  Arial, sans-serif;\n}\n\n@media (prefers-color-scheme: dark) {\n    :host {\n        --ap-bg: #1d2126;\n        --ap-bg-soft: #262b32;\n        --ap-bg-raised: #323942;\n        --ap-text: #e9ecf0;\n        --ap-text-soft: #a4adb8;\n        --ap-border: #3a424c;\n        --ap-accent: #6d9bff;\n        --ap-accent-dark: #8fb4ff;\n        --ap-accent-text: #10151c;\n        --ap-accent-veil: rgba(109, 155, 255, 0.18);\n        --ap-alert-bg: #3a1f1c;\n        --ap-alert-border: #7c3a33;\n        --ap-alert-text: #ffb9b1;\n        --ap-done-ink: #56d3a0;\n        --ap-done-veil: rgba(16, 185, 129, 0.18);\n        --ap-pending-ink: #f0b757;\n        --ap-pending-veil: rgba(245, 158, 11, 0.16);\n        --ap-pending-fill: #f0b757;\n        --ap-shadow: 0 6px 24px rgba(0, 0, 0, 0.55);\n    }\n}\n\n/* ----------------------------------------------------------------------------\n   The layer.\n\n   It covers the viewport and receives NO click: that is what lets the page\n   behave exactly as usual as long as the tool is not in annotation mode.\n   Each widget re-enables clicks for itself alone.\n   ---------------------------------------------------------------------------- */\n\n.ap-layer {\n    position: absolute;\n    inset: 0;\n    pointer-events: none;\n    font-family: var(--ap-font);\n    font-size: 14px;\n    line-height: 1.45;\n    color: var(--ap-text);\n    text-align: left;\n    -webkit-font-smoothing: antialiased;\n}\n\n.ap-layer button,\n.ap-layer input,\n.ap-layer textarea {\n    font-family: inherit;\n    font-size: inherit;\n    line-height: inherit;\n    color: inherit;\n    margin: 0;\n    box-sizing: border-box;\n}\n\n/* ----------------------------------------------------------------------------\n   The button: the only thing visible when the tool is at rest.\n   ---------------------------------------------------------------------------- */\n\n.ap-button {\n    position: fixed;\n    right: 16px;\n    bottom: 16px;\n    display: inline-flex;\n    align-items: center;\n    gap: 8px;\n    padding: 9px 14px;\n    border: 1px solid var(--ap-border);\n    border-radius: 999px;\n    background: var(--ap-bg);\n    color: var(--ap-text);\n    box-shadow: var(--ap-shadow);\n    cursor: pointer;\n    pointer-events: auto;\n    opacity: 0.92;\n    transition: opacity 0.15s ease, transform 0.15s ease;\n}\n\n.ap-button:hover,\n.ap-button:focus-visible {\n    opacity: 1;\n    transform: translateY(-1px);\n}\n\n.ap-button:focus-visible {\n    outline: 2px solid var(--ap-accent);\n    outline-offset: 2px;\n}\n\n.ap-button[aria-pressed=\"true\"] {\n    background: var(--ap-accent);\n    border-color: var(--ap-accent);\n    color: var(--ap-accent-text);\n    opacity: 1;\n}\n\n.ap-button-dot {\n    display: inline-block;\n    width: 8px;\n    height: 8px;\n    border-radius: 50%;\n    background: var(--ap-accent);\n    flex: none;\n}\n\n.ap-button[aria-pressed=\"true\"] .ap-button-dot {\n    background: var(--ap-accent-text);\n}\n\n.ap-button-count {\n    padding: 1px 7px;\n    border-radius: 999px;\n    background: var(--ap-bg-raised);\n    color: var(--ap-text-soft);\n    font-size: 12px;\n}\n\n.ap-button[aria-pressed=\"true\"] .ap-button-count {\n    background: rgba(255, 255, 255, 0.22);\n    color: var(--ap-accent-text);\n}\n\n/* ----------------------------------------------------------------------------\n   The pointing highlight.\n\n   It is DRAWN HERE, from the coordinates of the element being pointed at.\n   Nothing is put on the element itself: no class, no attribute, no style. So\n   the site cannot move by a single pixel because of the pointing.\n   ---------------------------------------------------------------------------- */\n\n.ap-highlight {\n    position: fixed;\n    border: 2px solid var(--ap-accent);\n    border-radius: 3px;\n    background: var(--ap-accent-veil);\n    pointer-events: none;\n    display: none;\n}\n\n.ap-highlight-label {\n    position: fixed;\n    max-width: 320px;\n    padding: 4px 8px;\n    border-radius: 6px;\n    background: var(--ap-accent);\n    color: var(--ap-accent-text);\n    font-size: 12px;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    pointer-events: none;\n    display: none;\n    box-shadow: var(--ap-shadow);\n}\n\n/* ----------------------------------------------------------------------------\n   The zones a note can be written in (data-zone), while annotation mode is on.\n\n   DISCREET ON PURPOSE: a dashed line and no fill. The page under review is\n   what the reviewer is reading, and a veil over every open area would tint\n   the very colours they may be writing about. Drawn from coordinates, like\n   the highlight: nothing is put on the site's element.\n   ---------------------------------------------------------------------------- */\n\n.ap-zone {\n    position: fixed;\n    border: 1px dashed var(--ap-accent);\n    border-radius: 4px;\n    opacity: 0.6;\n    pointer-events: none;\n    box-sizing: border-box;\n}\n\n.ap-zone-notice {\n    position: fixed;\n    max-width: 280px;\n    padding: 6px 10px;\n    border: 1px solid var(--ap-border);\n    border-radius: 6px;\n    background: var(--ap-bg);\n    color: var(--ap-text);\n    font-size: 13px;\n    box-shadow: var(--ap-shadow);\n    pointer-events: none;\n    display: none;\n}\n\n/* ----------------------------------------------------------------------------\n   The markers: \"there are already notes here\".\n   ---------------------------------------------------------------------------- */\n\n.ap-marker {\n    position: fixed;\n    min-width: 22px;\n    height: 22px;\n    padding: 0 6px;\n    border: 2px solid var(--ap-bg);\n    border-radius: 999px;\n    background: var(--ap-accent);\n    color: var(--ap-accent-text);\n    font-size: 12px;\n    font-weight: 700;\n    line-height: 18px;\n    text-align: center;\n    cursor: pointer;\n    pointer-events: auto;\n    box-shadow: var(--ap-shadow);\n}\n\n/* THE STATE, IN THE BADGE ITSELF. The rule above is the OPEN state -- work to\n   do -- and it stays the tool's accent, because that is what a badge on a page\n   has always meant here. The other two are read against it:\n\n     pending  filled amber. Resolved, not deployed: the defect is still on the\n              screen the reader is looking at, and it is the one state worth\n              catching an eye that was not looking for it.\n     done     hollow, in the soft ink. History: there, countable, and not\n              asking for anything.\n\n   THE COLOUR IS NEVER ALONE. The count is written in the badge and the state\n   is spelled out in its accessible name -- a badge that said \"still to fix\"\n   by hue only would say nothing at all to a good part of its readers. */\n.ap-marker-pending {\n    background: var(--ap-pending-fill);\n}\n.ap-marker-done {\n    background: var(--ap-bg-soft);\n    color: var(--ap-text-soft);\n    font-weight: 600;\n    /* The 2px border is the halo against the page and cannot be spent on the\n       outline, so the outline is drawn inside. */\n    box-shadow: var(--ap-shadow), inset 0 0 0 1px var(--ap-border);\n}\n\n.ap-marker:focus-visible {\n    outline: 2px solid var(--ap-accent-dark);\n    outline-offset: 2px;\n}\n\n/* NEW SINCE THE READER LAST LOOKED: a small dot at the corner of the number.\n   No animation -- on a phone that is noise, not a signal. The accent-coloured\n   halo separates the dot from the badge whatever state colour it carries, and\n   the light centre keeps it visible even on the accent badge itself. It clears\n   the moment the note is opened. */\n.ap-marker-dot {\n    position: absolute;\n    top: -3px;\n    right: -3px;\n    width: 9px;\n    height: 9px;\n    border-radius: 999px;\n    background: var(--ap-accent-text);\n    box-shadow: 0 0 0 2px var(--ap-accent);\n    pointer-events: none;\n}\n\n/* ----------------------------------------------------------------------------\n   The panel.\n   ---------------------------------------------------------------------------- */\n\n.ap-panel {\n    position: fixed;\n    top: 12px;\n    right: 12px;\n    bottom: 72px;\n    width: 360px;\n    max-width: calc(100vw - 24px);\n    display: none;\n    flex-direction: column;\n    border: 1px solid var(--ap-border);\n    border-radius: var(--ap-radius);\n    background: var(--ap-bg);\n    box-shadow: var(--ap-shadow);\n    pointer-events: auto;\n    overflow: hidden;\n}\n\n.ap-panel.ap-open {\n    display: flex;\n}\n\n/* The other side. Two positions, right and left, and no third one: in\n   annotation mode the layer takes every click, so every pixel of panel is a\n   pixel of page that can no longer be pointed at. A floating panel would\n   only move that loss around.\n\n   \"bottom\" IS NOT REDECLARED, on purpose: the panel keeps the same 72 px of\n   clearance above the floating button either way, and that clearance is the\n   same on both sides because the button moves WITH it.\n\n   AND THE BUTTON MOVES WITH IT, which was decided the other way first. The\n   argument for leaving it was that it is the tool's only visible trace at\n   rest, so an anchor that moved would stop being one. The owner's answer,\n   and it is the better one: \"move left\" is asked of the TOOL, not of half of\n   it. A panel on one edge and the control that opens it on the other makes\n   the eye cross the whole window for one gesture, and somebody who set the\n   side set it for the tool.\n\n   TWO THINGS THIS RULE DEPENDS ON, both fragile:\n     - it is written with ONE class, so it weighs exactly what \".ap-panel\"\n       weighs;\n     - it is written BEFORE the narrow block below.\n   Reverse either and it wins under 560 px, where the panel is a bottom band\n   spanning the width -- and a panel pinned to the left there is the full-\n   height panel whose defect at 375 px is described in that block. */\n.ap-left {\n    right: auto;\n    left: 12px;\n}\n/* The button follows, and it is put on the LAYER and not on the panel: the\n   button is not inside the panel, so the side has to be readable from a\n   common ancestor. Same offset mirrored, same bottom -- only the edge\n   changes. */\n.ap-layer.ap-left-side .ap-button {\n    right: auto;\n    left: 16px;\n}\n\n/* ----------------------------------------------------------------------------\n   DOCKED (the `container` option): the panel FILLS the element the host page\n   handed over, and there is no floating button -- the page opens and closes the\n   tool. One class, added only when `container` is set (buildUi), so none of the\n   floating layout above is touched without it.\n\n   Two classes of specificity, so it wins over the edge-card rules and over the\n   narrow-screen bottom band below: inside a container, the container's own box\n   is what decides the size, not the viewport. The markers, the highlight and\n   the pointing stay viewport-fixed and are untouched here -- only the panel\n   moves from a floating card to a fill.\n   ---------------------------------------------------------------------------- */\n.ap-docked .ap-button { display: none; }\n.ap-docked .ap-side-toggle { display: none; }\n.ap-docked .ap-panel {\n    position: absolute;\n    inset: 0;\n    width: auto;\n    max-width: none;\n    border: 0;\n    border-radius: 0;\n    box-shadow: none;\n}\n\n.ap-panel-header {\n    display: flex;\n    align-items: baseline;\n    gap: 8px;\n    padding: 12px 14px;\n    border-bottom: 1px solid var(--ap-border);\n    background: var(--ap-bg-soft);\n}\n\n.ap-panel-title {\n    font-size: 15px;\n    font-weight: 600;\n    flex: 1 1 auto;\n}\n\n/* -- what the whole project holds ---------------------------------------\n   THE FIRST LINE OF THE FOOTER, on its own row. The footer is a flex row of\n   short things -- a name, two buttons -- so this takes the whole width and the\n   rest wraps under it. No ground and no border of its own: it is IN the footer,\n   not beside it. */\n/* The retention line, when there is one. `:empty` rather than a class the\n   script has to add and remove: the element is always there, and CSS decides\n   whether it takes any room -- so a server that deletes nothing costs the\n   panel exactly nothing. */\n.ap-panel-keeps { margin-top: 6px; color: var(--ap-text-soft); }\n.ap-panel-keeps:empty { display: none; }\n\n.ap-panel-footer { flex-wrap: wrap; }\n\n/* WHO YOU ARE SIGNING AS, ON A LINE OF ITS OWN. `flex-basis: 100%` is the same\n   device the block above uses, and for the same reason: the footer is one\n   wrapping row and everything in it was being strung end to end. */\n.ap-foot-who {\n    flex-basis: 100%;\n    display: flex; align-items: baseline; gap: 8px;\n}\n\n/* -- the list of notes -------------------------------------------------\n   A ROW, AND EVERY ROW IS A BUTTON. Not a card with a link in it: the whole\n   line is the target, which is what a list of things to open should be, and it\n   is reachable with a keyboard for free.\n\n   THE EXCERPT TAKES THE ROOM AND FOLDS TO ONE LINE. What a note is about can\n   be a paragraph; what a list can show is a line. The author keeps a fixed\n   place at the end so the eye can run down it. */\n.ap-row {\n    display: flex; align-items: baseline; gap: 8px;\n    width: 100%; margin: 0 0 4px; padding: 8px 10px;\n    border: 1px solid var(--ap-border); border-radius: 8px;\n    background: var(--ap-bg); color: var(--ap-text);\n    font: inherit; text-align: left; cursor: pointer;\n    transition: border-color .15s ease, background-color .15s ease;\n}\n.ap-row:hover { background: var(--ap-bg-soft); border-color: var(--ap-accent); }\n.ap-row:focus-visible { outline: 2px solid var(--ap-accent); outline-offset: 2px; }\n.ap-row-about {\n    flex: 1; min-width: 0;\n    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;\n}\n.ap-row-who { flex: none; font-size: 12px; color: var(--ap-text-soft); }\n/* THE STATE, AS A DOT. Three of them, and the middle one is the one that must\n   not read as done: resolved but not deployed is a defect still on screen. The\n   accessible name spells all three out -- a colour is not a fact for\n   everybody. */\n.ap-row-dot {\n    flex: none; width: 8px; height: 8px; border-radius: 999px;\n    background: var(--ap-accent); align-self: center;\n}\n.ap-row-pending .ap-row-dot { background: var(--ap-text-soft); }\n.ap-row-done .ap-row-dot { background: transparent; border: 1px solid var(--ap-border); }\n.ap-row-done .ap-row-about { color: var(--ap-text-soft); }\n/* NEW SINCE THE READER LAST LOOKED: the card is ringed in the accent, nothing\n   more -- discreet, no animation. The inset ring sits on top of the 1px border\n   so it never shifts the row, and it clears the moment the note is opened. */\n.ap-row-new { border-color: var(--ap-accent); box-shadow: inset 0 0 0 1px var(--ap-accent); }\n@media (prefers-reduced-motion: reduce) { .ap-row { transition: none; } }\n\n/* -- a window that is not the panel --------------------------------------\n   IT FLOATS OVER THE PAGE, and that is the point: the panel is a band down one\n   edge, and what goes in here is not about the page beside it. Fixed rather\n   than absolute -- the reader scrolls the page under it, and a window that\n   scrolled away with the article would have to be chased.\n\n   ABOVE THE PANEL AND BELOW NOTHING. It is opened from the panel's footer, so\n   it must cover it; the tool's own layer already sits above the site.\n\n   WIDTH: it is read, not filled in. 26rem is a paragraph, and min() keeps it\n   inside a phone without a media query. */\n.ap-pop {\n    position: fixed; z-index: 3;\n    /* THE LAYER IS `pointer-events: none` so the site underneath keeps working,\n       and every piece that must be reachable turns it back on. Without this\n       line the window is a picture: no click on its buttons, and no drag on its\n       bar -- which is exactly how it behaved when first measured. */\n    pointer-events: auto;\n    width: min(26rem, calc(100vw - 24px));\n    max-height: calc(100vh - 24px);\n    display: flex; flex-direction: column;\n    border: 1px solid var(--ap-border); border-radius: 12px;\n    background: var(--ap-bg); color: var(--ap-text);\n    box-shadow: 0 18px 48px rgba(0, 0, 0, .22);\n    overflow: hidden;\n}\n/* THE HANDLE. `touch-action: none` is what makes a finger drag the window\n   instead of scrolling the page under it -- without it the browser claims the\n   gesture before the first pointermove arrives. */\n.ap-pop-bar {\n    display: flex; align-items: center; gap: 8px;\n    padding: 8px 12px;\n    border-bottom: 1px solid var(--ap-border);\n    background: var(--ap-bg-soft);\n    cursor: grab; touch-action: none; user-select: none;\n}\n.ap-pop-moving .ap-pop-bar { cursor: grabbing; }\n.ap-pop-title { flex: 1; font-size: 13px; font-weight: 650; }\n/* `min-height: 0` is what makes the scroll happen INSIDE the window rather\n   than the window growing past its own height: a flex item does not shrink\n   below its content without it, and the end of a long note would be behind\n   the bottom edge with nothing to scroll. */\n.ap-pop-body { flex: 1 1 auto; min-height: 0; padding: 12px; overflow: auto; }\n/* The one line that says why the page stayed where it was. Drawn as the panel\n   draws its own help text, not as an alert: nothing has gone wrong. */\n.ap-why {\n    margin: 0 0 10px; padding: 8px 10px;\n    border-radius: 8px; background: var(--ap-bg-soft);\n    color: var(--ap-text-soft); font-size: 12.5px;\n}\n/* THE CORNER, AND IT IS DRAWN RATHER THAN LEFT TO THE BROWSER. `resize: both`\n   would have done this in one line and does nothing under a finger on iOS; the\n   window is moved with pointer events for exactly that reason, and it is\n   resized with them too. Two hairlines, the shape everybody already reads as a\n   grip, in the same ink as the borders around it. */\n.ap-pop-grip {\n    position: absolute; right: 0; bottom: 0;\n    width: 18px; height: 18px;\n    cursor: nwse-resize; touch-action: none;\n    background:\n        linear-gradient(135deg, transparent 42%, var(--ap-border) 42%,\n                        var(--ap-border) 54%, transparent 54%),\n        linear-gradient(135deg, transparent 66%, var(--ap-border) 66%,\n                        var(--ap-border) 78%, transparent 78%);\n}\n.ap-pop-sizing { user-select: none; }\n.ap-pop-sizing .ap-pop-grip { cursor: nwse-resize; }\n/* Inside a window, the block is the window: no second frame around it. */\n.ap-pop-body .ap-config { margin: 0; padding: 0; border: 0; background: none; }\n.ap-pop-body .ap-forget { margin: 0; }\n.ap-pop-body .ap-panel-stats { margin: 0; }\n.ap-pop-body .ap-stats { margin: 0; }\n/* A WINDOW HAS ROOM, SO THE FILE GETS IT. In the panel this field was two or\n   four lines because the column had nothing to spare; here it can show the\n   whole thing without being scrolled. */\n.ap-pop-body .ap-code { min-height: 9.5em; }\n\n/* -- the file the assistant needs ---------------------------------------\n   Drawn like the other block the panel opens in its body -- a title, a\n   sentence, the thing itself, two buttons -- so nothing here is a new shape to\n   learn. The last line is the warning, and it is a line and not a dialog: the\n   reviewer asked for this file. */\n.ap-config {\n    margin: 10px 0 0; padding: 12px;\n    border: 1px solid var(--ap-border); border-radius: 10px;\n    background: var(--ap-bg-soft);\n}\n/* The warning is a line at the tool's own soft ink, not in an alert colour:\n   the reviewer asked for this file, they are not being warned off it. There is\n   no --ap-warn token and this does not invent one. */\n.ap-config .ap-warn { margin-top: 10px; }\n.ap-panel-stats {\n    flex-basis: 100%;\n    display: flex; flex-wrap: wrap; gap: 4px 18px;\n    margin-bottom: 4px;\n}\n.ap-stat { display: inline-flex; align-items: baseline; gap: 5px; }\n/* The row says what it counts, once, and the three figures follow it. Without\n   it, \"3 / 2 / 1\" beside a panel about one page reads as being about that\n   page. */\n.ap-stat-label {\n    flex-basis: 100%; margin-bottom: 2px;\n    font-size: 11px; font-weight: 650; letter-spacing: .02em;\n    text-transform: uppercase; color: var(--ap-text-soft);\n}\n.ap-stat-n { font-size: 15px; font-weight: 650; color: var(--ap-text); }\n.ap-stat-w { font-size: 12px; color: var(--ap-text-soft); }\n/* UP TO THREE BLOCKS: this site, the server, every server. Each is a label and\n   the figures it holds, and the figures are the same size in all three. */\n.ap-stats { display: flex; flex-direction: column; gap: 14px; }\n.ap-stats-block { display: flex; flex-direction: column; gap: 4px; }\n.ap-stats .ap-panel-stats { margin-bottom: 0; }\n/* What follows a label on its line -- \"updated daily\" -- is about the label,\n   not part of it: lower case, lighter, after a dot. */\n.ap-stat-aside { font-weight: 400; letter-spacing: 0; text-transform: none; }\n.ap-stat-aside::before { content: \"\\00b7\"; margin: 0 6px; }\n/* THE LAST BLOCK IS NOT THIS SERVER'S. A soft ground sets it apart from the\n   two above it, which are; nothing about it is larger. */\n.ap-stats-world {\n    margin: 0 -8px; padding: 8px;\n    background: var(--ap-bg-soft); border-radius: 8px;\n}\n.ap-panel-instructions {\n    padding: 10px 14px;\n    border-bottom: 1px solid var(--ap-border);\n    color: var(--ap-text-soft);\n    font-size: 13px;\n}\n\n.ap-panel-body {\n    flex: 1 1 auto;\n    overflow-y: auto;\n    overscroll-behavior: contain;\n    padding: 4px 14px 14px;\n}\n\n.ap-panel-footer {\n    padding: 8px 14px;\n    border-top: 1px solid var(--ap-border);\n    background: var(--ap-bg-soft);\n    color: var(--ap-text-soft);\n    font-size: 12px;\n    display: flex;\n    align-items: center;\n    gap: 8px;\n}\n\n.ap-section-title {\n    margin: 14px 0 6px;\n    color: var(--ap-text-soft);\n    font-size: 12px;\n    font-weight: 600;\n    text-transform: uppercase;\n    letter-spacing: 0.04em;\n}\n\n.ap-section-help {\n    margin: 0 0 8px;\n    color: var(--ap-text-soft);\n    font-size: 12px;\n}\n\n.ap-empty {\n    margin: 16px 0;\n    color: var(--ap-text-soft);\n}\n\n/* ----------------------------------------------------------------------------\n   THE MODE BADGE: one word, drawn in both modes, at the top of every draw.\n\n   It replaced a paragraph that only the public mode ever drew. Two things\n   were wrong with that: secure mode said nothing, so the panel never told a\n   reviewer which of the two they were in; and a paragraph pinned to the top\n   for ever is skipped after the second reading, while a single word is not.\n\n   IT IS NOT A BUTTON AND MUST NOT LOOK LIKE ONE. No shadow, no pressed\n   state, cursor stays default: there is nothing to press. What it does have\n   is a focus ring, because it takes focus -- the description below has to be\n   reachable without a pointer, and that is the only reason it is focusable.\n   ---------------------------------------------------------------------------- */\n\n.ap-mode {\n    /* The frame the description is positioned against. It spans the width of\n       the panel body, so a description pinned to its two edges cannot spill\n       sideways out of a body that scrolls -- and a scrolling body clips both\n       axes, not just the one it scrolls. */\n    position: relative;\n    margin: 4px 0 10px;\n}\n\n.ap-mode-chip {\n    display: inline-block;\n    padding: 2px 9px 3px;\n    border: 1px solid var(--ap-border);\n    border-radius: 999px;\n    background: var(--ap-bg-soft);\n    color: var(--ap-text-soft);\n    font-size: 11px;\n    font-weight: 600;\n    letter-spacing: 0.05em;\n    text-transform: uppercase;\n    cursor: default;\n}\n\n/* The public badge is the one that carries a consequence, so it is the one\n   that is coloured -- in the tool's own accent, not in the alert colours: a\n   public key is a choice somebody made on purpose, not an incident. Secure\n   keeps the quiet frame: it is the case where nothing is being said. */\n/* The same ring as every other focusable thing in the panel. It is the only\n   visual proof, for somebody arriving by Tab, that this word is where their\n   focus went. */\n.ap-mode-chip:focus-visible {\n    outline: 2px solid var(--ap-accent);\n    outline-offset: 2px;\n}\n\n/* Plain wears the same coat as public, and for the same reason: both are a\n   choice somebody made on purpose, and both carry a consequence for whoever\n   is about to write. Neither is an incident, so neither takes an alert\n   colour. They cannot both be true at once. */\n.ap-mode-public .ap-mode-chip,\n.ap-mode-plain .ap-mode-chip {\n    border-color: var(--ap-accent);\n    background: var(--ap-accent-veil);\n    color: var(--ap-accent-dark);\n}\n\n/* The description. Hidden by DEFAULT and shown on demand, and hidden in a way\n   that leaves it readable to a screen reader: it is the badge's\n   aria-describedby target, and an accessible description is computed from the\n   referenced element whether or not it is painted. It is taken out of the\n   layout entirely (absolute) so that showing it moves not one pixel of the\n   list underneath -- a tooltip that pushes the notes down is a tooltip that\n   makes people lose their place. */\n.ap-mode-tip {\n    position: absolute;\n    z-index: 2;\n    top: calc(100% + 6px);\n    left: 0;\n    right: 0;\n    padding: 8px 10px;\n    border: 1px solid var(--ap-border);\n    border-radius: var(--ap-radius);\n    background: var(--ap-bg-raised);\n    color: var(--ap-text);\n    box-shadow: var(--ap-shadow);\n    font-size: 12px;\n    font-weight: 400;\n    letter-spacing: normal;\n    text-transform: none;\n    line-height: 1.45;\n    opacity: 0;\n    visibility: hidden;\n    transform: translateY(-3px);\n    transition: opacity 0.12s ease, transform 0.12s ease, visibility 0s linear 0.12s;\n    pointer-events: none;\n}\n\n/* BOTH, and the keyboard one is not the afterthought: :focus-visible is what\n   makes the sentence reachable by somebody who never touches a pointer. */\n.ap-mode-chip:hover ~ .ap-mode-tip,\n.ap-mode-chip:focus-visible ~ .ap-mode-tip {\n    opacity: 1;\n    visibility: visible;\n    transform: none;\n    transition: opacity 0.12s ease, transform 0.12s ease, visibility 0s;\n}\n\n@media (prefers-reduced-motion: reduce) {\n    .ap-mode-tip {\n        transform: none;\n        transition: none;\n    }\n    .ap-mode-chip:hover ~ .ap-mode-tip,\n    .ap-mode-chip:focus-visible ~ .ap-mode-tip {\n        transition: none;\n    }\n}\n\n/* The \"a newer client exists\" line and the \"this server speaks another\n   format\" line are the same object on screen: a standing statement about what\n   one is looking at, above the notes and above the failures. One rule, so\n   they cannot drift apart -- and the second one joins it rather than\n   inventing a colour, precisely because a protocol disagreement is a fact\n   about the project, not an incident.\n\n   Deliberately NOT the alert colours: neither is a failure, and an alarm that\n   never goes away stops being read. */\n.ap-upgrade,\n.ap-format {\n    margin: 0 0 10px;\n    padding: 8px 10px;\n    border: 1px solid var(--ap-border);\n    border-radius: var(--ap-radius);\n    background: var(--ap-bg-soft);\n    color: var(--ap-text-soft);\n    font-size: 12px;\n    line-height: 1.45;\n}\n\n/* ----------------------------------------------------------------------------\n   A note, and its replies.\n   ---------------------------------------------------------------------------- */\n\n.ap-note {\n    margin: 8px 0;\n    padding: 10px 12px;\n    border: 1px solid var(--ap-border);\n    border-radius: var(--ap-radius);\n    background: var(--ap-bg);\n}\n\n.ap-note.ap-orphan {\n    background: var(--ap-bg-soft);\n}\n\n\n.ap-note-header {\n    display: flex;\n    align-items: baseline;\n    gap: 8px;\n    flex-wrap: wrap;\n}\n\n.ap-note-author {\n    font-weight: 600;\n}\n\n.ap-note-date {\n    color: var(--ap-text-soft);\n    font-size: 12px;\n}\n\n.ap-note-target {\n    margin: 4px 0 0;\n    color: var(--ap-text-soft);\n    font-size: 12px;\n    font-style: italic;\n    overflow-wrap: anywhere;\n}\n\n.ap-note-text {\n    margin: 6px 0 0;\n    white-space: pre-wrap;\n    overflow-wrap: anywhere;\n}\n\n.ap-note-actions {\n    margin-top: 8px;\n    display: flex;\n    gap: 8px;\n    flex-wrap: wrap;\n}\n\n.ap-replies {\n    margin: 8px 0 0;\n    padding-left: 10px;\n    border-left: 2px solid var(--ap-border);\n}\n\n.ap-reply {\n    margin: 8px 0 0;\n}\n\n/* ----------------------------------------------------------------------------\n   The form, anchored near the element pointed at.\n   ---------------------------------------------------------------------------- */\n\n.ap-form {\n    position: fixed;\n    width: 340px;\n    max-width: calc(100vw - 24px);\n    display: none;\n    flex-direction: column;\n    gap: 8px;\n    padding: 14px;\n    border: 1px solid var(--ap-border);\n    border-radius: var(--ap-radius);\n    background: var(--ap-bg);\n    box-shadow: var(--ap-shadow);\n    pointer-events: auto;\n}\n\n.ap-form.ap-open {\n    display: flex;\n}\n\n/* THE NEW-NOTE FORM, SHOWN IN THE PANEL. Only in frame mode: the clicked\n   element is in another document, so the form cannot float over it (decision\n   A, FRAME-DESIGN). It is then a child of the panel and fills it, over the\n   list, with the panel's own surface -- the panel is a positioning context\n   (fixed when floating, absolute when docked), so inset:0 means \"fill it\".\n   This class is never added in the ordinary tool, so none of the floating\n   rules above move. */\n.ap-form-in-panel {\n    position: absolute;\n    inset: 0;\n    width: auto;\n    max-width: none;\n    border: 0;\n    border-radius: 0;\n    box-shadow: none;\n    overflow: auto;\n    z-index: 2;\n}\n\n.ap-form-title {\n    font-size: 15px;\n    font-weight: 600;\n}\n\n.ap-form-target {\n    color: var(--ap-text-soft);\n    font-size: 12px;\n    font-style: italic;\n    overflow-wrap: anywhere;\n}\n\n.ap-label {\n    display: block;\n    margin-bottom: 3px;\n    font-size: 12px;\n    font-weight: 600;\n    color: var(--ap-text-soft);\n}\n\n.ap-help {\n    margin: 3px 0 0;\n    font-size: 12px;\n    color: var(--ap-text-soft);\n}\n\n.ap-field,\n.ap-area {\n    width: 100%;\n    padding: 8px 10px;\n    border: 1px solid var(--ap-border);\n    border-radius: 8px;\n    background: var(--ap-bg-soft);\n    color: var(--ap-text);\n}\n\n.ap-field:focus,\n.ap-area:focus {\n    outline: 2px solid var(--ap-accent);\n    outline-offset: 1px;\n}\n\n.ap-area {\n    min-height: 92px;\n    resize: vertical;\n}\n\n.ap-actions {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    flex-wrap: wrap;\n}\n\n.ap-counter {\n    margin-left: auto;\n    font-size: 12px;\n    color: var(--ap-text-soft);\n}\n\n/* ----------------------------------------------------------------------------\n   Buttons.\n   ---------------------------------------------------------------------------- */\n\n.ap-primary,\n.ap-secondary,\n.ap-link {\n    border-radius: 8px;\n    cursor: pointer;\n    pointer-events: auto;\n}\n\n.ap-primary {\n    padding: 8px 14px;\n    border: 1px solid var(--ap-accent);\n    background: var(--ap-accent);\n    color: var(--ap-accent-text);\n    font-weight: 600;\n}\n\n.ap-primary:hover {\n    background: var(--ap-accent-dark);\n    border-color: var(--ap-accent-dark);\n}\n\n.ap-secondary {\n    padding: 8px 14px;\n    border: 1px solid var(--ap-border);\n    background: var(--ap-bg);\n    color: var(--ap-text);\n}\n\n.ap-secondary:hover {\n    background: var(--ap-bg-raised);\n}\n\n.ap-link {\n    padding: 2px 4px;\n    border: 0;\n    background: none;\n    color: var(--ap-accent);\n    text-decoration: underline;\n    font-size: 13px;\n}\n\n.ap-primary:disabled,\n.ap-secondary:disabled,\n.ap-link:disabled {\n    opacity: 0.6;\n    cursor: default;\n}\n\n.ap-primary:focus-visible,\n.ap-secondary:focus-visible,\n.ap-link:focus-visible {\n    outline: 2px solid var(--ap-accent);\n    outline-offset: 2px;\n}\n\n/* ----------------------------------------------------------------------------\n   The failures.\n\n   They are RED, at the top of the block concerned, and carry the message the\n   server returned as it stands: that is how a non-technical team learns that\n   its note is not saved, instead of believing it is.\n   ---------------------------------------------------------------------------- */\n\n.ap-error {\n    margin: 8px 0;\n    padding: 10px 12px;\n    border: 1px solid var(--ap-alert-border);\n    border-radius: var(--ap-radius);\n    background: var(--ap-alert-bg);\n    color: var(--ap-alert-text);\n}\n\n.ap-error-title {\n    font-weight: 700;\n    margin-bottom: 4px;\n}\n\n.ap-error-detail {\n    margin: 6px 0 0;\n    white-space: pre-wrap;\n    overflow-wrap: anywhere;\n    font-size: 13px;\n}\n\n.ap-error .ap-link {\n    color: var(--ap-alert-text);\n}\n\n/* ----------------------------------------------------------------------------\n   Narrow: the panel takes the full width, and so does the form.\n   ---------------------------------------------------------------------------- */\n\n/* ----------------------------------------------------------------------------\n   Narrow.\n\n   DEFECT OBSERVED at 375 px wide: a panel taking the full height covers the\n   whole page, and no element can be pointed at any more -- every click lands\n   on the panel. So it becomes a bottom band, which leaves the top half of\n   the viewport free; one scrolls the page there to bring the wanted element\n   into view. The form, for its part, hides the panel while typing (see\n   notes.js): on a screen that size, writing and reading the list at the same\n   time does not hold.\n   ---------------------------------------------------------------------------- */\n\n/* On a narrow screen the panel becomes a bottom band and the form takes the\n   full width.\n\n   THE WIDTH CEILING IS KEPT, and it comes from a measured defect: \"left: 8;\n   right: 8\" sizes the element against its CONTAINING BLOCK, which the host\n   site's horizontal overflow can make wider than the visible window.\n   Measured, in mobile emulation at 390 px: the site overflows to 407 px\n   (with the tool and without it), and the panel came out 391 px wide\n   starting at 8, that is 9 px off screen. \"100vw\" is the window, not the\n   containing block: the ceiling therefore does nothing when the site does\n   not overflow, and pulls the width back when it does. */\n@media (max-width: 560px) {\n    .ap-panel {\n        top: auto;\n        right: 8px;\n        left: 8px;\n        bottom: 66px;\n        height: 52vh;\n        width: auto;\n        max-width: calc(100vw - 16px);\n    }\n\n    /* A band spanning the width has no side, so the choice is inert here and\n       the button says so by not being there. Offering a control that visibly\n       does nothing is worse than offering none. The stored side is untouched:\n       it is waiting for the wide screen it was chosen on. */\n    .ap-side-toggle {\n        display: none;\n    }\n\n    .ap-form {\n        left: 8px;\n        right: 8px;\n        width: auto;\n        max-width: calc(100vw - 16px);\n    }\n}\n\n@media (prefers-reduced-motion: reduce) {\n    .ap-button {\n        transition: none;\n    }\n}\n\n/* The failure shows without opening the panel: the button's dot changes\n   colour. A team that does not click must be able to see that something is\n   wrong. */\n.ap-button.ap-failed .ap-button-dot {\n    background: var(--ap-alert-text);\n}\n\n.ap-button.ap-failed {\n    border-color: var(--ap-alert-border);\n}\n\n/* Signature reminder, in the note form.\n   The name was shown at the foot of the panel only: invisible at the moment\n   one writes. A user reported not knowing which name they were writing\n   under. */\n.ap-form-signature {\n    display: flex; align-items: center; gap: .5rem; flex-wrap: wrap;\n    margin: 0 0 .6rem; font-size: .85rem; opacity: .8;\n}\n\n/* Resolution state, said on the card.\n   Two cases NOT to be confused: resolved and online, resolved but not\n   deployed yet. The second keeps the defect on the reviewer's screen; hiding\n   it or announcing it as fixed would cost them their trust in the tool. */\n.ap-state-mark {\n    display: inline-block; margin: 0 0 .5rem;\n    padding: .15rem .55rem; border-radius: 4px;\n    font-size: .75rem; font-weight: 600; letter-spacing: .02em;\n}\n.ap-note.ap-resolved { opacity: .72; }\n.ap-note.ap-resolved .ap-state-mark {\n    color: var(--ap-done-ink); background: var(--ap-done-veil);\n}\n.ap-note.ap-resolved-pending .ap-state-mark {\n    color: var(--ap-pending-ink); background: var(--ap-pending-veil);\n}\n/* The \"it is fixed\" / \"reopen\" block, opened under the card. Same shape as\n   the reply block: it is the same gesture, one answers a note. */\n.ap-resolve,\n.ap-reply-form {\n    margin-top: .6rem;\n    padding-top: .6rem;\n    border-top: 1px solid var(--ap-border);\n}\n\n/* The question asked before the key is dropped, at the foot of the list.\n   Framed like the resolution block -- it is the same shape of gesture, one\n   answers before something changes -- and set apart from the notes above it,\n   because it is not about a note. */\n.ap-forget {\n    margin-top: 1rem;\n    padding-top: .6rem;\n    border-top: 1px solid var(--ap-border);\n}\n\n.ap-forget .ap-actions {\n    margin-top: .5rem;\n}\n\n.ap-history-toggle {\n    display: block; width: 100%; margin: 1rem 0 .25rem;\n    padding: .5rem .75rem; border: 1px dashed currentColor; border-radius: 6px;\n    background: none; color: inherit; font: inherit; opacity: .7; cursor: pointer;\n}\n.ap-history-toggle:hover { opacity: 1; }\n\n\n/* ----------------------------------------------------------------------------\n   Setup and pasting the salt.\n\n   These are the only screens where something is copied by hand. Everything\n   there is SELECTABLE and monospaced: a 43-character salt copied wrong\n   cannot be recovered, and nothing helps less than a font that confuses I, l\n   and 1.\n   ---------------------------------------------------------------------------- */\n\n.ap-panel-wide {\n    width: 560px;\n}\n\n.ap-copy {\n    display: flex;\n    align-items: flex-start;\n    gap: 8px;\n    margin: 0 0 12px;\n}\n\n.ap-code {\n    flex: 1 1 auto;\n    width: 100%;\n    padding: 8px 10px;\n    border: 1px solid var(--ap-border);\n    border-radius: 8px;\n    background: var(--ap-bg-soft);\n    color: var(--ap-text);\n    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, \"Liberation Mono\",\n                 monospace;\n    font-size: 12.5px;\n    line-height: 1.5;\n    resize: vertical;\n    white-space: pre;\n    overflow-x: auto;\n}\n\n.ap-code:focus-visible {\n    outline: 2px solid var(--ap-accent);\n    outline-offset: 1px;\n}\n\n@media (max-width: 560px) {\n    .ap-panel-wide {\n        width: auto;\n    }\n\n    .ap-copy {\n        flex-direction: column;\n    }\n}\n";

    /* ==== 00-preamble.js ==== */

    /* -- 0. Where am I, which project, and therefore where is the API --------
       Nothing below is guessed. Everything is DECLARED, because a client served
       by a CDN can no longer deduce anything from its own address: that address
       says nothing about the site under review.

       TWO SOURCES CAN CARRY THAT DECLARATION, and the tag is the standard one:

         the tag    <script src="..." data-server="..." data-key="...">, read
                    through document.currentScript. Everything in this repository
                    that hands out a configuration hands out a tag.

         the page   window.annotepageConfig = { server: '...', key: '...' },
                    declared before the client is loaded.

       WHY THE SECOND ONE EXISTS. document.currentScript is null whenever this
       file was not loaded by a classic <script src>: a "combine JS" option, an
       asset pipeline that concatenates, a bundler, type="module". Until this
       existed the client returned here and did nothing, WITH NOTHING SAID
       ANYWHERE -- which from the outside cannot be told apart from a tool nobody
       installed. That silence is the defect being fixed here.

       The rule of silence itself is kept, because it is a principle and not the
       bug: this client never throws inside a host page, never draws anything it
       was not asked for, and never writes over somebody else's console. What it
       does now is say ONE line, ONCE, when neither source is usable -- the one
       case where saying nothing leaves nobody anything to look at.

       THE NAME. window.annotepage IS ALREADY TAKEN: annotepage.com uses it for
       the console command that switches its own copy on and off. window.Annotepage
       is the label namespace (15-labels). annotepageConfig is neither of those.

       WHICH SOURCE WINS, AND WHY IT IS NEVER A MERGE. One of the two configures
       this copy WHOLE. Merging them setting by setting would produce a
       configuration that exists nowhere in one piece -- nobody reading the page
       could say what the tool is doing -- and it is exactly how a forgotten
       object silently changes the project of a tag somebody has just corrected.
       So:

         a tag, no object    the tag configures. This is every page that works
                             today, unchanged, down to the ../api.php fallback.
         an object, no tag   the object configures, and `server` is then required
                             (see THE SERVER ADDRESS).
         both                the tag configures, and the object MUST SAY THE SAME
                             THING: every setting it writes has to be written on
                             the tag, with the same value. Anything else is
                             refused and named. Two declarations that disagree are
                             two people who each believe they configured the tool,
                             and picking a winner buries one of them in a project
                             whose notes nobody will ever read -- the same reason
                             a tag carrying a key and a mismatched id is refused
                             rather than resolved (FORMAT.md section 1.5).
         neither             we stay out, and we say so once in the console. */

    /* ONE TOOL PER PAGE, HOWEVER MANY TIMES THIS FILE RUNS.

       A tag inside <body> is executed again by every router that swaps the body
       and re-activates its scripts -- Turbo, htmx's hx-boost, Livewire's
       wire:navigate, Astro's ClientRouter -- and a template can carry the tag
       twice. Each execution used to build a tool of its own: two pills, two sets
       of listeners on one page, one note sent twice.

       So the copy that boots first takes a slot ON THE DOCUMENT (85-pages), and
       keeps it for the life of the document. Any later copy finds it (below, once
       the tag and the object have been read, and before a single setting is
       judged) and does not start. Which of two things it says depends on what it
       carries:

         THE SAME CONFIGURATION -- same src, same settings on the tag, same
         object. That is a router executing the tag again, at every click, and it
         stands down in silence: a line per navigation would bury the console. It
         asks the running copy to look at the page again instead, since a
         re-executed tag is the plainest sign there is that the body just changed.

         ANOTHER CONFIGURATION -- another project, key, prefix, server or file. It
         stands down too, and says so ONCE for the document, however many
         different configurations follow it. One tool
         runs per page BY RULE: two projects on one site are two tags on two sets
         of pages, never two tags on one. The rule was nearly the other one --
         every configuration boots, each holds its own slot -- and it was set
         aside because two tools on a page share one body, one click, one history
         wrapper, and a reviewer who cannot tell which pill files where. What
         cannot be allowed is the silence: a second tag that quietly never starts
         is a project somebody believes is running.

         AN IDENTITY THIS COPY CANNOT READ -- a running copy that predates
         identities, or one that writes them another way -- is neither. Nothing
         can be said about it that is true, so nothing is said: a false "another
         configuration" is exactly what a CDN serving a newer release in the
         middle of a visit would print, on a page carrying one tag.

       NO TAKEOVER, EVEN WHEN THE OWNER IS OUT OF ITS data-path. Handing the
       document to whichever copy's prefix matches would make "which tool is on
       this page" depend on the order of navigations, and the owner coming back
       into its prefix would have to take it back. The first copy owns the
       document; the only release is the upgrade hand-over (80-upgrade).

       WHY THE DOCUMENT AND A REGISTERED SYMBOL. The document is what "one per
       page" means, and it outlives a body swap. Symbol.for gives two copies of
       this file -- two versions, from two addresses -- the same key without it
       being a name a site's script can overwrite by accident: window.Annotepage
       was the obvious place, and a page is allowed to assign that object whole
       (15-labels).

       THE CONTRACT BETWEEN COPIES IS
         { copy: { version, identity, recheck }, handedOver: [identity],
           refused: [identity] }
       and it is read by versions that do not exist yet. Adding to it is free;
       renaming a member breaks the copy that ships next to an older one.
       `refused` is non-empty once the warning has been said for the document --
       that is the whole of "once" -- and it keeps at most REFUSED_KEPT entries:
       a trace for whoever inspects the slot, not a list that grows at every
       navigation. */
    const INSTANCE_SLOT = Symbol.for('annotepage');

    /* THE SETTINGS, AND THE WHOLE LIST OF THEM. `data-` plus the name on a tag,
       the name alone in the object. Documented in the client's README, and
       client/tools/check.mjs refuses a list that has drifted from it.

       An unknown name is refused IN THE OBJECT ONLY, and the asymmetry is the
       point: a data- attribute is shared space -- the site's own scripts write
       there, annotepage.com marks its live tag with data-annotepage-on -- while
       window.annotepageConfig is ours alone, so a name we do not know there is a
       typo, and a typo that is ignored is a setting somebody believes they set. */
    const SETTINGS = ['server', 'project', 'key', 'setup', 'mode', 'path',
        'domains', 'version', 'environment', 'labels', 'zone', 'page',
        'author', 'container', 'publicnotice'];

    /* THE OBJECT-ONLY OPTIONS. Each carries a live JavaScript value -- a function,
       or an element -- that a data- attribute cannot hold and a tag therefore
       cannot declare: they are read from window.annotepageConfig alone, never from
       the tag. They are NOT part of what makes a configuration (COPY_IDENTITY
       leaves them out), because they are the host page wiring ITSELF to the tool,
       not a statement about which project runs here: two copies that differ only
       by them are the same configuration, and a router re-executing the tag does
       not bring a second tool.

       `container` is in SETTINGS above and not here, because it also has a string
       form -- a selector -- that a tag can carry; its element form is read beside
       these two (adoptObjectOption). Each is documented in the client's README,
       and client/tools/check.mjs refuses a list that has drifted from it. */
    const OBJECT_OPTIONS = ['frame', 'onChange'];

    /* Not "written": 60-ui already holds a local of that name, and a helper of the
       whole file shadowed inside one function is a reader's trap for nothing. */
    const declaredIn = (map, name) => Object.prototype.hasOwnProperty.call(map, name);

    /* WHAT THIS COPY STANDS DOWN FOR.

       The sentence goes to the console in English, for whoever has the developer
       tools open; the same fact is said on screen, in the page's language, by the
       screen 90-boot opens -- so the label is NAMED here and resolved there,
       because 15-labels has not been evaluated yet at this point in the file.

       Never an exception, in either half: a client that throws inside somebody
       else's page has broken that page, whatever it was right about. */
    let CONFIG_FAILURE = null;

    const complain = (sentence) => {
        try {
            if (window.console && window.console.warn) {
                window.console.warn('annotepage: ' + sentence);
            }
        } catch (e) { /* a console that refuses to be called is not our business */ }
    };

    const refuse = (label, values, sentence) => {
        // The FIRST cause, not the tenth: one broken setting usually makes the
        // next three look broken too, and a screen listing four problems sends
        // somebody fixing the three that were only consequences.
        if (CONFIG_FAILURE) return;
        CONFIG_FAILURE = { label: label, values: values };
        complain(sentence);
    };

    /* -- The two sources, read separately ----------------------------------- */

    /* A tag with no src carries no attributes worth reading either, and it is the
       same non-answer as no tag at all: an inline <script> that happens to be
       running is not where this client's settings live. */
    const script = (document.currentScript && document.currentScript.src)
        ? document.currentScript : null;
    const SCRIPT_SRC = script ? script.src : '';

    const declaredConfig = window.annotepageConfig;

    /* -- Is this document already somebody's? ---------------------------------
       Read HERE: after the two sources are in hand, and before anything below can
       write to the console about them. A refused configuration executed again by
       a router must not repeat its warning at every click either.

       WHAT A CONFIGURATION IS, for this comparison: the file, every setting the
       tag carries, and the object. Read before adoption -- the adopted form is
       only known after the judging this has to come before -- but NOT as
       written: two spellings of one declaration are one configuration, or a
       router executing the tag again is told it brought a second tool. So the
       object's keys are ordered, a value is trimmed, a list of origins is
       trimmed and ordered item by item, and `setup: false` is the absence it
       means (see WHICH SOURCE WINS).

       THE FILE IS ITS ADDRESS WITHOUT THE QUERY STRING. A query on a script's
       address is how a CMS defeats caches -- WordPress writes ?ver=, often with
       the time in it -- so it changes at every deploy, or at every request, and
       never names another project. Ignoring it can only ever merge two tags
       whose settings are already identical, and running one tool for those is
       the rule anyway. The path stays: another file is another configuration.

       NOT PART OF IT, EITHER:
         an attribute that is not a setting -- annotepage.com toggles
           data-annotepage-on on its live tag -- or a page flipping its own
           switch would be told it carries two tools;
         data-version, which is a label for the notes and not a project. A body
           swapped after a deploy brings build-2 in the same tag. That tag stands
           down like any re-executed one, and THE RUNNING COPY KEEPS THE VERSION
           IT READ AT BOOT until the page is reloaded: notes written meanwhile
           are filed under the build the document was loaded with.

       AND IT NEVER THROWS. The object is the page's, and it may hold anything: a
       BigInt that JSON.stringify refuses, an object with no prototype that
       String() cannot convert, a getter that throws, a loop. Each of those gets
       a text of its own, so that two such objects are still told apart. */
    const data = (script && script.dataset) || {};

    /* Identities this copy writes start with this. One that does not was written
       by a copy that predates it or reads configurations another way. */
    /* 2 SINCE `zone` JOINED THE SETTINGS. The identity lists every setting in
       order, so one more setting is one more member in every identity -- the same
       configuration written another way. Left at 1, a copy of the release before
       still holding the document would read this one's identity as a different
       configuration and warn about a second tool, on a page carrying one tag.

       3 SINCE `page` JOINED THEM, for that same reason.

       4 SINCE `author` AND `container` JOINED THE SETTINGS -- two more members in
       every identity. The object-only options (OBJECT_OPTIONS: frame, onChange)
       add NO member: they are left out of the identity on purpose, so that a page
       wiring a callback or an iframe to the tool is not read as a second tool, and
       a router re-executing its tag is still the same configuration.

       STILL 4 WITH `publicnotice`. It is a setting (it can ride on the tag), but a
       DISPLAY preference -- whether the panel shows the "this project is public"
       warning -- and not a statement about which project runs here. So it is left
       out of the identity exactly as `version` is (below, in the tag map and in
       objectText): it adds no member, the format does not move, and two copies
       that differ only by it are the same configuration. A release before it
       existed reads this one's identity unchanged, and warns about no second tool. */
    const IDENTITY_FORMAT = 'annotepage/identity/4';
    const readableIdentity = (value) =>
        typeof value === 'string' && value.indexOf('["' + IDENTITY_FORMAT + '",') === 0;
    const REFUSED_KEPT = 8;

    const isTextList = (value) => {
        if (!Array.isArray(value)) return false;
        for (let i = 0; i < value.length; i += 1) {
            if (typeof value[i] !== 'string') return false;
        }
        return true;
    };

    /* Any value, as text. `seen` is the path from the top, so a loop is named
       rather than followed; the depth is bounded for an object nobody writes by
       hand. */
    const textOfValue = (value, seen) => {
        const kind = typeof value;
        if (kind === 'string') return JSON.stringify(value);
        if (kind === 'bigint') return String(value) + 'n';
        if (kind === 'number' || kind === 'boolean' || kind === 'undefined' || value === null) {
            return String(value);
        }
        if (kind !== 'object') return '<' + kind + '>';
        if (seen.indexOf(value) !== -1) return '<loop>';
        if (seen.length >= 8) return '<deep>';
        seen.push(value);
        let text;
        try {
            const parts = [];
            if (Array.isArray(value)) {
                for (let i = 0; i < value.length; i += 1) parts.push(memberText(value, i, seen));
                text = '[' + parts.join(',') + ']';
            } else {
                const names = Object.keys(value).sort();
                for (let i = 0; i < names.length; i += 1) {
                    parts.push(JSON.stringify(names[i]) + ':' + memberText(value, names[i], seen));
                }
                text = '{' + parts.join(',') + '}';
            }
        } catch (e) {
            text = '<unreadable>';
        }
        seen.pop();
        return text;
    };
    function memberText(object, name, seen) {
        try {
            return textOfValue(object[name], seen);
        } catch (e) {
            return '<throws>';
        }
    }

    /* One setting, as the comparison sees it. null is "not declared". */
    const settingText = (name, value) => {
        if (name === 'setup') return value ? 'yes' : null;
        if (name === 'domains' && (typeof value === 'string' || isTextList(value))) {
            const items = typeof value === 'string' ? value.split(',') : value;
            return JSON.stringify(items.map((d) => d.trim()).filter(Boolean).sort());
        }
        if (typeof value === 'string') return JSON.stringify(value.trim());
        return textOfValue(value, []);
    };

    const objectText = (object) => {
        if (object === undefined) return null;
        if (object === null || typeof object !== 'object' || Array.isArray(object)) {
            return textOfValue(object, []);
        }
        try {
            const parts = [];
            const names = Object.keys(object).sort();
            for (let i = 0; i < names.length; i += 1) {
                const name = names[i];
                if (name === 'version') continue;
                /* A display preference, not a project: left out like `version`, so
                   a page that silences the public warning is not read as a second
                   tool and the identity format does not move (see IDENTITY_FORMAT). */
                if (name === 'publicnotice') continue;
                /* The object-only options are left out of the identity (see
                   OBJECT_OPTIONS): a page wiring a callback or an iframe to the tool
                   is the same configuration with or without them. `container` stays
                   when it is a selector -- a real setting -- and leaves when it is an
                   element, which is page wiring like the other two. */
                if (name === 'frame' || name === 'onChange') continue;
                if (name === 'container' && typeof object[name] !== 'string') continue;
                let text;
                try {
                    text = SETTINGS.indexOf(name) === -1
                        ? textOfValue(object[name], [object]) : settingText(name, object[name]);
                } catch (e) {
                    text = '<throws>';
                }
                if (text !== null) parts.push(JSON.stringify(name) + ':' + text);
            }
            return '{' + parts.join(',') + '}';
        } catch (e) {
            return '<unreadable>';
        }
    };

    const COPY_IDENTITY = JSON.stringify([IDENTITY_FORMAT,
        SCRIPT_SRC.replace(/[?#].*$/, ''),
        SETTINGS.filter((name) => name !== 'version' && name !== 'publicnotice').map((name) => (declaredIn(data, name)
            ? settingText(name, name === 'setup' ? true : String(data[name])) : null)),
        objectText(declaredConfig)]);

    const slotFound = document[INSTANCE_SLOT];
    const handedOverHere = (slotFound && Array.isArray(slotFound.handedOver)) ? slotFound.handedOver : [];
    if (slotFound && (slotFound.copy || handedOverHere.indexOf(COPY_IDENTITY) !== -1)) {
        const holder = slotFound.copy;
        /* A COPY THAT HANDED OVER is still this configuration: the newer version
           carries its settings under another address (80-upgrade). The old tag
           executed again by a router is the same declaration, and neither a
           warning nor a second hand-over is owed for it. */
        const same = handedOverHere.indexOf(COPY_IDENTITY) !== -1
            || !!(holder && holder.identity === COPY_IDENTITY);
        /* UNKNOWN IS NOT DIFFERENT: a holder with no identity this copy can read,
           or a hand-over recorded in another format -- this tag may be the very
           one that copy was loaded by. */
        const unknown = !same && (!holder || !readableIdentity(holder.identity)
            || handedOverHere.some((identity) => !readableIdentity(identity)));
        if (!same && !unknown) {
            if (!Array.isArray(slotFound.refused)) slotFound.refused = [];
            const refused = slotFound.refused;
            // ONCE FOR THE DOCUMENT, not once per configuration: a template
            // cycling through several would otherwise print a line per kind.
            if (!refused.length) {
                complain('this page already runs annotepage with another configuration, '
                    + 'and one tool runs per page: this one ('
                    + (SCRIPT_SRC || 'window.annotepageConfig') + ') was not started, '
                    + 'and any further one on this page stands down without another line. '
                    + 'Several projects on one site means each page loads only its own '
                    + 'tag. See https://annotepage.com/questions.html#one-per-page');
            }
            if (refused.indexOf(COPY_IDENTITY) === -1 && refused.length < REFUSED_KEPT) {
                refused.push(COPY_IDENTITY);
            }
        }
        /* IN A try, because this runs inside whatever executed the tag -- a
           router, in the middle of its navigation -- and a fault of the running
           copy thrown from here would surface there, uncaught, at every click.
           The next sign of navigation asks again. */
        try {
            if (holder) holder.recheck();
        } catch (e) { /* the running copy's fault, not the page's */ }
        return;
    }

    const HAS_CONFIG = declaredConfig !== undefined && declaredConfig !== null;
    if (HAS_CONFIG && (typeof declaredConfig !== 'object' || Array.isArray(declaredConfig))) {
        refuse('tag.config_shape', null,
            'window.annotepageConfig is not an object, so nothing could be read from '
            + 'it. It is written { server: "...", project: "..." }.');
    }

    /* What each source declares, as text, and whether it declares it AT ALL -- an
       empty data-key is not the same fact as no data-key (see THE KEY below). */
    const fromTag = {};
    for (let i = 0; i < SETTINGS.length; i += 1) {
        const name = SETTINGS[i];
        if (declaredIn(data, name)) fromTag[name] = String(data[name]).trim();
    }
    /* An attribute is PRESENCE and never a value: <script data-setup> has none to
       read. A property is a value, and `setup: false` reads as "no" to anybody
       who writes JavaScript. Both end up as the same two words so that the two
       sources can be compared at all. */
    if (declaredIn(data, 'setup')) fromTag.setup = 'yes';

    /* THE OBJECT-ONLY OPTIONS, read apart from the string settings. Each carries a
       live value a tag cannot hold: a function (onChange), or an element (frame,
       and container in its element form). They never go into `fromPage`, so the
       two-sources agreement below never compares them and the identity above never
       includes them -- they are the page wiring itself to the tool, honoured even
       when a tag is what configures the project. */
    const pageHandles = {};
    const isElement = (v) => !!v && typeof v === 'object' && v.nodeType === 1;

    const fromPage = {};
    if (HAS_CONFIG && !CONFIG_FAILURE) {
        const names = Object.keys(declaredConfig);
        for (let i = 0; i < names.length; i += 1) {
            const name = names[i];
            const value = declaredConfig[name];
            if (SETTINGS.indexOf(name) === -1 && OBJECT_OPTIONS.indexOf(name) === -1) {
                refuse('tag.config_setting', { name: name },
                    'window.annotepageConfig carries "' + name + '", which is not a '
                    + 'setting of this client. Nothing was read from it.');
            } else if (name === 'onChange') {
                // A function, never text: it is kept as a handle, not a setting.
                if (typeof value === 'function') pageHandles.onChange = value;
                else refuse('tag.config_function', { name: name },
                    '"onChange" in window.annotepageConfig has to be a function. '
                    + 'Nothing was read from it.');
            } else if (name === 'frame') {
                /* AN <iframe>, AND NOTHING ELSE. Any other element has no
                   contentWindow, so the head would have no window to pair the
                   bridge with -- and a bridge started against `undefined` pairs
                   with the FIRST window that speaks, whichever it is. The source
                   pin is the whole defence (a sealed frame has a null origin, so
                   origin cannot be the check); it must not be handed a non-frame
                   that quietly removes it. Refused by its tag name, the one thing
                   a div cannot fake. */
                if (isElement(value) && value.tagName === 'IFRAME') pageHandles.frame = value;
                else refuse('tag.config_element', { name: name },
                    '"frame" in window.annotepageConfig has to be an <iframe> '
                    + 'element, the frame to annotate. Nothing was read from it.');
            } else if (name === 'container' && isElement(value)) {
                // The element form of container; its selector form falls through to
                // the string branch below and is a setting like any other.
                pageHandles.container = value;
            } else if (name === 'setup') {
                fromPage.setup = value ? 'yes' : 'no';
            } else if (typeof value === 'string') {
                fromPage[name] = value.trim();
            } else if (name === 'domains' && isTextList(value)) {
                /* The tag has one string and commas, because an attribute cannot
                   hold a list. An object can, and an array is what anybody writing
                   one writes. Both are read; nothing else is. */
                fromPage.domains = value.join(',');
            } else {
                refuse('tag.config_value', { name: name },
                    '"' + name + '" in window.annotepageConfig has to be text between '
                    + 'quotes. Nothing was read from it.');
            }
        }
    }

    /* -- And the one that configures this copy ------------------------------- */

    let config = {};
    if (script) {
        config = fromTag;
        const names = Object.keys(fromPage);
        for (let i = 0; i < names.length; i += 1) {
            const name = names[i];
            /* `setup: false` beside a tag with no data-setup states the same fact
               -- no setup screen -- so it is not a disagreement. It is the only
               case where silence on one side equals a value on the other. */
            if (name === 'setup' && fromPage.setup === 'no' && !declaredIn(fromTag, 'setup')) continue;
            if (declaredIn(fromTag, name) && fromTag[name] === fromPage[name]) continue;
            refuse('tag.two_sources', { name: name },
                'the tag on this page and window.annotepageConfig disagree about "'
                + name + '". Nothing was adopted from either: correct one of the two.');
        }
    } else if (HAS_CONFIG) {
        config = fromPage;
        /* WITHOUT A TAG THE ADDRESS IS NOT DEDUCED, IT IS REQUIRED -- and this is
           where that has to be said, before anything is adopted. The old
           "../api.php" deduction is relative to THE FILE, and the tag's src is
           what made it possible; the document's own address says nothing, since
           this file may have been concatenated into a bundle that lives anywhere
           on the site. A note that leaves for an address nobody chose is worse
           than a note that was never written: the reviewer watched it go. */
        if (!fromPage.server) {
            refuse('tag.config_no_server', null,
                'window.annotepageConfig declares no "server", and without a tag there '
                + 'is no file address to deduce one from. Nothing was sent. Add '
                + 'server: "https://.../api.php" to it.');
        }
    } else {
        /* NEITHER SOURCE. The one case where this file used to return in complete
           silence, and the one nobody could diagnose: a page where the tool was
           never installed and a page where a concatenation ate the tag look
           identical from the outside. One line, once -- this file is evaluated
           once per copy loaded -- and no exception. */
        complain('this page carries no <script> tag this client can read its settings '
            + 'from, and no window.annotepageConfig. document.currentScript is null '
            + 'when the file is concatenated with others, inlined, or loaded as a '
            + 'module. Nothing was drawn and nothing was sent. See '
            + 'https://annotepage.com/questions.html#config');
        return;
    }

    /* THE PAGE, WHEN THE DOCUMENT NAMES ITS OWN (data-page, or `page`).

       The page index is computed from the path of the address (20-crypto), and a
       document that is not served has no address worth the name: a file sent by
       mail is opened from wherever each person saved it, so two people holding
       the same file under the same key are on two pages, and neither sees the
       other's notes. Nothing fails and nothing is said -- each of them simply
       gets an empty page.

       So such a document can SAY which page it is: a path, written the way an
       address would carry it, and used in the place of location.pathname. The
       derivation does not move (FORMAT.md section 4) -- what goes into it does.
       It is a path and not a free name ON PURPOSE: everything downstream already
       knows what a path is -- the server's own rule for `page` in plain mode, the
       text export, the assistant, which recomputes an index from it -- and a copy
       of a page of a site, declared with that page's path, shares its notes with
       the page that is online.

       JUDGED HERE, BY THE SERVER'S RULE (ap_field_page, input.php), because in
       encrypted mode the server never sees it: a single leading slash, no `..`,
       the characters a path is made of, 300 at most. NOTHING IS REPAIRED. A
       missing slash added here would be a second spelling of one page, and the
       next implementation would not add it.

       AN EMPTY ONE IS REFUSED, like an empty key: somebody meant to fill it in,
       and falling back on the address is the very thing they wrote it to avoid.

       AND IT HAS TO SIT INSIDE THE DECLARED PREFIX when there is one. The scope
       is checked against the page this copy is on (30-state), which is now the
       declared one: outside the prefix the tool would stand down on every load,
       in the silence the scope is allowed -- on a document somebody configured.

       IT BELONGS TO ONE DOCUMENT, NEVER TO A SHARED TEMPLATE. On every page of a
       site it makes them all one page. Nothing here can tell, so the
       documentation says it. */
    const MAX_PAGE = 300;
    const pageProblem = (page, prefix) => {
        if (page.length > MAX_PAGE || page.indexOf('..') !== -1
            || !/^\/(?!\/)[A-Za-z0-9/._~%()@+,;=:&-]*$/.test(page)) return 'shape';
        if (prefix && page.indexOf(prefix) !== 0) return 'outside';
        return '';
    };
    if (!CONFIG_FAILURE && declaredIn(config, 'page')) {
        const problem = pageProblem(config.page, declaredIn(config, 'path') ? config.path : '');
        if (problem === 'shape') {
            refuse('tag.page_shape', null,
                'the page this document declares (data-page, or "page") is not a page '
                + 'path. It is written like the path of an address, /reviews/budget.html: '
                + 'a single leading slash, no space, no "..", ' + MAX_PAGE + ' characters '
                + 'at most. Nothing was sent.');
        } else if (problem === 'outside') {
            refuse('tag.page_outside_path', null,
                'the page this document declares (data-page, or "page") is outside the '
                + 'path prefix it declares as well (data-path, or "path"), so the tool '
                + 'would never start here. Nothing was sent. Correct one of the two.');
        }
    }

    /* A refusal adopts NOTHING. Half a configuration would start the tool on
       whichever half happened to be readable, which is the guess this whole file
       exists to avoid. 90-boot shows the reason instead. */
    if (CONFIG_FAILURE) config = {};

    const read = (name) => (declaredIn(config, name) ? config[name] : '');

    /* THE SERVER ADDRESS.

       Self-hosted WITH A TAG, the old "../api.php" deduction is still enough: it
       worked for the whole life of format 1, we are not removing it. As soon as
       the client goes to a CDN it becomes wrong -- the API is not at the CDN --
       and it has to be declared. Without a tag it is required outright, which is
       settled above, where the object is adopted.

       A REFUSED CONFIGURATION BUILDS NO ADDRESS AT ALL, and the fallback is
       inside the guard for that reason: a tag served by the site would otherwise
       still produce ../api.php while the rest of the settings were being thrown
       away, which is the half-configured start this file exists to prevent. */
    const DECLARED_SERVER = read('server');
    let API = '';
    if (!CONFIG_FAILURE) {
        if (DECLARED_SERVER) {
            API = new URL(DECLARED_SERVER, document.baseURI).href;
        } else if (script && new URL(SCRIPT_SRC).origin === location.origin) {
            API = new URL('../api.php', SCRIPT_SRC).href;
        }
    }

    /* The project id, generated at setup (see 70-setup). 22 base64url
       characters: the shape is checked here, because an id truncated by a
       copy-paste would otherwise produce an empty project on the server side,
       and a page that never shows a single note. */
    // `let`, not `const`: configure({ key }) (90-boot) clears it when it re-points
    // the tool at another project, so start()'s "the two must agree" check compares
    // the new key only against itself, never against the project left behind.
    let DECLARED_PROJECT = read('project');
    const PROJECT_WELL_FORMED = /^[A-Za-z0-9_-]{22}$/.test(DECLARED_PROJECT);
    /* NOT a const: with a declared key the id is DERIVED rather than declared, and
       90-boot writes it here once derive() has produced it. There is one PROJECT
       in this scope and everything downstream reads it -- two would have
       diverged. */
    let PROJECT = PROJECT_WELL_FORMED ? DECLARED_PROJECT : '';

    /* THE KEY, WRITTEN IN THE PAGE -- and that setting IS the mode. It reads the
       same in both sources, because it is the same fact: `data-key` on the tag,
       `key` in the object.

       key         the key itself: the project is PUBLIC. Whoever can load the
                   page can read the notes and write them. Nothing is asked for,
                   nothing is stored, and no id is declared: derive() already
                   produces it from the key (HKDF label "id"), so writing both
                   would be writing the same fact twice in something people copy
                   by hand -- where the two can disagree.
       project     the id alone: confidential. The key is asked for once per
                   browser, and until it is there nothing is fetched and nothing
                   is decrypted. That is the behaviour of every version so far.
       setup       neither, temporarily.

       THE KEY IS NOT DERIVED FROM THE DOMAIN, and it never will be. The browser
       hands the relay an Origin header on every request (FORMAT.md section 6.2),
       so a relay knows the domain of every project writing to it: a key that was
       a function of the domain would be a key the relay can compute, and with it
       the id, and with both every note it stores. That is plain mode sold as
       encrypted. The key is random, it lives in the page, and the page is the
       one thing the server never sees.

       The SHAPE is not checked here: keyFromText() in 20-crypto is the single
       judge of what a key looks like, and it lives in the section that owns the
       format. What is recorded here is whether the key was WRITTEN at all -- an
       empty one is something somebody meant to fill in, and it gets said rather
       than ignored. */
    // `let`, not `const`: configure({ key }) (90-boot) writes a new key here and
    // re-boots, which is how a single-page app follows a change of conversation to
    // another project. With no such call they are exactly the tag's values.
    let DECLARED_KEY = read('key');
    let KEY_DECLARED = declaredIn(config, 'key');

    /* True once the key in the page has been checked and adopted. It is what the
       interface says out loud, at every draw: see PUBLIC_KEY in 60-ui. */
    let PUBLIC_KEY = false;

    /* The write mode for the notes TO COME. Encrypted by default: it is the only
       default that does not ask the installer to understand the threat model
       before writing a first note.

       The server stays the authority: on a relay it REFUSES "plain" with a 400,
       and its message is what gets shown. We do not duplicate here a rule we
       cannot check -- the client does not know whether it is talking to a relay. */
    const MODE = read('mode').toLowerCase() === 'plain' ? 'plain' : 'encrypted';

    /* The scope: which pages belong to the project.

       The path prefix is checked HERE, before anything else, and this is the
       only place where it can be: the server does not see paths (blind index,
       FORMAT.md section 4). So it is TIDINESS -- the declaration can stay at the
       foot of every page of the site without the online documentation collecting
       the staging notes -- and NOT a security boundary: whoever has the project id
       and the key writes wherever they like. */
    const PATH_PREFIX = read('path');

    /* The page this document says it is, or '' when it says nothing and the
       address answers (see THE PAGE, above, where it was judged). One reader:
       pagePath() in 20-crypto, which is the only place a page comes from. */
    /* `let`, not `const`: box.annotepage.configure({ page }) sets it again while the
       page stays open (90-boot), which is how a single-page app points the tool at
       the document it just opened. pagePath() returns it whenever it is set, so the
       configured page is kept the way a declared one is -- a later URL change does
       not fight it. */
    let DECLARED_PAGE = read('page');

    /* The project origins. The real lock is the server's (FORMAT.md section
       6.2); this one only avoids talking to a server that is going to say no,
       for instance when the declaration was copied onto another site along with
       the rest of a template. It protects nothing: a hand-made client does not
       read it. */
    const DOMAINS = read('domains').split(',').map((d) => d.trim()).filter(Boolean);

    /* The zone: which PARTS of a page a note can be written on, as a CSS
       selector list. The scope above says which pages; this says where on them.

       Only READ here, the way the key is: whether the selector is one, and what it
       matches, is judged by 30-state and 60-ui -- the second at every pick, since
       a framework can render the zone after the boot, or swap it at a navigation.
       DECLARED is kept apart from the text for the same reason as the key's: an
       empty data-zone is somebody who meant to write one, and it restricts to
       nothing rather than to everything.

       Guidance for reviewers, NOT a boundary: the server never sees an element,
       and a hand-made client writes wherever it likes. */
    const ZONE_DECLARED = declaredIn(config, 'zone');
    const ZONE_SELECTOR = read('zone');

    /* Setup screen. It opens ONLY when asked for: without it, a page with no
       project does strictly nothing, like a directory copied there by mistake.
       That is the rule of silence, applied to setup. */
    const SETUP_REQUESTED = read('setup') === 'yes';

    /* -- The embedding options --------------------------------------------------
       Each is off by default: without it, the tool behaves exactly as it did
       before any of this existed.

       AUTHOR -- the signature the host declares. Given, the tool signs with it and
       never shows the "your name" field; empty is "not given", and the tool asks
       and remembers as it always has. Not normalised here -- 10-utils is evaluated
       later -- so 90-boot trims and clips it (MAX_AUTHOR) where the name is read. */
    const DECLARED_AUTHOR = read('author');
    const AUTHOR_FIXED = DECLARED_AUTHOR !== '';

    /* PUBLICNOTICE -- whether the panel shows the "this project is public" warning,
       the public badge drawn when the key is in the page (PUBLIC_KEY; see modeBadge
       in 60-ui). ON by default: without it, the panel says exactly what it always
       has. A host that gates the page itself -- a login in front of it -- turns it
       OFF with `publicnotice="off"` (data-publicnotice, or `publicnotice` in the
       object): the key is in the page as ever, but who may open the page is the
       host's answer and not this notice's, so on such a site the warning misleads.
       It touches ONLY that one warning -- the 'plain' and 'secure' badges are left
       alone -- and it is a display preference, kept OUT of the config identity
       (00-preamble, above). Read like `mode`: a value, lower-cased, matched. */
    const PUBLIC_NOTICE = read('publicnotice').toLowerCase() !== 'off';

    /* CONTAINER -- where the panel is drawn. An element handed in the object
       (CONTAINER_EL), or a selector resolved against the document when the UI is
       built (CONTAINER_SELECTOR). With neither, the panel floats as always.
       FRAME -- the <iframe> whose page is annotated. ON_CHANGE -- the host's hook,
       called when a note is added, resolved or reopened. All three are page
       wiring: read from the object alone, and only when the configuration is sound
       (a refused one draws nothing, so its handles would never be used). */
    const CONTAINER_EL = (!CONFIG_FAILURE && pageHandles.container) || null;
    const CONTAINER_SELECTOR = read('container');
    // `let`, not `const`: configure({ frame }) (90-boot) points the head at another
    // iframe and re-boots the bridge, since each open document has its own.
    let FRAME_EL = (!CONFIG_FAILURE && pageHandles.frame) || null;
    const ON_CHANGE = (!CONFIG_FAILURE && pageHandles.onChange) || null;

    /* THE ROLE this copy plays (see the bridge, 55-bridge). 'full' is the ordinary
       tool, where the hands and the head are this one scope and the bridge is never
       used. 'head' is the host side of frame mode: a panel that drives the page
       inside the iframe given as `frame`. 'hands' is set by the companion
       annotepage-frame.js running INSIDE that iframe, never here. A `let` because
       the hands boot overwrites it, and nothing reads it before boot. */
    let ROLE = FRAME_EL ? 'head' : 'full';

    /* Note-taking context, DECLARED by the host site, never guessed. A
       standalone tool cannot know how the site names its version; the site
       does. Without these the fields stay empty: an invented version would send
       someone hunting for a defect in a build that never existed.

       The viewport size is read AT SEND TIME and not here: the person may have
       resized, or flipped their phone, between the page load and the note.
       What counts is the size they had in front of them. */
    /* `let`, not `const`: box.annotepage.configure({ version }) sets it again while
       the page stays open (90-boot). It is a label on the notes and decides which
       resolved ones count as deployed (alreadyDeployed, 60-ui); nothing else reads
       it, so changing it moves notes between open and history and no more. */
    let SITE_VERSION = read('version');
    const ENVIRONMENT = read('environment');
    const currentViewport = () =>
        String(window.innerWidth || 0) + 'x' + String(window.innerHeight || 0);

    /* A label file belonging to the site: DECLARED, and resolved against the
       DOCUMENT and not against this file. A translation file belongs to the site
       under review, not to the CDN serving the client. */
    const LOCAL_LABELS_URL = read('labels')
        ? new URL(read('labels'), document.baseURI).href
        : null;

    /* -- Limits ------------------------------------------------------------
       The SERVER is the authority: it applies its own and refuses by naming
       them, and it is ITS message that gets shown then. These only warn before
       sending, and keep an absurd string from going out.

       To be said plainly: in encrypted mode the server no longer sees fields,
       only an envelope (FORMAT.md section 3.6). Those limits then become a
       CLIENT CONVENTION, which nothing enforces on a modified client. That is
       the price of end-to-end encryption, and it is paid gladly: this tool is
       for a review team, not for a hostile audience. */

    const MAX_TEXT = 4000;
    const MAX_AUTHOR = 80;
    const MAX_SELECTOR = 500;
    const MAX_FINGERPRINT = 255;
    const MAX_EXCERPT = 160;

    /* ==== 10-utils.js ==== */

    /* -- 1. Labels ----------------------------------------------------------
       No text meant for the screen is written anywhere but in 15-labels. See
       the header of that file for the two ways of replacing them. */

    const ns = (window.Annotepage = window.Annotepage || {});

    /* The package version, put where a console can read it. It is the only fact
       the tool publishes about itself: when a team says "it stopped working
       this morning", the first question is which one is running. */
    ns.version = TOOL_VERSION;
    ns.format = FORMAT;

    const T = (key, values) => {
        const local = ns.labels || {};
        const defaults = ns.defaultLabels || {};
        // A missing label falls back on the default set; failing that, on the
        // key -- which should never reach the screen, but beats a hole.
        let text = local[key];
        if (typeof text !== 'string') text = defaults[key];
        if (typeof text !== 'string') text = key;
        if (!values) return text;
        return text.replace(/\{([a-z]+)\}/g, (raw, name) =>
            Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : raw
        );
    };

    /** "0 notes", "1 note", "n notes" -- the plural is a label. */
    const readableCount = (n, zero, one, many) =>
        n === 0 ? T(zero) : n === 1 ? T(one) : T(many, { n: n });

    /* -- 2. Small utilities -------------------------------------------------- */

    const create = (tag, cls, text) => {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        // textContent everywhere, innerHTML nowhere: the text of a note is typed
        // by a human and must never be interpreted as markup, whatever it
        // contains. This rule has no exception in this package, not even for the
        // setup screen.
        if (text !== undefined && text !== null) e.textContent = text;
        return e;
    };

    const empty = (e) => {
        while (e.firstChild) e.removeChild(e.firstChild);
    };

    const normalize = (t) => String(t == null ? '' : t).replace(/\s+/g, ' ').trim();

    const clip = (t, max) => (t.length > max ? t.slice(0, max) : t);

    /* -- 3. Bytes, text, base64url ------------------------------------------
       base64url WITHOUT padding: it is the only form in the format (FORMAT.md
       sections 1.1 and 3.3). It goes through a query string, a urlencoded body
       and an SQL column without escaping, and it can be copied by hand without a
       trailing "=" getting lost in an email. */

    const utf8Encoder = new TextEncoder();
    const utf8Decoder = new TextDecoder();

    const utf8 = (t) => utf8Encoder.encode(String(t));
    const fromUtf8 = (bytes) => utf8Decoder.decode(bytes);

    const b64url = (source) => {
        const u = new Uint8Array(source);
        let raw = '';
        // In chunks: String.fromCharCode.apply on an array of 24000 bytes blows
        // the call stack in some browsers.
        for (let i = 0; i < u.length; i += 4096) {
            raw += String.fromCharCode.apply(null, u.subarray(i, i + 4096));
        }
        return btoa(raw).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    };

    /**
     * Returns a Uint8Array, or null if the string is not base64url.
     *
     * Returning null rather than throwing: the caller is always in the middle of
     * reading a line that came off the network, and an unreadable line gets
     * counted, it does not stop the others from being read.
     */
    const fromB64url = (text) => {
        const t = String(text).replace(/-/g, '+').replace(/_/g, '/');
        if (!/^[A-Za-z0-9+/]*$/.test(t)) return null;
        let raw = '';
        try {
            raw = atob(t + '==='.slice((t.length + 3) % 4));
        } catch (e) {
            return null;
        }
        const u = new Uint8Array(raw.length);
        for (let i = 0; i < raw.length; i += 1) u[i] = raw.charCodeAt(i);
        return u;
    };

    /* -- 4. Versions ---------------------------------------------------------
       Is the fix for a note ALREADY ONLINE?
       We compare the three leading numbers of the version (1.0.69-rc.abc1234):
       they grow with every build. A note resolved in a version more recent than
       the one being served is fixed but not deployed yet, and that has to be
       said -- otherwise we hide it while the defect is still there.
       Unreadable or missing version: the fix is taken as NOT deployed, because
       showing one note too many costs less than hiding one that still counts. */

    const versionNumbers = (v) => {
        const m = /^(\d+)\.(\d+)\.(\d+)/.exec(String(v || ''));
        return m ? [+m[1], +m[2], +m[3]] : null;
    };

    const alreadyDeployed = (fixVersion) => {
        const a = versionNumbers(fixVersion);
        const b = versionNumbers(SITE_VERSION);
        if (!a || !b) return false;
        for (let i = 0; i < 3; i += 1) {
            if (b[i] !== a[i]) return b[i] > a[i];
        }
        return true;
    };

    /**
     * THE LANGUAGE THE DOCUMENT DECLARES, or '' -- the lang attribute of <html>.
     *
     * Read in ONE place because two things now depend on it: the dates below, and
     * which set of labels the panel speaks (80-upgrade, 90-boot). Read twice it
     * would be two answers to the same question the day one of them started
     * lowercasing, or stopped trimming.
     *
     * The BROWSER's language is deliberately not consulted anywhere: the page is
     * the same document for everybody looking at it, and the browser is not.
     */
    const pageLanguage = () =>
        (document.documentElement.getAttribute('lang') || '').trim();

    /**
     * A count, with its thousands apart: 6204 is read digit by digit, 6,204 at a
     * glance. Written the way the DOCUMENT's language writes it, like the dates
     * below, and the plain digits where that language is not one the browser knows.
     */
    const readableNumber = (n) => {
        try {
            return Number(n).toLocaleString(pageLanguage() || 'en');
        } catch (e) {
            return String(n);
        }
    };

    /**
     * ISO date from the server -> THE READER'S LOCAL TIME.
     *
     * The server writes in UTC with an explicit offset; the conversion happens
     * here, once, and nobody has to wonder which time zone they are looking at.
     *
     * The language is THE DOCUMENT'S: on a French page read from an English
     * browser, "20 aout 2026" is more accurate than "Aug 20, 2026". Without one,
     * the browser's own formatting is what is left.
     */
    const readableDate = (iso) => {
        const d = new Date(iso);
        if (isNaN(d.getTime())) return T('date.unknown');
        const language = pageLanguage();
        try {
            return d.toLocaleString(language || undefined,
                { dateStyle: 'medium', timeStyle: 'short' });
        } catch (e) {
            try {
                return d.toLocaleString();
            } catch (e2) {
                return iso;
            }
        }
    };

    /* ==== 15-labels.js ==== */

    /* -- 5. EVERY TEXT THE TOOL PUTS ON SCREEN -------------------------------

       English is the default language, and this is the only place it is
       written: no other file in this package contains a sentence meant for the
       screen. Translating the tool, or simply changing a word that does not suit
       a team, therefore never means touching the code.

       THREE WAYS TO REPLACE A LABEL, in order of priority:

         1. an object defined BEFORE the client is loaded:

                <script>
                  window.Annotepage = { labels: {
                    'button.open': 'Annoter la page'
                  } };
                </script>
                <script src="https://.../annotepage.js" ... defer></script>

         2. a neighbouring file, DECLARED on the tag:

                <script src="https://.../annotepage.js"
                        data-labels="/local-labels.js" defer></script>

            That file writes, like this one, into window.Annotepage: it sets
            "labels" (its own texts) and not "defaultLabels". It is resolved
            against the DOCUMENT, not against the CDN: a translation belongs to
            the site under review.

         3. NOTHING AT ALL, on a page that says what language it is in:

                <html lang="fr">

            A set this package SHIPS -- French is the only one so far -- is then
            loaded from beside this very file, and the panel is French without
            anybody declaring anything. A language the package does not ship
            stays English and fetches nothing. The two above still win: a site
            that has said what its panel says is not overruled by its own lang
            attribute (80-upgrade holds the rule, 90-boot applies it).

            The PAGE's language, never the BROWSER's. Two people in front of one
            screen are looking at one document, so it says one thing to both of
            them; their browsers do not, and a panel that differed between the
            reviewer and the colleague leaning over their shoulder would leave
            neither able to tell the other what to click.

       A full French set ships in labels/fr.json, as a worked example, and in
       labels/fr.js, which is that file ready to be loaded.

       Why a local file is DECLARED and not looked for: going to see "whether it
       is there" means a request that usually answers 404 -- and the browser logs
       that failure itself, in the console of EVERY page. The set in 3 is not a
       guess for the same reason -- it is asked for only where this package's own
       layout says it exists, beside this file on the CDN serving it.

       A MISSING LABEL FALLS BACK ON ENGLISH. A partial translation is therefore
       usable as it is.

       SHAPE: a FLAT object. The keys are dotted so they read, not so they nest --
       "button.open" is a string, not a path.

       { ... } in a value is a placeholder replaced at display time ({n}, {max},
       {name}, {excerpt}, {code}). An unknown placeholder is left as it is. */

    ns.defaultLabels = {

        /* -- The button, the tool's only trace when it is at rest ---------- */
        'button.open': 'Annotate this page',
        'button.close': 'Done',
        'button.help': 'Write and read the notes on this page',
        'button.notes_zero': '',
        'button.notes_one': '1 note',
        'button.notes_n': '{n} notes',
        /* TWO NUMBERS, BECAUSE ONE OF THEM WAS THE WRONG ONE. The count said how
           many notes the page carries, which on a page reviewed for a month is a
           number nobody acts on -- and it kept growing as notes were fixed. What
           somebody opening the panel wants to know is how much is still in front
           of them. The total stays beside it: it is the difference between "two
           left" and "two, and nobody has looked yet". */
        'button.notes_of': '{open} of {total}',
        'button.help_counts': '{open} still to fix, {total} in all on this page',

        /* -- The panel ----------------------------------------------------- */
        'panel.title': 'Review notes',
        'panel.close': 'Close',
        /* The panel has two positions and the button says where it is GOING, not
           where it is: a label that named the current side would read as a
           statement and be pressed by nobody. */
        'panel.move_left': 'Move left',
        'panel.move_right': 'Move right',
        'panel.instructions': 'Click an element of the page to write a note about it.',
        /* SAID ONLY WHERE IT IS TRUE. Everywhere else this tool deletes nothing,
           and a line promising that on every server would be noise; here it is the
           one fact somebody about to write a note has a right to know, because
           their note has a date on it. */
        'panel.keeps':
            'This server keeps a thread for {n} days after its last message, then '
            + 'removes it. Nobody chooses which.',
        'panel.escape': 'Press Escape to stop.',
        'panel.escape_touch': 'Press {close} to stop.',
        /* -- The zone the site opened to notes (data-zone) -----------------
           Said where the reviewer acts: the instruction names the frames, and a
           click outside them says why nothing opened. Two refusals, because they
           are not the same news -- one sends the reader to a frame on screen, the
           other has no frame to send them to, and saying "the outlined areas"
           over a page with none would be a sentence nobody can obey. */
        'panel.instructions_zone':
            'Click an element inside the outlined areas to write a note about it.',
        'zone.outside': 'Notes go in the outlined areas of this page.',
        'zone.none': 'No part of this page is open to notes.',
        'panel.empty': 'Nobody has written a note on this page yet.',
        'panel.section_page': 'On this page',
        /* -- The list, and what opens from it --------------------------------
           THE PANEL IS A LIST NOW, AND A NOTE IS A WINDOW. Full cards down a
           350px band meant three of them filled it and the fourth was below the
           fold; what a reviewer wants from that column is which notes exist and
           where they point, and then one of them at a time.

           The row says what the note is ABOUT, because that is how somebody
           finds the one they mean -- not by its author and not by its date. */
        'list.open': 'Open this note',
        'list.state_open': 'Still to fix',
        'list.state_pending': 'Resolved, waiting to be deployed',
        'list.state_done': 'Resolved and online',
        'list.untitled': 'A note',
        // Spoken form of the "new" mark (the ringed card, the dot on the badge), so
        // the change is not carried by a colour alone.
        'mark.new': 'new since you last looked',
        /* -- What the whole project holds ------------------------------------
           ONE ROW, ALWAYS, UNDER THE HEADER. A count is a glance, not a section:
           it was a fold behind a fourth link in a 350px header, and both that link
           and the title broke onto two lines.

           "Across the site" and not "in this project": the reviewer knows the site
           they are looking at; the word project belongs to whoever installed it. */
        /* THE WINDOW HOLDS TWO SCOPES NOW -- this site, and the whole server --
           so its name can no longer be one of them. "Across the site" headed a
           block about the server underneath it, which is the kind of small lie
           that makes a reader stop trusting the figures. */
        'panel.stats_label': 'The figures',

        /* -- The configuration the assistant needs ---------------------------
           THE TOOL ALREADY HOLDS ALL OF IT: the address it talks to, and the key
           it reads with. Writing that file by hand meant copying two values out of
           a page and a tag into a text editor, and the site had to print both of
           them in a figure to explain how. It hands the file over instead.

           "for your assistant" and not "MCP configuration": the reviewer clicking
           this is not the person who installed the MCP -- they are the one being
           asked for the file. */
        'config.show': 'File for your assistant',
        'config.title': 'The file your assistant needs',
        'config.where': 'On the machine where the assistant runs, save it as:',
        'config.path': '~/.config/annotepage/annotepage.json',
        'config.download': 'Download it',
        'config.file': 'annotepage.json',
        /* WHAT THE ASSISTANT SIGNS ITS REPLIES WITH, and the file is refused the
           right to write without it -- `annotepage projects` says so in as many
           words: "writing refused, for want of a name". Not the reviewer's name:
           the replies in the thread come from the assistant, and a thread where
           both voices carry one name is a thread nobody can read. */
        'config.author': 'Assistant',
        'config.warn': 'It carries your key. Anyone holding this file can read '
            + 'these notes and write them.',
        'panel.stats_written': 'notes written',
        'panel.stats_servers': 'servers',
        'panel.stats_open': 'still open',
        'panel.stats_pages': 'pages',
        'panel.stats_sites': 'sites',
        /* THE SINGULAR OF EACH, looked up when the figure is 1. A translation
           that writes none of these falls back on the plural above, in English,
           like every other missing label. */
        'panel.stats_written_one': 'note written',
        'panel.stats_servers_one': 'server',
        'panel.stats_open_one': 'still open',
        'panel.stats_pages_one': 'page',
        'panel.stats_sites_one': 'site',
        'panel.stats_here_label': 'On this site',
        /* THE WHOLE SERVER, on the servers that publish it -- most do not, and
           then this line is never drawn. "This server" and not "the API": the
           reviewer is being told about the machine holding their notes. */
        'panel.stats_server_label': 'On this whole server',
        /* EVERY SERVER TOGETHER, where this one takes part in the statistics. The
           second label follows the first on the same line, quieter: the figures
           came with the server's last daily report and are as old as it is. */
        'panel.stats_world_label': 'On all annotepage servers',
        'panel.stats_daily': 'updated daily',
        'panel.refresh': 'Refresh',

        /* -- Notes whose element cannot be found any more ------------------- */
        'orphans.title': 'Notes whose element has changed',
        'orphans.help':
            'These notes were about an element that no longer exists in the same '
            + 'form. They are kept as they are.',

        /* -- A note -------------------------------------------------------- */
        'note.about': 'About: {excerpt}',
        'note.no_element': 'About the whole page',
        'note.element_lost': 'Element not found on the current page',
        /* WHY THE PAGE DID NOT MOVE, said in the window that just opened. Two
           cases, and they are not the same news: one the reader can undo in a
           click, the other nobody can. */
        'list.not_shown':
            'The page did not move: what this note is about is on it, but hidden '
            + 'by a setting further up.',
        'list.not_here':
            'The page did not move: what this note is about is not on it any '
            + 'more. The note is kept as it was written.',
        'note.show': 'Show on the page',
        'note.reply': 'Reply',
        'note.reply_placeholder': 'Your reply',
        'note.reply_send': 'Send the reply',
        'note.cancel': 'Cancel',
        'note.mark_resolved': 'Mark resolved',
        'note.reopen': 'Reopen this note',

        /* -- Marking a note resolved, and taking that mark back ----------- */
        'resolution.help':
            'The note moves to the history once the fix is online. It is never '
            + 'deleted: it can be reopened.',
        'resolution.confirm': 'It is fixed',
        'reopening.help':
            'The note comes back into the list, with its replies. Do this if the '
            + 'fix turns out to be incomplete.',
        'reopening.confirm': 'Reopen',

        /* -- The form ------------------------------------------------------ */
        'form.title': 'Your note',
        'form.about': 'About: {excerpt}',
        'form.about_no_text': 'About the element you have just pointed at',
        'form.name': 'Your name',
        'form.name_help': 'It will appear next to your notes, and be remembered for next time.',
        'form.name_placeholder': 'First name, or first and last name',
        'form.text_placeholder': 'What you noticed',
        'form.send': 'Send',
        'form.sending': 'Sending...',
        'form.cancel': 'Cancel',
        'form.name_missing': 'Give your name before sending.',
        'form.text_missing': 'Write your note before sending.',
        'form.too_long': 'Your note is {n} characters long; the limit is {max}.',
        'form.remaining': '{n} characters left',

        /* -- The reviewer's name ------------------------------------------- */
        'author.known': 'You are writing as {name}.',
        'author.change': 'Change',
        'history.show': 'See the history ({n} resolved)',
        'history.hide': 'Hide the history',
        'history.help': 'Notes that are resolved, and whose fix is online. '
            + 'They stay here: a correction believed done can turn out to be incomplete.',
        'note.resolved': 'Resolved on {date} by {by}',
        'note.resolved_pending': 'Resolved, waiting to be deployed',
        'note.resolved_version': 'Fix shipped in version {version}',
        'setup.localhost': 'You are on a local machine, so three of the values above '
            + 'need care. The origins line names an origin every developer shares -- '
            + 'never put it in a relay configuration others use. The tag points at '
            + 'this host, which will not exist once the site moves. And a note '
            + 'written here lands on any page with the same path, staging and '
            + 'production included: the index is the path alone.',

        /* -- Failures. They are shown, they are never kept quiet ----------- */
        'error.title': 'Your note has NOT been saved',
        'error.title_read': 'The notes could not be read back',
        'error.title_resolution': 'The state of the note has NOT been changed',
        'error.network':
            'The server did not answer. Your text is kept above: try again in a '
            + 'moment.',
        'error.unexpected':
            'The server answered something unexpected. Your text is kept above; '
            + 'tell whoever looks after the site.',

        /* A FLAT refusal: a 4xx code with no readable message, almost always a
           firewall's HTML page. It gets its own sentence because "something
           unexpected" helped nobody: the refusal is plain, it has a code, and
           there is a move that often gets around it -- rephrasing. */
        'error.refused':
            'The server REFUSED the request (code {code}) without saying why. '
            + 'That is almost always a firewall in front of the site, which took '
            + 'the text for an attack. Your text is kept above: rephrase it -- no '
            + '< > tags, no quotes, no fragment of code or web address -- then try '
            + 'again. If the refusal persists, tell whoever looks after the site: '
            + 'it is a firewall rule to adjust, not a broken tool.',
        'error.refused_size':
            'The server refused the request because it is too long (code {code}). '
            + 'Your text is kept above: shorten it, or split it into two notes.',
        'error.refused_rate':
            'The server refused the request because it received too many in too '
            + 'little time (code {code}). Your text is kept above: wait a minute '
            + 'and try again.',
        'error.server_failure':
            'The server failed (code {code}). It is not your text: it is kept '
            + 'above. Try again in a moment, then tell whoever looks after the '
            + 'site.',
        'error.encryption':
            'Encryption failed in this browser: nothing was sent. Your text is '
            + 'kept above. Reload the page and try again; if it happens again, '
            + 'tell whoever looks after the site.',
        'error.partial_read': 'What is shown may be incomplete.',
        'error.hide': 'Hide',

        /* -- The notes we cannot read, and do not hide --------------------- */
        'read.newer_one':
            '1 note was written by a more recent version of annotepage and could '
            + 'not be read.',
        'read.newer_n':
            '{n} notes were written by a more recent version of annotepage and '
            + 'could not be read.',
        'read.unreadable_one':
            '1 note could not be decrypted. The key in this browser may not be '
            + 'the one it was written with.',
        'read.unreadable_n':
            '{n} notes could not be decrypted. The key in this browser may not be '
            + 'the one they were written with.',
        'read.unknown_one':
            '1 note is written in a mode this tool does not know, and was not '
            + 'read.',
        'read.unknown_n':
            '{n} notes are written in a mode this tool does not know, and were not '
            + 'read.',
        'read.title_partial': 'Some notes could not be read',

        /* -- The markers put on the elements already annotated ------------- */
        'marker.one': '1 note here',
        'marker.n': '{n} notes here',
        /* The badge is a button now: it opens the window on everything written
           about that element. Said in the accessible name, because the colour and
           the count say it to the eye alone. */
        'marker.open': 'Open what is written here',

        /* -- The key: the only secret, and it cannot be recovered ---------- */
        'key.title': 'The key of this project is needed',
        'key.help':
            'The notes of this project are encrypted in your browser. Without the '
            + 'project key, this browser can neither read them nor write any. Ask '
            + 'whoever installed the tool for it, and paste it below. It will be '
            + 'remembered by this browser, for this site.',
        'key.label': 'The project key (43 characters)',
        'key.confirm': 'Use this key',
        'key.empty': 'Paste the key before confirming.',
        'key.shape':
            'This is not a key: 43 characters are expected, from A-Z a-z 0-9 - _, '
            + 'with no space and no decorative dash. Copy it in one block.',
        'key.wrong':
            'This key is not the one for this project. Nothing was sent, nothing '
            + 'was decrypted. Check that you are pasting the key of the right '
            + 'project.',
        'key.origin_changed':
            'This key is remembered per browser AND per domain. The day staging '
            + 'becomes production, it has to be pasted once more on the new domain '
            + '-- the notes themselves do not move.',
        'key.not_kept':
            'This browser refuses to remember the key (private browsing, or '
            + 'storage blocked). The tool works for this page, but the key will '
            + 'have to be pasted again on the next load.',
        'key.replace': 'Paste another key',
        'key.forget': 'Forget the key on this browser',
        /* Asked BEFORE, because the gesture cannot be taken back from here --
           and it says what is really lost, which is the convenience and not the
           notes. Announcing "your notes will be lost" would be a lie that stops
           somebody from cleaning up a shared machine; saying nothing at all
           would strand whoever no longer has the key anywhere else. */
        'key.forget_confirm':
            'This browser will stop keeping the key of this project: the tool '
            + 'will ask for it again here, and on every page of this site. The '
            + 'notes are not touched -- they stay on the server, encrypted, and '
            + 'they come back as soon as the key is pasted again. Make sure you '
            + 'can still get hold of the key before confirming: nobody, not even '
            + 'the server, can hand it back.',

        /* -- WHICH OF THE TWO MODES THIS PROJECT RUNS IN ------------------
           One word, drawn in BOTH modes, where the notes are and at every draw.
           It replaces a paragraph that only the public mode ever showed: a
           reviewer in secure mode had no way of telling which of the two they
           were in, and a mention that appears in one case only is read as an
           alarm rather than as a state.

           The two words are the site's own: "Public" and "Secure", not a third
           vocabulary invented here.

           ENCRYPTION IS NOT ON THE BADGE. It holds in both modes, always, so
           repeating it on screen at every draw says nothing that distinguishes
           anything -- it belongs to the sentence one asks for, below.

           Those sentences are the whole explanation, and they are reachable by
           pointer AND by keyboard: the badge is not a button, it is focusable
           so that the description can be asked for without a mouse. */
        'mode.public': 'Public',
        'mode.secure': 'Secure',
        /* THE THIRD WORD, AND IT IS THE ONLY ONE THAT CONTRADICTS THE OTHER TWO.
           Both of those say "end-to-end encrypted" in their sentence, which is
           true of both -- and false where the site declared `plain`, where the
           server stores what was typed. The badge used to read the key and say
           encrypted anyway. */
        'mode.plain': 'Readable',
        /* The write half is the one nobody expects, so AND write them carries
           the sentence. It ended on "the key gives both -- this format has no
           reader-only role", which restated the clause before it and then
           explained a design decision to somebody who cannot act on it. Cut. */
        'mode.public_detail':
            'End-to-end encrypted, and the key is in this page: anyone who can '
            + 'open the page can read these notes AND write them.',
        /* The mirror answer, which had never been written down anywhere: what
           the other mode actually costs the server. */
        'mode.secure_detail':
            'End-to-end encrypted, and the key is not in this page: each browser '
            + 'pastes it once, and the server never receives it.',
        /* What it costs, said to the person about to write, and whose decision it
           was. Not an alarm: plain mode is a legitimate choice on a server behind
           the same door as the site under review -- it is just not the promise the
           other two make. */
        'mode.plain_detail':
            'Not encrypted: this site chose plain mode, so the server stores these '
            + 'notes as they are written and whoever administers it can read them.',

        /* -- A newer client exists, and this copy is not going to fetch it -
           Shown ONLY when the file is served by the site itself: a copy served
           by a CDN replaces itself instead of talking about it (80-upgrade).
           So the sentence has to say what was NOT done, and whose call it is. */
        'upgrade.available':
            'A more recent annotepage client exists: {version}. This page is '
            + 'running {current}, served by the site itself -- nothing was fetched '
            + 'to replace it, and when to update the file is the owner\'s call.',

        /* -- The server and this client do not speak the same protocol -----
           Two numbers in every sentence, never the word "incompatible" on its
           own: "incompatible" sends somebody hunting through three components,
           two numbers say in one line which end is behind and therefore what to
           update. The two directions do not say the same thing because they do
           not cost the same thing -- ahead of us, writing is refused; behind us,
           everything still works. */
        'format.server_newer':
            'This server speaks annotepage format {server}; this client speaks '
            + 'format {ours}. Writing is refused from this page while that is '
            + 'true: a note sealed at format {ours} would be stored in an '
            + 'envelope this server cannot read back, and nothing is ever deleted '
            + 'in this tool. The notes are still shown, and what cannot be read is '
            + 'counted below. To fix it, update the annotepage client file this '
            + 'page loads to a version that speaks format {server} -- that is the '
            + 'call of whoever looks after the site.',
        'format.server_older':
            'This server speaks annotepage format {server}; this client speaks '
            + 'format {ours}. Nothing is blocked: notes of format {server} are '
            + 'read here, and notes can still be written. It is the SERVER that '
            + 'is behind -- tell whoever looks after it to update it to format '
            + '{ours}.',
        'format.write_refused':
            'Nothing was sent, and nothing was lost: your text is kept above. '
            + 'This server speaks annotepage format {server}, this client speaks '
            + 'format {ours}, so a note written from here would be stored in an '
            + 'envelope the server cannot read back -- and nothing is ever deleted '
            + 'in this tool. The annotepage client file loaded by this page has to '
            + 'be updated to format {server} first. Until then, write the note '
            + 'somewhere else: it will not arrive from this page.',

        /* -- A tag that cannot be used as it stands ------------------------
           Somebody put that tag there on purpose, so we speak instead of staying
           silent -- and we refuse exactly as a wrong pasted key is refused
           today: nothing sent, nothing decrypted. */
        'tag.title': 'This annotepage tag cannot be used',
        'tag.key_shape':
            'The data-key attribute of the tag on this page is not a key: 43 '
            + 'characters are expected, from A-Z a-z 0-9 - _, with no space and no '
            + 'decorative dash. Nothing was sent and nothing was decrypted. '
            + 'Whoever installed the tool has to copy the key again, in one block.',
        'tag.key_mismatch':
            'The tag on this page carries a key and a project id that do not go '
            + 'together: the key does not derive that id. Nothing was sent and '
            + 'nothing was decrypted, and the tool does not guess which of the two '
            + 'is right. A public tag needs the key alone -- the id is derived '
            + 'from it -- so remove data-project, or correct whichever of the two '
            + 'is wrong.',

        /* -- A configuration that cannot be used, wherever it was written --
           The settings can also be declared in window.annotepageConfig, for the
           pages where a tag cannot carry them -- concatenated scripts, a module,
           an asset pipeline (00-preamble). These say what is wrong with one,
           and they never name a tag: whoever reads them may not have one. */
        'tag.title_config': 'This annotepage configuration cannot be used',
        'tag.two_sources':
            'This page declares annotepage twice -- on the tag and in '
            + 'window.annotepageConfig -- and the two disagree about "{name}". '
            + 'Nothing was sent and nothing was decrypted, and the tool does not '
            + 'pick a winner: whichever it took, somebody would have configured '
            + 'the tool and never known it was ignored. Correct one of the two, or '
            + 'remove it.',
        'tag.config_no_server':
            'The annotepage configuration on this page (window.annotepageConfig) '
            + 'names no server address, and there is no tag to deduce one from. '
            + 'Nothing was sent: an address guessed wrong would send the notes '
            + 'nowhere at all. Add server: "https://.../api.php" to it.',
        'tag.config_setting':
            'The annotepage configuration on this page (window.annotepageConfig) '
            + 'carries "{name}", which is not a setting of this tool. Nothing was '
            + 'read from it -- a setting whose name is wrong is a setting nobody '
            + 'set. The names are the ones written on the tag, without data-.',
        'tag.config_value':
            'The setting "{name}" of the annotepage configuration on this page '
            + '(window.annotepageConfig) has to be written as text, between '
            + 'quotes. Nothing was read from it.',
        'tag.config_shape':
            'window.annotepageConfig on this page is not an object. It is written '
            + 'window.annotepageConfig = { server: "...", key: "..." }, before the '
            + 'client is loaded. Nothing was read from it.',
        /* The page a document declares for itself (data-page). Said for both
           sources, like the five above: the reader may hold either. */
        'tag.page_shape':
            'This document declares which page it is (data-page on the tag, or '
            + 'page in window.annotepageConfig), and what it declares is not a '
            + 'page path. It is written like the path of an address -- '
            + '/reviews/budget.html -- with a single leading slash, no space, no '
            + '".." and 300 characters at most. Nothing was sent and nothing was '
            + 'decrypted: a page named wrongly is a page whose notes nobody '
            + 'else would find.',
        'tag.page_outside_path':
            'This document declares which page it is (data-page) and a path '
            + 'prefix (data-path), and the page is outside the prefix: the tool '
            + 'would never start here. Nothing was sent. Correct one of the two, '
            + 'or remove the prefix -- a document that names its own page does '
            + 'not need one.',

        /* -- Setup --------------------------------------------------------- */
        'setup.title': 'Install annotepage on this site',
        'setup.generate': 'Generate a key and create the project',
        'setup.warning_title': 'Read this before continuing',
        'setup.warning':
            'The key below is the ONLY secret of the project, and nobody else has '
            + 'it: not the server, not the author of the tool, nobody you can ask. '
            + 'KEY LOST = NOTES LOST, for good, with no recovery. Put it away now, '
            + 'where your team keeps its passwords, before continuing.',
        'setup.key': 'The project key -- keep it',
        'setup.project': 'The project id -- public, it goes into the page',
        'setup.tag': 'The tag to paste at the end of <body>, on the pages to annotate',
        'setup.config': 'The configuration to declare before the client is loaded, '
            + 'on the pages to annotate',
        'setup.server': 'To declare in the server configuration',
        'setup.copy': 'Copy',
        'setup.copied': 'Copied',
        'setup.copy_failed': 'Select the text and copy it by hand.',
        'setup.continue': 'I have put the key away, continue',
        'setup.done':
            'The key is remembered by this browser. Paste the tag above into the '
            + 'pages, declare the project on the server, then reload this page: the '
            + 'tool takes over.',
        'setup.no_server':
            'No server address is declared on the tag (data-server), and the client '
            + 'does not come from the site: it cannot guess where to write. Add '
            + 'data-server to the tag.',
        'setup.plain_mode':
            'This project is declared in PLAIN mode: the server will read the '
            + 'notes, the names and the paths. That mode is only acceptable if '
            + 'the server is the site itself, behind the same access restriction. A '
            + 'relay will refuse it.',

        /* -- The secure context, without which nothing is possible --------- */
        'context.title': 'annotepage cannot work on this page',
        'context.help':
            'Encrypting the notes and grouping them by page rest on WebCrypto, '
            + 'which the browser only provides in a secure context: https, or '
            + 'localhost. This page is not one. Nothing can be written or read '
            + 'back here while it is served this way.',

        /* -- Odds and ends ------------------------------------------------- */
        'date.unknown': 'unknown date'
    };

    /* ==== 20-crypto.js ==== */

    /* -- 6. The key, the three derivations, the envelope --------------------

       This whole file implements FORMAT.md sections 1, 3 and 4, and nothing
       else. When a line here contradicts FORMAT.md, this line is wrong.

       THE KEY NEVER LEAVES THE BROWSER. It is not sent to the server in any
       form, in any mode, derived forms included. The only path out of here is
       the setup screen, which shows it to the person who has just generated it
       so that they can put it away. */

    const HKDF_SALT_STRING = 'annotepage/1';
    const KEY_LENGTH = 43;         // 32 bytes in base64url without padding
    const NONCE_LENGTH = 16;        // 12 bytes in base64url without padding

    /* WebCrypto only exists in a SECURE context: https, or localhost. On a
       staging site served over bare http, subtle is missing and the tool can do
       NOTHING -- not even compute the page index, which is an HMAC in both modes.
       We find that out here, once, so we can say it on screen instead of
       throwing an unreadable error on the first click. */
    const CRYPTO = window.crypto && window.crypto.subtle ? window.crypto : null;

    /** 32 bytes from the browser's generator, and from nowhere else. */
    const generateSalt = () => {
        const bytes = new Uint8Array(32);
        CRYPTO.getRandomValues(bytes);
        return b64url(bytes);
    };

    /**
     * The text of a key -> its 32 bytes, or null.
     *
     * We refuse anything that has not exactly the right shape rather than
     * "cleaning up" spaces or dashes: an almost-right key derives a wrong
     * project id, and the message "this key is not the key of this project"
     * would then send someone looking in the wrong place.
     */
    const keyFromText = (text) => {
        const t = String(text == null ? '' : text).trim();
        if (!/^[A-Za-z0-9_-]{43}$/.test(t)) return null;
        const bytes = fromB64url(t);
        return bytes && bytes.length === 32 ? bytes : null;
    };

    /**
     * The three derivations, in one go.
     *
     * TRAP, named because it costs dearly: HKDF's "salt" parameter is NOT our
     * key. Our key is the input keying material (IKM); HKDF's salt is the
     * fixed, public string "annotepage/1", which separates this tool from any
     * other software one might one day trust with the same secret. Swapping them
     * produces a system that works, that encrypts, and whose notes become
     * unreadable on the first reimplementation.
     */
    const derive = (keyBytes) => {
        const params = (label) => ({
            name: 'HKDF',
            hash: 'SHA-256',
            salt: utf8(HKDF_SALT_STRING),   // HKDF's salt, NOT our key: see above
            info: utf8(label)
        });

        return CRYPTO.subtle
            .importKey('raw', keyBytes, 'HKDF', false, ['deriveBits', 'deriveKey'])
            .then((master) => Promise.all([
                CRYPTO.subtle.deriveBits(params('id'), master, 256),
                // The encryption key is generated NON-EXTRACTABLE. That is
                // hygiene, not a barrier: the key sleeps in localStorage right
                // next to it, and whoever reads one rebuilds the other in three
                // lines. We write it down so that nobody takes this "false" for
                // a protection it is not.
                CRYPTO.subtle.deriveKey(params('encrypted'), master,
                    { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']),
                CRYPTO.subtle.deriveBits(params('index'), master, 256)
            ]))
            .then((three) => CRYPTO.subtle
                .importKey('raw', three[2], { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
                .then((indexKey) => ({
                    // 16 bytes and not 32: this value travels in a query string,
                    // a tag attribute, a configuration file and an indexed
                    // column. 128 bits are unguessable, and 22 characters can be
                    // copied by hand -- 43 cannot.
                    id: b64url(new Uint8Array(three[0]).subarray(0, 16)),
                    encryptionKey: three[1],
                    indexKey: indexKey
                })));
    };

    /**
     * page_index = HMAC(index_key, path), first 16 bytes, base64url.
     *
     * NO normalisation other than format 1's (a single leading slash, no ".."
     * segment): no lowercasing, no stripping of a trailing slash, no decoding of
     * %xx. "/Contact" and "/contact" are two pages; "/a/" and "/a" are two
     * pages. It is what the browser gives, it is what we index -- and it is the
     * only way two implementations agree.
     *
     * The computation happens IN BOTH MODES: one code path, one way of grouping.
     * Two would have diverged by the second fix.
     *
     * A DOCUMENT THAT DECLARES ITS PAGE IS THAT PAGE, wherever it was opened from
     * (data-page, 00-preamble). Already judged there, so it is returned as it was
     * written: this is the one place a page comes from, and everything that asks
     * -- the index, the scope, the note, the navigation watch -- gets one answer.
     */
    const pagePath = () => {
        if (DECLARED_PAGE) return DECLARED_PAGE;
        let c = String(location.pathname || '/');
        if (c.charAt(0) !== '/') c = '/' + c;
        c = c.replace(/^\/+/, '/');
        if (c.indexOf('/../') !== -1 || /\/\.\.$/.test(c)) {
            c = c.split('/').filter((s) => s !== '..').join('/') || '/';
            if (c.charAt(0) !== '/') c = '/' + c;
        }
        return c;
    };

    const indexOfPath = (indexKey, path) =>
        CRYPTO.subtle.sign('HMAC', indexKey, utf8(path))
            .then((signature) => b64url(new Uint8Array(signature).subarray(0, 16)));

    /* -- The envelope --------------------------------------------------------
       AES-256-GCM, no exception and no fallback. No choice of algorithm, no
       negotiation, no "suite": a format that negotiates is a format that gets
       pushed down onto its weakest option. */

    /**
     * The AAD binds the envelope to its place. Without it, a malicious server
     * can move a note from one page to another, or from one project to another:
     * decryption would succeed and the note would appear under an element it
     * was not aimed at.
     */
    const aad = (project, pageIndex, role) =>
        utf8(FORMAT + '\n' + project + '\n' + pageIndex + '\n' + role);

    const envelopeError = (reason) => {
        const e = new Error('envelope ' + reason);
        e.reason = reason;
        return e;
    };

    /** An empty field is ABSENT from the object, it is not written as "". Same
        rule as in the text export, and for the same reason: do not write a key
        to say there is nothing. */
    const compact = (object) => {
        const clean = {};
        Object.keys(object).forEach((key) => {
            const v = object[key];
            if (v !== undefined && v !== null && String(v) !== '') clean[key] = String(v);
        });
        return clean;
    };

    const seal = (encryptionKey, project, pageIndex, role, object) => {
        // A 12-byte nonce drawn at EVERY encryption. Never a counter, never
        // derived from the content, never reused: a nonce repeated with the same
        // key under GCM does not leak a note, it leaks the authentication key.
        const nonce = new Uint8Array(12);
        CRYPTO.getRandomValues(nonce);
        const plain = utf8(JSON.stringify(compact(object)));
        return CRYPTO.subtle.encrypt(
            { name: 'AES-GCM', iv: nonce, additionalData: aad(project, pageIndex, role), tagLength: 128 },
            encryptionKey, plain
        ).then((ciphertext) => 'ap' + FORMAT + '.' + b64url(nonce) + '.' + b64url(ciphertext));
    };

    /**
     * Returns the JSON object of the envelope.
     *
     * Rejects with a reason:
     *   'newer'       the envelope carries a format number above ours. We do not
     *                 guess at cryptography: flat refusal, the note is skipped
     *                 and counted, and the tool SAYS that it exists.
     *   'unreadable'  invalid shape, or decryption failed -- wrong key, note
     *                 moved by the server, damaged bytes. All three are worth
     *                 the same to the reader: there is nothing to read.
     */
    const open = (encryptionKey, project, pageIndex, role, envelope) => {
        const parts = String(envelope == null ? '' : envelope).split('.');
        if (parts.length !== 3) return Promise.reject(envelopeError('unreadable'));

        const mark = /^ap(\d+)$/.exec(parts[0]);
        if (!mark) return Promise.reject(envelopeError('unreadable'));
        const number = parseInt(mark[1], 10);
        if (number > FORMAT) return Promise.reject(envelopeError('newer'));
        if (number !== FORMAT) return Promise.reject(envelopeError('unreadable'));

        // A reader that counts a nonce of another length refuses the row instead
        // of guessing.
        if (parts[1].length !== NONCE_LENGTH) return Promise.reject(envelopeError('unreadable'));
        const nonce = fromB64url(parts[1]);
        const ciphertext = fromB64url(parts[2]);
        if (!nonce || nonce.length !== 12 || !ciphertext) {
            return Promise.reject(envelopeError('unreadable'));
        }

        return CRYPTO.subtle.decrypt(
            { name: 'AES-GCM', iv: nonce, additionalData: aad(project, pageIndex, role), tagLength: 128 },
            encryptionKey, ciphertext
        ).then((plain) => {
            let object = null;
            try {
                object = JSON.parse(fromUtf8(new Uint8Array(plain)));
            } catch (e) {
                throw envelopeError('unreadable');
            }
            if (!object || typeof object !== 'object' || Array.isArray(object)) {
                throw envelopeError('unreadable');
            }
            return object;
        }, () => {
            // GCM does not say WHY it refuses, and that is intended: wrong key,
            // different AAD, one changed byte, everything lands here.
            throw envelopeError('unreadable');
        });
    };

    /* ==== 30-state.js ==== */

    /* -- 7. State, browser memory, scope ------------------------------------- */

    let host = null;            // the single element added to the site
    let root = null;            // its shadow root
    let dockEl = null;          // the element the panel is drawn INSIDE (container
                                // option), or null when the tool floats as it always
                                // has. Set at buildHost, read where the host is put
                                // back after a navigation (85-pages)
    let ui = null;              // the interface elements, once built
    let mode = false;           // is annotation mode on?
    let notes = [];             // the page's notes, as the server states them
    let anchored = [];          // { element, notes[] } : the notes found again
    let orphans = [];           // notes whose element was not found
    let historyOpen = false;    // resolved AND deployed notes are folded away
    let totals = null;          // { notes, open, pages } for the WHOLE project, or
                                // null: a server older than 2.5.0 does not send it,
                                // and the panel simply does not show the line
    let retention = 0;          // days a thread is kept after its last message, 0
                                // when nothing expires. A server older than 2.7.0
                                // sends nothing, which reads as 0 -- the promise
                                // it made before this key existed
    let expired = null;         // { notes, pages, last_sweep } : what retention has
                                // already taken from this project. null on a server
                                // that does not count, which is not the same thing
                                // as a project it has never taken anything from
    let serverWide = null;      // { projects, notes, pages } for the WHOLE server,
                                // and only where its operator published them.
                                // Absent everywhere else, on purpose
    let world = null;           // { servers|null, sites|null, notes } for EVERY annotepage
                                // server together, as this one was last told.
                                // null where the server takes no part in the
                                // statistics, or has not reported yet
    let target = null;          // element being annotated
    let hovered = null;         // element under the pointer
    let currentFailure = null;  // { title, detail } shown in the panel
    let author = '';            // read at startup: see 90-boot
    let side = 'right';         // which edge the panel sits on: see readSide
    let timer = null;
    let rafPending = false;

    /* The page is somebody else's, and it moves. `observer` watches it WHILE
       annotation mode is on -- never outside it -- and its only job is to raise
       `domDirty`. The work itself belongs to the animation frame in
       refreshPositions: a page that mutates in a loop would otherwise pay for a
       full re-anchoring on every single mutation. */
    let observer = null;
    let domDirty = false;

    /* What we did NOT manage to read at the last load. We count it so we can say
       it: a note skipped in silence is a note that disappears. */
    let skipped = { newer: 0, unreadable: 0, unknown: 0 };

    /* The key of this project, and everything derived from it. "keys" stays
       null as long as the key is unknown: no request, no decryption goes out
       before then. */
    let keyText = '';
    let keys = null;            // { id, encryptionKey, indexKey }
    let PAGE_INDEX = '';        // blind index of the current page

    /* WHICH PAGE THAT INDEX BELONGS TO. Read once at boot, it was the only
       answer for the life of the document -- and a router that changes the path
       without a reload kept the first page's notes on every later one. It is now
       written wherever the index is computed, and compared against the address at
       every sign of navigation (85-pages). */
    let PAGE_PATH = '';
    /* True while this copy stands down because the current path is outside the
       declared prefix. A full load would simply have stayed silent; a copy that
       outlives its first page has to remember WHY it is silent, because only this
       reason goes away when the path changes. */
    let outOfScope = false;
    /* The number of the boot under way. Raised by every start() and by leaving
       the declared prefix, so that an answer landing for an earlier boot can tell
       it no longer belongs to the page (bootIsStale, 85-pages). */
    let bootRun = 0;

    const inTool = (n) => !!(host && n && (n === host || host.contains(n)));

    /* -- The browser's memory ------------------------------------------------
       The try/catch blocks wrap ONLY the storage access, because that is the
       only thing here that is allowed to fail: private browsing, or storage
       refused by a browser policy. Widening them would turn a programming
       mistake into a silent failure, and therefore into one nobody can find. */

    // A per-browser convenience, not an identity: nobody is authenticated, and
    // the name is there to know who to talk to, not to prove who one is.
    const AUTHOR_KEY = 'annotepage/author';

    /* The side the panel sits on. GLOBAL, exactly like the name above and
       deliberately NOT under the project id: which edge a panel should sit on is
       a fact about the screen and the hand in front of it, not about the project
       being reviewed. Asking again on the next project would be asking the same
       person the same question twice.

       Two values and no third one. Annotation mode makes the layer take every
       click, so every pixel of panel is a pixel of page that can no longer be
       pointed at -- a panel that could sit anywhere would only move that loss
       around, and would have to be moved back. */
    const SIDE_KEY = 'annotepage/side';

    function readSide() {
        try {
            return window.localStorage.getItem(SIDE_KEY) === 'left' ? 'left' : 'right';
        } catch (e) {
            // Without storage the panel starts on the right every visit: the
            // choice still works, it is just not remembered.
            return 'right';
        }
    }

    function writeSide(value) {
        side = value === 'left' ? 'left' : 'right';
        try {
            window.localStorage.setItem(SIDE_KEY, side);
        } catch (e) {
            // No consequence: only the memory of the side is lost.
        }
    }

    /* The key is stored UNDER THE PROJECT ID. That naming is not cosmetic: two
       projects reviewed from the same browser must not overwrite each other.

       An unpleasant consequence, to be stated: localStorage is PER ORIGIN. The
       day staging becomes production, every reviewer has to paste the key once
       more on the new domain. The notes themselves do not move -- and that is
       exactly what the rule "the domain is not in the key" buys. */
    const keyKey = (project) => 'annotepage/key/' + project;

    const readSalt = (project) => {
        try {
            return String(window.localStorage.getItem(keyKey(project)) || '').trim();
        } catch (e) {
            // Without storage the key will be asked for on every visit: that is
            // less comfortable, it is not a failure.
            return '';
        }
    };

    const writeSalt = (project, text) => {
        try {
            window.localStorage.setItem(keyKey(project), text);
            return true;
        } catch (e) {
            // We return false so the screen can SAY it: a key that is not kept
            // will have to be pasted again on every page, and it is better to
            // know that straight away than on the third time.
            return false;
        }
    };

    const forgetSalt = (project) => {
        try {
            window.localStorage.removeItem(keyKey(project));
        } catch (e) {
            // Nothing to do: there was no storage in the first place.
        }
    };

    /* WHAT EACH NOTE LOOKED LIKE WHEN THE READER LAST LOOKED AT IT. A reply or a
       resolution can land without the reader doing anything -- read on the next
       visit, or pushed in by the host's refresh() -- and the panel would show it
       with nothing to say it is new. We keep, per note id, a short signature of its
       last-seen state (never its text, which stays on the server); a note whose
       signature has moved since is marked "new" until it is opened.

       UNDER THE PROJECT ID, exactly like the key and for the same reason: two
       projects reviewed from one browser must not cross, and note ids restart per
       project. */
    const SEEN_KEY = (project) => 'annotepage/seen/' + project;

    const readSeen = (project) => {
        try {
            const raw = window.localStorage.getItem(SEEN_KEY(project));
            if (!raw) return {};
            const map = JSON.parse(raw);
            return (map && typeof map === 'object') ? map : {};
        } catch (e) {
            // No storage, or a value we did not write: start clean. The only cost
            // is that nothing reads as "new" until notes are opened once.
            return {};
        }
    };

    const writeSeen = (project, map) => {
        try {
            window.localStorage.setItem(SEEN_KEY(project), JSON.stringify(map));
        } catch (e) {
            // No consequence beyond the "new" marks not surviving this visit.
        }
    };

    function readAuthor() {
        let raw = '';
        try {
            raw = window.localStorage.getItem(AUTHOR_KEY) || '';
        } catch (e) {
            return '';
        }
        return normalize(raw);
    }

    function writeAuthor(value) {
        author = value;
        // A DECLARED author (AUTHOR_FIXED, 00-preamble) is the host's to set, not
        // the browser's to remember: it is kept in memory for the session -- which
        // the line above does -- and never written to the shared author key, where
        // it would bleed onto every other project reviewed from this browser. This
        // is also the "keep in memory even when storage throws" the option asks
        // for: the value is held whatever the storage does, with nothing said.
        if (AUTHOR_FIXED) return;
        try {
            window.localStorage.setItem(AUTHOR_KEY, value);
        } catch (e) {
            // No consequence: only the memory of the name is lost.
        }
    }

    /* -- The scope -----------------------------------------------------------
       Two checks, and neither is a security measure. They keep a tag left in a
       shared template from collecting notes where the project does not go, and
       keep a client from talking to a server that is going to say no. The real
       boundary is the server's domain lock (FORMAT.md section 6.2), which is
       itself only an anti-abuse measure. */

    const inScope = () => {
        if (DOMAINS.length && DOMAINS.indexOf(location.origin) === -1) return false;
        if (PATH_PREFIX && pagePath().indexOf(PATH_PREFIX) !== 0) return false;
        return true;
    };

    /* -- The zone ------------------------------------------------------------
       Where on the page a note can be WRITTEN (data-zone). Reading is never
       restricted: a note anchored outside the zone is still listed and badged,
       because a note written before the zone was declared is still a note.

       Everything below takes what it judges as parameters -- the element, the
       selector, the browser's own verdict on a selector -- so that
       client/tools/check.mjs runs it against plain objects. */

    /**
     * The items of a selector list, split on the commas that separate them.
     *
     * NOT text.split(','): a comma inside :is(a, b), inside [title="a,b"] or
     * after a backslash belongs to one item. What an item is still left to the
     * browser -- this only has to find where one ends, so that the console can
     * name the item that is wrong instead of repeating a whole list back.
     */
    const selectorItems = (text) => {
        const items = [];
        let depth = 0;
        let quote = '';
        let from = 0;
        for (let i = 0; i < text.length; i += 1) {
            const c = text[i];
            if (c === '\\') {
                i += 1;
            } else if (quote) {
                if (c === quote) quote = '';
            } else if (c === '"' || c === '\'') {
                quote = c;
            } else if (c === '(' || c === '[') {
                depth += 1;
            } else if ((c === ')' || c === ']') && depth > 0) {
                depth -= 1;
            } else if (c === ',' && depth === 0) {
                items.push(text.slice(from, i).trim());
                from = i + 1;
            }
        }
        items.push(text.slice(from).trim());
        return items;
    };

    /**
     * The declared zone, judged once: { declared, valid, selector, broken }.
     *
     * `compiles` is the browser asked about one selector. It is the only judge
     * of CSS here -- a second grammar written in this file would be a second one
     * to keep in step with every browser.
     *
     * AN EMPTY ITEM IS BROKEN TOO: ".a," and ", .b" are refused by every browser,
     * and so is an empty attribute. `broken` is what the console line names.
     *
     * AND INVALID NEVER MEANS "EVERYWHERE". A selector that does not parse
     * restricts to nothing at all: falling back on the whole page would open
     * every part the site meant to close, with nothing on screen to say so.
     */
    const zoneFrom = (declared, text, compiles) => {
        if (!declared) return { declared: false, valid: true, selector: '', broken: '' };
        const selector = String(text).trim();
        const items = selectorItems(selector);
        for (let i = 0; i < items.length; i += 1) {
            if (items[i] === '' || !compiles(items[i])) {
                return { declared: true, valid: false, selector: selector, broken: items[i] };
            }
        }
        /* The whole list as well: the items passing one by one is what the
           split believes, and the list is what will actually be matched. */
        if (!compiles(selector)) return { declared: true, valid: false, selector: selector, broken: selector };
        return { declared: true, valid: true, selector: selector, broken: '' };
    };

    /** The zone element holding `el` -- `el` itself when it matches -- or null.
        Walked by hand rather than with closest(), so that the walk is the code
        under test and not a stand-in for it. */
    const zoneHolding = (el, selector) => {
        for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
            if (n.matches(selector)) return n;
        }
        return null;
    };

    /** 'anywhere' (no zone declared), 'inside', 'outside', or 'nowhere' (a
        selector that is not one). Asked at every pick, never cached: the zone
        may have been rendered, or replaced, since the last one. */
    const pickVerdict = (zone, el) => {
        if (!zone.declared) return 'anywhere';
        if (!zone.valid) return 'nowhere';
        return zoneHolding(el, zone.selector) ? 'inside' : 'outside';
    };

    /** Of the elements matching the zone, those no other match contains. A
        nested zone adds no room to write, and outlining it too would draw a
        frame inside a frame for every paragraph of `.article, .article p`. */
    const outermostZones = (elements, selector) => {
        const outer = [];
        for (let i = 0; i < elements.length; i += 1) {
            if (!zoneHolding(elements[i].parentElement, selector)) outer.push(elements[i]);
        }
        return outer;
    };

    /* ==== 40-api.js ==== */

    /* -- 8. The API ---------------------------------------------------------
       The contract, as the server fixed it:

         200 + application/json      normal response
         200 + JSON "active: false"  tool dropped in, not configured -> stand down
         404 + text/plain            nothing at this address -> stand down
         4xx/5xx + text/plain        message written for a human -> SHOW IT
         4xx with no readable text   FLAT REFUSAL, almost always a firewall ->
                                     name it, with its code (see below)
         anything else               PHP not executed -> stand down

       This function never rejects and never writes to the console: it returns a
       cause, and the caller decides whether we keep quiet or speak. */

    /* -- 8bis. THE FORMAT THE SERVER ANNOUNCES, AND WHAT WE DO ABOUT IT ------
       The three components -- this client, the MCP package, the server -- speak
       ONE protocol number, and nothing at build time can hold them together once
       they are deployed: this file comes from a CDN, the server is updated by
       whoever runs it, on their own day. tools/check-versions.mjs makes the three
       agree IN THE REPOSITORY; it has never seen a deployment.

       So they are compared HERE, at runtime, on the only thing that crosses the
       wire: the `format` the server writes into the envelope of every answer
       (api.php, AP_FORMAT). It has been sent since format 2 and nobody read it.

       WHAT A DISAGREEMENT COSTS, AND WHY IT IS SILENT: the server accepts the
       write, stores an envelope it does not know how to read back, and the only
       symptom is a reader that quietly skips rows. Nothing fails, nothing is
       logged, and the note is gone by the time anybody goes looking.

       THE TWO DIRECTIONS ARE NOT SYMMETRICAL, and that asymmetry IS the decision:

         SERVER NEWER THAN US -- we can guarantee nothing: neither that we read
         what is there, nor that what we write can be read back. We say it, and we
         REFUSE TO WRITE. A wrong envelope is the damage that cannot be taken
         back, because nothing is ever deleted in this tool; showing a page we may
         be reading incompletely is taken back by reloading.

         SERVER OLDER THAN US -- we still know how to read it. Format 1 rows are
         read by this client today (openNote, below), and that is exactly what the
         per-row rule buys (FORMAT.md section 7). Mention only, no refusal.

       IT IS A STATE, NOT AN ALARM. The mention is drawn in the panel at every
       draw, in the register of the public-key notice: it describes what one is
       looking AT, it is not an event that has just happened.

       EVERY DOUBT IS A SILENCE, exactly as for the announced client version
       (80-upgrade). The number comes off the network from a server we do not own:
       absent, not a number, out of shape, equal to ours -- carry on, say nothing.
       It is matched against a shape before it is compared, and it is only ever
       COMPARED: nothing here is concatenated anywhere. */

    const FORMAT_SHAPE = /^(0|[1-9][0-9]{0,3})$/;

    /* 0 means "nothing readable was announced", which is also the state of a
       server too old to send the field at all. Nothing is said then: a number we
       do not have is not a disagreement. */
    let serverFormat = 0;

    const readAnnouncedFormat = (data) => {
        if (!data || typeof data !== 'object') return;
        const announced = data.format;
        // A JSON number, as api.php sends it. A string is accepted too: an
        // intermediary that re-encodes the envelope is not a reason to go blind.
        if (typeof announced !== 'number' && typeof announced !== 'string') return;
        const text = String(announced);
        if (!FORMAT_SHAPE.test(text)) return;
        serverFormat = parseInt(text, 10);
    };

    /** The server speaks a format we do not: this copy must not write. */
    const serverIsNewer = () => serverFormat > FORMAT;

    /** The server speaks an older one: we read it, and we say so. */
    const serverIsOlder = () => serverFormat > 0 && serverFormat < FORMAT;

    const call = (action, body) => {
        if (!API) return Promise.resolve({ ok: false, cause: 'inactive' });

        /* THE SINGLE CHOKE POINT OF THE REFUSAL. Every write this client makes
           goes through here -- a note, a reply, a resolution, and whatever is
           added tomorrow -- and a check written at the three call sites instead
           of this one is the check the fourth call site forgets. A READ is never
           refused: what we cannot read is already counted and said (readFailure
           below), and refusing to read would hide notes rather than protect
           them. */
        if (body && serverIsNewer()) {
            return Promise.resolve({ ok: false, cause: 'format-newer' });
        }

        const options = {
            method: body ? 'POST' : 'GET',
            cache: 'no-store',
            // On a relay this means "no cookie": that is what we want. The
            // project is not a session, it is a bearer token (FORMAT.md section
            // 6.3), and the urlencoded body makes a write a "simple request" in
            // the CORS sense -- so no OPTIONS preflight.
            credentials: 'same-origin'
        };
        if (body) options.body = body;

        let address = API + (API.indexOf('?') === -1 ? '?' : '&')
            + 'action=' + encodeURIComponent(action);
        if (!body) {
            // The real path is NEVER sent, in any mode: only the blind index
            // goes out. Sending the path in plain mode and the index in
            // encrypted mode would make two code paths, and the second would be
            // the less tested one.
            address += '&project=' + encodeURIComponent(PROJECT)
                + '&index=' + encodeURIComponent(PAGE_INDEX);
        }

        return fetch(address, options)
            .then((response) => response.text().then((text) => ({ response: response, text: text })))
            .then((r) => {
                const status = r.response.status;
                const type = (r.response.headers.get('content-type') || '').toLowerCase();
                const isJson = type.indexOf('application/json') !== -1;

                if (r.response.ok && isJson) {
                    let data = null;
                    try {
                        data = JSON.parse(r.text);
                    } catch (e) {
                        return { ok: false, cause: 'nonjson' };
                    }
                    /* Read from EVERY answer, not just the first: a server
                       updated while a page stayed open all afternoon says so on
                       its next answer, and the panel follows it. */
                    readAnnouncedFormat(data);
                    // The tool is dropped in here but not configured: it SAYS so
                    // with a 200, so as not to leave the browser an error to log.
                    // We stand down, as on a 404.
                    if (data && data.active === false) {
                        return { ok: false, cause: 'inactive' };
                    }
                    return { ok: true, data: data };
                }
                if (status === 404) {
                    // The tool is not configured here -- or there is nothing at
                    // this address. Either way: silence.
                    return { ok: false, cause: 'inactive' };
                }
                if (!r.response.ok && type.indexOf('text/plain') !== -1) {
                    return { ok: false, cause: 'server', message: clip(r.text.trim(), 2000) };
                }

                /* THE FLAT REFUSAL. Seen in production: a hosting firewall
                   answers 403 with an HTML page, and the client showed "the
                   server answered something unexpected". That was true and
                   useless -- nobody knew what to do with the sentence.

                   It is not our server speaking: it is an intermediary that
                   decided the request looked like an attack, often because of a
                   word in the text that was typed. So we name the refusal, we
                   give its code, and we suggest the one move that really gets
                   around it: rephrase. The text stays in the form -- that has
                   never changed and will not. */
                if (status === 413) return { ok: false, cause: 'refused-size', code: status };
                if (status === 429) return { ok: false, cause: 'refused-rate', code: status };
                if (status >= 400 && status < 500) return { ok: false, cause: 'refused', code: status };
                if (status >= 500) return { ok: false, cause: 'failure', code: status };

                // A 200 that is not JSON: PHP is not executed, the source is
                // served in the clear, or an intermediary answered.
                return { ok: false, cause: 'nonjson' };
            })
            .catch(() => ({ ok: false, cause: 'network' }));
    };

    /** Turns a cause into a showable failure. Returns null if there is nothing
        to say. */
    const failureFrom = (result, title) => {
        if (result.ok) return null;
        const say = (key) => ({ title: T(title), detail: T(key, { code: result.code }) });
        /* Nothing left this browser. The message names BOTH numbers, because
           "incompatible" sends somebody hunting, and two numbers say in one line
           which of the two ends is behind. */
        if (result.cause === 'format-newer') {
            return { title: T(title),
                     detail: T('format.write_refused',
                               { server: serverFormat, ours: FORMAT }) };
        }
        if (result.cause === 'server') return { title: T(title), detail: result.message };
        if (result.cause === 'network') return say('error.network');
        if (result.cause === 'refused') return say('error.refused');
        if (result.cause === 'refused-size') return say('error.refused_size');
        if (result.cause === 'refused-rate') return say('error.refused_rate');
        if (result.cause === 'failure') return say('error.server_failure');
        return say('error.unexpected');
    };

    /* -- 9. Writing: the mode decides where the fields go --------------------
       One single place builds a request body. In plain mode the fields go out as
       they are -- exactly format 1's columns. In encrypted mode, EVERYTHING typed
       or observed goes into the envelope: encrypting the text alone would hand
       over the site's tree, the wording of its elements and the names of its
       reviewers (FORMAT.md section 2.3). */

    const PAYLOAD_FIELDS = ['page', 'selector', 'fingerprint', 'excerpt',
                            'author', 'text', 'version', 'environment', 'viewport'];

    const noteBody = (fields, replyTo) => {
        const body = new URLSearchParams();
        body.set('project', PROJECT);
        body.set('mode', MODE);
        if (replyTo) {
            // A reply INHERITS the page index of its parent, and in plain mode
            // its page and its element. Asking the client for them again would
            // open the door to a reply attached somewhere other than the note it
            // comments on.
            body.set('reply_to', String(replyTo));
        } else {
            body.set('index', PAGE_INDEX);
        }

        if (MODE === 'plain') {
            PAYLOAD_FIELDS.forEach((key) => {
                if (fields[key] !== undefined) body.set(key, String(fields[key]));
            });
            return Promise.resolve(body);
        }
        // The AAD uses the page index WE computed, never the one the server
        // announces: it is precisely against a server that moves a note from one
        // page to another that the AAD exists.
        return seal(keys.encryptionKey, PROJECT, PAGE_INDEX, 'note', fields)
            .then((envelope) => {
                body.set('payload', envelope);
                return body;
            });
    };

    const resolutionBody = (note, mark, name) => {
        const body = new URLSearchParams();
        body.set('project', PROJECT);
        body.set('id', String(note.id));
        body.set('resolved', mark ? '1' : '0');
        if (!mark) {
            // Reopening writes nothing: the server clears the resolution. We do
            // not ask for the fixer's name in order to cancel the fix.
            return Promise.resolve(body);
        }
        if (MODE === 'plain') {
            body.set('by', name);
            body.set('version', SITE_VERSION);
            return Promise.resolve(body);
        }
        // A second envelope, its own nonce, its own role: it is written by
        // another person, at another moment, often from another machine. Melting
        // it into the note's envelope would mean re-encrypting a note we have
        // no right to rewrite.
        return seal(keys.encryptionKey, PROJECT, PAGE_INDEX, 'resolution',
                    { by: name, version: SITE_VERSION })
            .then((envelope) => {
                body.set('resolution_payload', envelope);
                return body;
            });
    };

    /* -- 10. Reading: open what we can, count what we cannot ------------------ */

    const fillFrom = (note, object) => {
        // UNKNOWN fields of the object are ignored in silence: that is what
        // makes it possible to add one some day without changing the format
        // number.
        PAYLOAD_FIELDS.forEach((key) => {
            note[key] = object[key] === undefined ? '' : String(object[key]);
        });
        return note;
    };

    /**
     * One row -> one readable note, or null if we cannot read it.
     * What is skipped is COUNTED: a note that disappears in silence is worse
     * than a note we announce we cannot read.
     */
    const openNote = (note) => {
        if (!note || typeof note !== 'object') return Promise.resolve(null);

        // "mode" missing or empty: the row comes from format 1, it is plain.
        const m = String(note.mode || 'plain');

        if (m === 'plain') return Promise.resolve(note);

        if (m !== 'encrypted') {
            // Neither guessed, nor blanked without saying so.
            skipped.unknown += 1;
            return Promise.resolve(null);
        }

        return open(keys.encryptionKey, PROJECT, PAGE_INDEX, 'note', note.payload)
            .then(
                (object) => fillFrom(note, object),
                (e) => {
                    if (e && e.reason === 'newer') skipped.newer += 1;
                    else skipped.unreadable += 1;
                    return null;
                }
            )
            /* THE TITLE, IN ITS OWN ENVELOPE. Forgiven like the resolution below
               it: a title that will not open costs a title, never the note. The
               note is the thing; the title is a label on it, written later by
               whoever answered it. */
            .then((read) => {
                if (!read || !read.title_payload) return read;
                return open(keys.encryptionKey, PROJECT, PAGE_INDEX, 'title', read.title_payload)
                    .then(
                        (object) => {
                            read.title = object.title === undefined ? '' : String(object.title);
                            return read;
                        },
                        () => { read.title = ''; return read; }
                    );
            })
            .then((read) => {
                if (!read || !read.resolution_payload) return read;
                return open(keys.encryptionKey, PROJECT, PAGE_INDEX, 'resolution', read.resolution_payload)
                    .then(
                        (object) => {
                            read.resolved_by = object.by === undefined ? '' : String(object.by);
                            read.resolved_version = object.version === undefined ? '' : String(object.version);
                            return read;
                        },
                        () => {
                            /* The note reads, its resolution does not. We keep
                               the note: "resolved by somebody" beats nothing, and
                               the resolution date is in the clear anyway. */
                            read.resolved_by = '';
                            read.resolved_version = '';
                            return read;
                        }
                    );
            });
    };

    /** Opens a note and its replies. A reply is a note: same role. */
    const openThread = (note) =>
        openNote(note).then((parent) => {
            if (!parent) return null;
            const children = Array.isArray(parent.replies) ? parent.replies : [];
            if (!children.length) return parent;
            return Promise.all(children.map(openNote))
                .then((read) => {
                    parent.replies = read.filter(Boolean);
                    return parent;
                });
        });

    /* WHAT THE SERVER COUNTED, TAKEN ONLY IF ALL THREE ARE THERE AND ARE NUMBERS.
       A server older than 2.5.0 sends no `totals`, and the panel shows no figures
       rather than showing zeros -- an empty project and an old server look nothing
       alike, and a tool that confuses them teaches a reviewer to distrust it. */
    const readTotals = (data) => {
        const t = data && data.totals;
        if (!t || typeof t !== 'object') return null;
        const n = (v) => (typeof v === 'number' && isFinite(v) && v >= 0 ? Math.floor(v) : null);
        const notes = n(t.notes), open = n(t.open), pages = n(t.pages);
        if (notes === null || open === null || pages === null) return null;
        return { notes: notes, open: open, pages: pages };
    };

    /* HOW LONG THIS SERVER KEEPS A THREAD. Anything that is not a positive whole
       number reads as "nothing expires", which is what every server said before
       the key existed and what all but a relay says now. Guessed at in no
       direction: a tool that invented a retention would frighten a team whose
       notes are safe, and one that hid a real one would lose them theirs. */
    const readRetention = (data) => {
        const v = data && data.retention;
        return (typeof v === 'number' && isFinite(v) && v > 0) ? Math.floor(v) : 0;
    };

    /* WHAT RETENTION HAS ALREADY TAKEN. Two counts and a date, and the same rule
       as the totals above: absent or malformed reads as null, and null draws
       nothing. A project that has never lost a note answers zeroes, which is a
       different statement from a server that does not count -- the first is worth
       drawing, the second is not. */
    const readExpired = (data) => {
        const e = data && data.expired;
        if (!e || typeof e !== 'object') return null;
        const n = (v) => (typeof v === 'number' && isFinite(v) && v >= 0 ? Math.floor(v) : null);
        const notes = n(e.notes), pages = n(e.pages);
        if (notes === null || pages === null) return null;
        return {
            notes: notes,
            pages: pages,
            /* A date the server wrote, shown as it stands or not at all: parsing
               it here to reformat it would invent a timezone. */
            last: typeof e.last_sweep === 'string' && e.last_sweep !== '' ? e.last_sweep : null,
        };
    };

    /* WHAT THE WHOLE SERVER HOLDS, WHEN ITS OPERATOR PUBLISHED IT. The field is
       absent from every server that has not turned it on, which is all of them
       until somebody writes the key -- so this reads null far more often than not,
       and null draws nothing. */
    const readServerTotals = (data) => {
        const s = data && data.server;
        if (!s || typeof s !== 'object') return null;
        const n = (v) => (typeof v === 'number' && isFinite(v) && v >= 0 ? Math.floor(v) : null);
        const projects = n(s.projects), notes = n(s.notes), pages = n(s.pages);
        if (projects === null || notes === null || pages === null) return null;
        /* The two counts of what age took, server-wide. A server from before they
           existed sends the three above and not these: they read as zero, which is
           what a server with no retention would have answered anyway. */
        const goneNotes = n(s.expired_notes), gonePages = n(s.expired_pages);
        return {
            projects: projects, notes: notes, pages: pages,
            expiredNotes: goneNotes === null ? 0 : goneNotes,
            expiredPages: gonePages === null ? 0 : gonePages,
        };
    };

    /* WHAT EVERY ANNOTEPAGE SERVER HOLDS, TOGETHER. Three numbers this server was
       handed with the answer to its daily report and passes on: this page asks
       nobody else for them. Absent from a server that takes no part in the
       statistics and from one older than the field, and then null draws nothing. */
    const readWorld = (data) => {
        const w = data && data.world;
        if (!w || typeof w !== 'object') return null;
        const n = (v) => (typeof v === 'number' && isFinite(v) && v >= 0 ? Math.floor(v) : null);
        const notes = n(w.notes);
        if (notes === null) return null;
        /* THE COUNTS OF SERVERS AND OF SITES ARE THE SERVER'S TO GIVE OR NOT. It
           leaves each out while there are few -- "2 servers" beside five thousand
           notes reads as a small thing, and it is not one -- and then the row is
           the figures that are there. */
        return { servers: n(w.servers), sites: n(w.sites), notes: notes };
    };

    const readList = (data) => {
        skipped = { newer: 0, unreadable: 0, unknown: 0 };
        const raw = data && Array.isArray(data.notes) ? data.notes : [];
        return Promise.all(raw.map(openThread)).then((read) => read.filter(Boolean));
    };

    /** What we could not read, said on screen. Returns null if there is nothing
        to say. */
    const readFailure = () => {
        const lines = [];
        if (skipped.newer) {
            lines.push(readableCount(skipped.newer, '', 'read.newer_one', 'read.newer_n'));
        }
        if (skipped.unreadable) {
            lines.push(readableCount(skipped.unreadable, '', 'read.unreadable_one', 'read.unreadable_n'));
        }
        if (skipped.unknown) {
            lines.push(readableCount(skipped.unknown, '', 'read.unknown_one', 'read.unknown_n'));
        }
        if (!lines.length) return null;
        return { title: T('read.title_partial'), detail: lines.join('\n') };
    };

    /* ==== 50-anchors.js ==== */

    /* -- 11. The three anchors of an element ---------------------------------
       None is reliable on its own: a path breaks at the first inserted block, a
       fingerprint of classes breaks when the styling is redone, a text excerpt
       breaks at the editorial pass. Together they make it possible to DEGRADE --
       to flag the note as orphaned -- instead of losing it. */

    const cssPath = (el) => {
        const parts = [];
        let n = el;
        while (n && n.nodeType === 1 && n !== document.body && n !== document.documentElement) {
            const tag = n.localName;
            let rank = 1;
            let s = n.previousElementSibling;
            while (s) {
                if (s.localName === tag) rank += 1;
                s = s.previousElementSibling;
            }
            parts.unshift(tag + ':nth-of-type(' + rank + ')');
            n = n.parentElement;
        }
        // Too long for the column: we drop the leading segments. The path becomes
        // relative and may designate several elements -- which is exactly why the
        // fingerprint and the excerpt exist.
        let path = parts.join(' > ');
        while (path.length > MAX_SELECTOR && parts.length > 1) {
            parts.shift();
            path = parts.join(' > ');
        }
        return clip(path, MAX_SELECTOR);
    };

    const fingerprintOf = (el) => {
        if (!el || el.nodeType !== 1) return '';
        let e = el.localName;
        if (el.id) e += '#' + el.id;
        const classes = (el.getAttribute('class') || '').split(/\s+/).filter(Boolean);
        for (let i = 0; i < classes.length && i < 4; i += 1) e += '.' + classes[i];
        return clip(e, MAX_FINGERPRINT);
    };

    /**
     * The text by which a human recognises the element. It is what shows in the
     * panel: "About: Contact us". Never the path, never the fingerprint -- those
     * are anchors for machines.
     */
    const excerptOf = (el) => {
        if (!el || el.nodeType !== 1) return '';
        let t = normalize(el.textContent);
        if (!t) {
            t = normalize(
                el.getAttribute('alt') ||
                el.getAttribute('aria-label') ||
                el.getAttribute('placeholder') ||
                el.getAttribute('title') ||
                (el.localName === 'input' ? el.value : '') ||
                ''
            );
        }
        return clip(t, MAX_EXCERPT);
    };

    /* -- 12. Finding the element of a note ----------------------------------- */

    const score = (el, note) => {
        let s = 0;
        if (note.fingerprint && fingerprintOf(el) === note.fingerprint) s += 2;
        if (note.excerpt) {
            const t = excerptOf(el);
            if (t === note.excerpt) s += 2;
            else if (t && note.excerpt.length >= 12 && t.indexOf(note.excerpt.slice(0, 24)) === 0) s += 1;
        }
        return s;
    };

    /**
     * Three attempts, from the most precise to the widest. If none returns an
     * element that resembles it enough, the note becomes ORPHANED: it stays
     * readable in the panel, with its date and its author, instead of vanishing
     * without anyone knowing.
     */
    const findElement = (note) => {
        if (!note.selector && !note.fingerprint && !note.excerpt) return null;

        // 1. The path, confirmed by at least one of the two other anchors.
        if (note.selector) {
            let el = null;
            try {
                el = document.body.querySelector(note.selector);
            } catch (e) {
                el = null; // path gone invalid: this is not a failure
            }
            if (el && !inTool(el)) {
                if (!note.fingerprint && !note.excerpt) return el;
                if (score(el, note) >= 1) return el;
            }
        }

        // 2. The fingerprint: same tag, same classes, same id.
        if (note.fingerprint) {
            const tag = note.fingerprint.split(/[#.]/)[0];
            let candidates = [];
            try {
                candidates = Array.prototype.slice.call(document.body.querySelectorAll(tag));
            } catch (e) {
                candidates = [];
            }
            let best = null;
            let bestScore = 0;
            for (let i = 0; i < candidates.length; i += 1) {
                const c = candidates[i];
                if (inTool(c)) continue;
                const s = score(c, note);
                if (s > bestScore) {
                    best = c;
                    bestScore = s;
                }
            }
            if (best && bestScore >= 2) return best;
        }

        // 3. The text alone, if it is long enough not to designate just
        //    anything. It is the anchor that best survives a restyling.
        if (note.excerpt && note.excerpt.length >= 12) {
            const all = document.body.querySelectorAll('*');
            for (let i = 0; i < all.length; i += 1) {
                const c = all[i];
                if (inTool(c)) continue;
                if (excerptOf(c) === note.excerpt) return c;
            }
        }

        return null;
    };

    /** Splits the server's notes between elements found again and orphans. */
    const anchor = () => {
        anchored = [];
        orphans = [];
        for (let i = 0; i < notes.length; i += 1) {
            const note = notes[i];
            const el = findElement(note);
            if (!el) {
                orphans.push(note);
                continue;
            }
            let group = null;
            for (let j = 0; j < anchored.length; j += 1) {
                if (anchored[j].element === el) group = anchored[j];
            }
            if (!group) {
                group = { element: el, notes: [] };
                anchored.push(group);
            }
            group.notes.push(note);
        }
    };

    /* -- 12 bis. When the page redraws itself under the tool -------------------
       `anchor()` resolves the elements ONCE. A page that replaces a piece of its
       own DOM -- a click that re-renders a block, a framework that swaps a node
       for an equivalent one -- leaves us holding a node that is no longer in the
       document: it measures 0x0, and the badge does not move, it VANISHES.

       The two functions below are what lets refreshPositions notice and repair
       that, without the panel paying for it. */

    /** True as soon as one remembered element has left the document. This is the
        safety net, and it is deliberately independent of the MutationObserver:
        an observer can be missing, disconnected, or blind to a change made
        before it was hooked up -- a detached node cannot hide. */
    const anchorsStale = () => {
        for (let i = 0; i < anchored.length; i += 1) {
            if (!document.contains(anchored[i].element)) return true;
        }
        return false;
    };

    /**
     * What the PANEL would show of the current anchoring, as a string.
     *
     * The panel is rebuilt from scratch by drawPanel(), which costs the reader
     * their scroll position, their focus, and any reply half typed. So it is
     * only ever redrawn when this string changes -- that is, when a note has
     * actually moved between "anchored" and "orphaned", or when the groups no
     * longer hold the same notes. An element swapped for an equivalent one
     * changes NOTHING here, and rightly: only the markers have to be redrawn.
     *
     * Note identifiers are used, never the elements: two different nodes
     * carrying the same notes are the same thing as far as the panel goes.
     */
    const anchorSignature = () => {
        const parts = [];
        for (let i = 0; i < anchored.length; i += 1) {
            const ids = [];
            for (let j = 0; j < anchored[i].notes.length; j += 1) {
                ids.push(anchored[i].notes[j].id);
            }
            parts.push(ids.join(','));
        }
        const lost = [];
        for (let i = 0; i < orphans.length; i += 1) lost.push(orphans[i].id);
        return parts.join('|') + '/' + lost.join(',');
    };

    /* ==== 55-bridge.js ==== */

    /* -- 9 bis. The bridge between the hands and the head --------------------

       The tool is one program in two halves (see ROLE, 00-preamble): the HANDS,
       which touch the page -- the pointing, the numbers, the highlight, the
       scrolling, and the anchoring that needs the DOM -- and the HEAD, which holds
       the panel, the keys, the server and the notes. In the ordinary tool ('full')
       both halves are THIS scope and call each other directly; the bridge below is
       never used.

       In frame mode they are in two documents: the head in the host page, the hands
       inside a sealed iframe (sandbox allow-scripts, WITHOUT allow-same-origin).
       They share no scope, no storage and no DOM, so they speak only by
       postMessage, and this file is the whole of what crosses between them.

       TWO RULES, both because the sealed iframe has a `null` origin -- there is no
       origin to name, so the origin is never used as a key:
         - a message is ours only if it carries our NAMESPACE;
         - it is from the other half only if its SOURCE WINDOW is the one we are
           paired with -- the iframe's contentWindow for the head, window.parent for
           the hands.
       Nothing structural is trusted from a message beyond a string `type` and a
       plain-data `data`; neither side ever runs what the other sends. */

    const BRIDGE_NS = 'annotepage/bridge/1';

    const bridgeHandlers = {};
    const onBridge = (type, fn) => { bridgeHandlers[type] = fn; };

    let bridgePeer = null;    // the window on the other side, once known
    let bridgeStarted = false;
    let bridgeListener = null; // the one window listener, kept so it can be removed

    /* The head knows its peer from the start -- the iframe's contentWindow. The
       hands learn theirs from the first message they receive, which is the
       parent. Either way it is a WINDOW, compared by identity, not by origin. */
    const bridgeConnect = (peer) => { bridgePeer = peer || null; };

    const bridgeSend = (type, data) => {
        if (!bridgePeer) return;
        try {
            bridgePeer.postMessage(
                { ns: BRIDGE_NS, type: type, data: data === undefined ? null : data },
                '*');
        } catch (e) {
            /* The other window is gone -- the iframe was removed, or the parent
               navigated away. There is nothing to say to it and nothing to do. */
        }
    };

    /* `expectedPeer` is the only window a side will listen to: the iframe for the
       head, left null for the hands (which accept their parent as it first
       speaks, then pin to it). */
    const bridgeStart = (expectedPeer) => {
        if (bridgeStarted) return;
        bridgeStarted = true;
        bridgeListener = (event) => {
            const msg = event.data;
            if (!msg || typeof msg !== 'object' || msg.ns !== BRIDGE_NS) return;
            if (expectedPeer && event.source !== expectedPeer) return;
            if (!bridgePeer) bridgePeer = event.source;
            else if (event.source !== bridgePeer) return;
            const fn = bridgeHandlers[msg.type];
            if (fn) fn(msg.data, event);
        };
        window.addEventListener('message', bridgeListener);
    };

    /* TAKE THE BRIDGE DOWN: the one window listener goes, and the pairing is
       forgotten, so a later bridgeStart() can pin to a DIFFERENT iframe -- another
       document's frame -- or to none. destroy() and configure({ frame }) use it;
       in 'full' mode, where the bridge never started, it does nothing. */
    const bridgeStop = () => {
        if (bridgeListener) window.removeEventListener('message', bridgeListener);
        bridgeListener = null;
        bridgeStarted = false;
        bridgePeer = null;
    };

    /* ==== 57-shell.js ==== */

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

    /* ==== 58-hands.js ==== */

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

    /* ==== 60-ui.js ==== */

    /* -- 14 ter. Entering and leaving the mode -------------------------------
       The mode is the HEAD's to open and close: the button and the panel are here,
       and so is the server (reload). The page work -- the listeners, the markers,
       the pointer -- is the HANDS' (handsEnter/handsLeave, 58-hands).

       In 'full' this calls both halves, in the original order, so nothing it does
       can move a pixel or change a sequence. In 'head' it does the head's half and
       tells the hands over the bridge; the hands, booted apart in the iframe, run
       handsEnter from their `pick:on` handler. A 'hands'-only build never has a
       button, so it never calls this -- its mode is driven entirely by pick:on/off. */
    const pickPayload = () => ({ declared: ZONE_DECLARED, selector: ZONE_SELECTOR });

    const enterMode = () => {
        if (ROLE !== 'hands') {
            mode = true;
            ui.button.setAttribute('aria-pressed', 'true');
            ui.buttonText.textContent = T('button.close');
            ui.panel.classList.add('ap-open');
        }
        if (ROLE === 'head') bridgeSend('pick:on', pickPayload());
        else handsEnter();
        if (ROLE !== 'hands') reload();
    };

    const leaveMode = () => {
        if (ROLE !== 'hands') {
            mode = false;
            closePop();
            ui.button.setAttribute('aria-pressed', 'false');
            ui.buttonText.textContent = T('button.open');
            ui.panel.classList.remove('ap-open');
            closeForm();
        }
        if (ROLE === 'head') bridgeSend('pick:off');
        else handsLeave();
    };

    const toggleMode = () => (mode ? leaveMode() : enterMode());

    /* -- 14 quater. The head's side of the bridge (frame mode) ----------------
       Wired only in 'head' (startHeadBridge, from the boot). In 'full' and 'hands'
       none of this runs, and in 'hands' these names are never reached. */

    /* The marker dataset the hands draw: the anchor of each note, and the state the
       head computed for it -- the hands do not know the site version noteState
       needs, so they never recompute it (FRAME-DESIGN, data model). */
    const markerItem = (note) => ({
        id: note.id,
        selector: note.selector,
        fingerprint: note.fingerprint,
        excerpt: note.excerpt,
        state: noteState(note),
        fresh: !!note._new
    });

    const sendMarkers = () => {
        const items = [];
        for (let i = 0; i < notes.length; i += 1) items.push(markerItem(notes[i]));
        bridgeSend('markers', { items: items });
    };

    /* SHOW A NOTE'S ELEMENT ON THE PAGE. In 'full' the page is right here and
       showElement scrolls to it; in 'head' the page is in the iframe, so the hands
       are asked to scroll and flash it. The head cannot see the result across the
       boundary, so it answers 'scrolled' optimistically -- the orphan case, which
       is the one that must not promise a scroll, is already decided by the caller
       (showNote passes 'gone' for an orphan before ever asking). */
    const locate = (note) => {
        if (ROLE === 'head') {
            bridgeSend('show', { id: note.id });
            return 'scrolled';
        }
        return showElement(note);
    };

    /* A pick came back from the hands. The head owns the decision the hands could
       not make (hard problem 1): a click dismisses an open window; a half-written
       form is kept; otherwise a new form opens on the sent anchor. */
    const headPicked = (data) => {
        if (pop) { closePop(); return; }
        if (ui.form.classList.contains('ap-open')) {
            const written = ui.form.querySelector('.ap-area');
            if (written && written.value.trim() !== '') return;
        }
        openForm(data || {});
    };

    /* A marker was tapped in the iframe: the window for those notes opens here. */
    const headTapped = (data) => {
        const ids = (data && data.ids) || [];
        const group = [];
        for (let i = 0; i < notes.length; i += 1) {
            if (ids.indexOf(notes[i].id) !== -1) group.push(notes[i]);
        }
        if (group.length) showNotes(group, false, group[0].excerpt || T('list.untitled'), null);
    };

    /* The hands re-anchored and say which notes they could not place: the panel's
       orphan section is the head's to show, from the ids they sent. */
    const headAnchored = (data) => {
        const ids = (data && data.orphanIds) || [];
        const next = [];
        for (let i = 0; i < notes.length; i += 1) {
            if (ids.indexOf(notes[i].id) !== -1) next.push(notes[i]);
        }
        orphans = next;
        drawPanel();
    };

    /* Escape pressed over the sealed page: the head runs its own cascade. */
    const headEscape = () => {
        if (pop) { closePop(); return; }
        if (ui.form.classList.contains('ap-open')) { closeForm(); return; }
        leaveMode();
    };

    /* Wires the head to the iframe's window. Called once from the boot. */
    const startHeadBridge = (frameWindow) => {
        /* No window to pair with. An <iframe> not yet in the document has a null
           contentWindow; starting the bridge against nothing would let it pair with
           the FIRST window that speaks -- the very de-pinning the source check
           exists to prevent. Say so and do not start: the head has no hands until
           there is a real frame window. (A non-<iframe> never reaches here: it is
           refused where the option is read, in 00-preamble.) */
        if (!frameWindow) {
            complain('the frame has no contentWindow (is the <iframe> in the '
                + 'document?); the panel will not connect to it.');
            return;
        }
        bridgeConnect(frameWindow);
        onBridge('ready', () => {
            /* The hands (re)appeared -- a reload of the iframe rebuilds them from
               nothing, and the host may reload the SAME iframe (its src changes)
               with nobody calling configure. The badges only ever show in
               annotation mode (drawMarkers, 58-hands), so that is exactly when a
               reconnect has numbers to put back: turn pointing on and hand over the
               current markers. Outside mode there is nothing on the page to
               restore, and nothing is sent. */
            if (mode) {
                bridgeSend('pick:on', pickPayload());
                sendMarkers();
            }
        });
        onBridge('picked', (d) => headPicked(d));
        onBridge('tapped', (d) => headTapped(d));
        onBridge('anchored', (d) => headAnchored(d));
        onBridge('escape', () => headEscape());
        bridgeStart(frameWindow);
    };

    /* -- What the whole project holds ----------------------------------------
       IN THE FOOTER, WHICH IS WHERE THE PANEL ALREADY KEEPS ITS STANDING FACTS:
       who you are, and what to do about the key. Three counts for the site are the
       same kind of thing -- context, not content -- and under the header they sat
       between the panel's title and its instructions, which is the path a reader
       takes to the notes themselves.

       THREE NUMBERS, AND ONLY IF THE SERVER SENT THEM. `totals` is null against a
       server that does not know the field, and the row is then not drawn at all:
       showing three zeros would make an old server look like an empty project, and
       a tool that confuses those two teaches a reviewer to distrust what it says.

       Drawn by drawPanel, with the rest of the footer: the footer is emptied at
       every draw, so anything appended from elsewhere would land after the buttons
       or not at all. */

    const statsRow = () => {
        if (totals === null) return null;
        const rows = create('div', 'ap-stats');

        /* ONE, AND THEN THE PLURAL. "1 pages" beside a figure the tool is asking
           to be believed reads as carelessness. The singular label is looked up
           first and English is the fallback for a translation that has not written
           one, which is the rule everywhere else here. */
        const figure = (n, word) => {
            const box = create('span', 'ap-stat');
            box.appendChild(create('span', 'ap-stat-n', readableNumber(n)));
            box.appendChild(create('span', 'ap-stat-w', T(n === 1 ? word + '_one' : word)));
            return box;
        };

        /* UP TO THREE ROWS OF ONE SHAPE: this site, the server holding it, every
           server there is. A label and at most three figures each, the same size
           in all three -- the last row is one more scope, not an advertisement.
           The first is always there; each of the others only where this server
           has it to give. */
        const block = (label, aside) => {
            const box = create('div', 'ap-stats-block');
            const head = create('span', 'ap-stat-label', T(label));
            if (aside) head.appendChild(create('span', 'ap-stat-aside', T(aside)));
            box.appendChild(head);
            const row = create('div', 'ap-panel-stats');
            box.appendChild(row);
            rows.appendChild(box);
            return { box: box, row: row };
        };

        /* NOTES WRITTEN, AND WHAT AGE TOOK IS AMONG THEM. A server that removes
           old threads used to show what was left and, on a line of its own, what
           had gone: two figures to add up for one answer, and a count of notes
           that went DOWN on a site people were still using. What was written was
           written. "Written" is in the label so that "still open" beside it reads
           as a part of it and not as a second count of the same thing. */
        const gone = expired !== null ? expired : { notes: 0, pages: 0 };

        const here = block('panel.stats_here_label');
        here.row.appendChild(figure(totals.notes + gone.notes, 'panel.stats_written'));
        here.row.appendChild(figure(totals.open, 'panel.stats_open'));
        here.row.appendChild(figure(totals.pages + gone.pages, 'panel.stats_pages'));

        /* THE WHOLE SERVER, on the servers whose operator chose to publish it.
           Absent everywhere else -- see `publish_server_totals`, which is off until
           somebody writes it. Sites and notes: pages are a figure of the site,
           where the reader can see them. */
        if (serverWide !== null) {
            const all = block('panel.stats_server_label');
            all.row.appendChild(figure(serverWide.projects, 'panel.stats_sites'));
            all.row.appendChild(figure(serverWide.notes + serverWide.expiredNotes, 'panel.stats_written'));
        }

        /* AND EVERY SERVER TOGETHER, where this one takes part in the statistics.
           SERVERS AND SITES BEFORE NOTES: a count of notes alone could be one
           person's, and what a reader wants to know is whether anybody else uses
           this. The figures are a day old, and the label says so. */
        if (world !== null) {
            const everywhere = block('panel.stats_world_label', 'panel.stats_daily');
            everywhere.box.classList.add('ap-stats-world');
            if (world.servers !== null) {
                everywhere.row.appendChild(figure(world.servers, 'panel.stats_servers'));
            }
            if (world.sites !== null) {
                everywhere.row.appendChild(figure(world.sites, 'panel.stats_sites'));
            }
            everywhere.row.appendChild(figure(world.notes, 'panel.stats_written'));
        }

        return rows;
    };

    /* -- The side the panel sits on ------------------------------------------
       The class carries ONE name, deliberately: ".ap-left" weighs exactly as
       much as ".ap-panel", so the narrow block further down the stylesheet --
       where the panel is a bottom band and the side means nothing -- wins over
       it by being written later. */

    const applySide = () => {
        if (!ui) return;
        if (side === 'left') ui.panel.classList.add('ap-left');
        else ui.panel.classList.remove('ap-left');
        /* AND THE FLOATING BUTTON GOES WITH IT. It is not inside the panel, so
           the side is carried by the layer, which is the ancestor they share.
           Moving only the panel would put the control that opens it on the
           opposite edge from the thing it opens. */
        if (side === 'left') ui.layer.classList.add('ap-left-side');
        else ui.layer.classList.remove('ap-left-side');
        /* Docked, there is no toggle to label: the panel fills the container and
           has no side to move to (57-shell builds none). The side classes above
           are harmless there -- .ap-docked .ap-panel overrides them -- so the
           floating path is left exactly as it was. */
        if (ui.sideToggle) {
            ui.sideToggle.textContent = side === 'left'
                ? T('panel.move_right') : T('panel.move_left');
        }
    };

    const moveSide = () => {
        writeSide(side === 'left' ? 'right' : 'left');
        applySide();
        /* The form is placed against the band the panel occupies, so the band
           having moved, it has to be measured again -- otherwise the form stays
           clamped away from an edge that is now free, and towards the one that
           is not. */
        if (target && document.contains(target)) positionForm(target);
    };

    /* -- 14. Markers --------------------------------------------------------- */

    /* WHAT STATE A NOTE IS IN, IN ONE PLACE. The same three lines were written
       in the row, in the card and, the day the markers gained a colour, they would
       have been written a third time. The middle state is the one that must not be
       folded into the others: resolved but not deployed is a defect still on the
       reader's screen, and anything drawing it as done lies at a glance. */
    const noteState = (note) => {
        if (!note.resolved_at) return 'open';
        return alreadyDeployed(note.resolved_version) ? 'done' : 'pending';
    };

    /* AND WHAT STATE A GROUP OF THEM IS IN: the most urgent one present. A badge
       that averaged its notes would go quiet on an element still carrying an
       open one. */
    const groupState = (notes) => {
        let seen = 'done';
        for (let i = 0; i < notes.length; i += 1) {
            const one = noteState(notes[i]);
            if (one === 'open') return 'open';
            if (one === 'pending') seen = 'pending';
        }
        return seen;
    };

    /* -- 15. The panel ------------------------------------------------------- */

    const failureBlock = (failure, onClose) => {
        const block = create('div', 'ap-error');
        block.setAttribute('role', 'alert');
        block.appendChild(create('div', 'ap-error-title', failure.title));
        // The server's message is shown AS IT WAS WRITTEN: that is how "the
        // database is unreachable" reaches a reviewer's screen.
        block.appendChild(create('p', 'ap-error-detail', failure.detail));
        if (onClose) {
            const hide = create('button', 'ap-link', T('error.hide'));
            hide.type = 'button';
            hide.addEventListener('click', onClose);
            block.appendChild(hide);
        }
        return block;
    };

    /* -- A NOTE, AS ONE LINE IN A LIST -------------------------------------
     *
     * WHAT THE COLUMN IS FOR. Full cards down a 350px band meant three of them
     * filled it and the fourth was below the fold, so the panel answered "what
     * does this one say" for the first three and "what is here at all" for none.
     * The list answers the second question, which is the one somebody has when
     * they open the panel; the window answers the first, one note at a time.
     *
     * IT SAYS WHAT THE NOTE IS ABOUT, not who wrote it or when. That is how
     * somebody finds the one they mean: they remember the button, the heading, the
     * sentence it was about -- never the timestamp.
     *
     * AND ITS STATE, AS A MARK RATHER THAN A SENTENCE. Three states, and the
     * middle one has to be visible from the list: resolved but not deployed is a
     * defect still on screen, and a list that showed it as done would be lying at
     * a glance.
     */

    const noteRow = (note, orphan) => {
        const live = note.resolved_at ? alreadyDeployed(note.resolved_version) : false;
        const state = note.resolved_at ? (live ? 'done' : 'pending') : 'open';
        const row = create('button', 'ap-row ap-row-' + state
            + (note._new ? ' ap-row-new' : ''));
        row.type = 'button';
        row.setAttribute('data-ap-note', String(note.id));

        const dot = create('span', 'ap-row-dot');
        dot.setAttribute('aria-hidden', 'true');
        row.appendChild(dot);

        /* WHAT THE ROW SAYS IT IS, AND IN WHICH ORDER. The title first: it is the
           one line that says what is WRONG, written by whoever answered the note.
           The excerpt second: it is the text of the element, so it says where the
           note sits -- useful, and useless for telling two notes apart on the
           same block. Measured on this site's own install page before the title
           existed: eleven of twelve rows were headed by the excerpt of an element
           the page no longer has.

           No third shape for "titled": a row is a row. The title simply takes the
           place the excerpt had, and a note nobody has titled reads exactly as it
           did before. */
        const about = note.title || note.excerpt
            || (orphan ? T('note.element_lost') : T('list.untitled'));
        const text = create('span', 'ap-row-about', about);
        row.appendChild(text);
        row.appendChild(create('span', 'ap-row-who', note.author));

        /* The state is a colour, and a colour is not a fact for everybody: it is
           spelled out in the accessible name, with what the note is about. */
        row.setAttribute('aria-label', T('list.open') + ' -- ' + about + ' -- '
            + T(state === 'open' ? 'list.state_open'
                : (state === 'pending' ? 'list.state_pending' : 'list.state_done'))
            + (note._new ? ' -- ' + T('mark.new') : ''));
        row.title = T('list.open');

        row.addEventListener('click', () => showNote(note, orphan));
        return row;
    };

    /* THE WINDOW REMEMBERS WHICH NOTES IT HOLDS. Replying or resolving redraws
       the panel from the server's answer, and a window left showing the cards as
       they were would be the one place on screen still telling the old story.

       A LIST AND NOT ONE ID, since a badge opens the window on everything written
       about one element. Opened from the list it holds exactly one; opened from a
       badge that says 3, it holds three. */
    let popNotes = null;

    /* -- "New since you last looked" ------------------------------------------
       What counts as a change the reader has not seen: a reply added, the note
       resolved or reopened, the fix shipped, or a title written for it. A
       signature, not a copy -- the body text never leaves the server. */
    const noteSignature = (note) => {
        const replies = note.replies || [];
        let last = '';
        if (replies.length) last = String(replies[replies.length - 1].created_at || '');
        return replies.length + '|' + (note.resolved_at || '') + '|'
            + (note.resolved_version || '') + '|' + (note.title || '') + '|' + last;
    };

    /* Flag each note "new" or not, against what the reader last saw. A note open
       right now, or met for the very first time, is never new: it is simply
       recorded as seen -- so a fresh page does not light up wholesale, and the
       reader's own reply does not mark their own note. Everything else is new when
       its signature has moved. Runs at every read (reload), before redraw. */
    const markNewness = (list) => {
        const seen = readSeen(PROJECT);
        const open = popNotes ? popNotes.ids : [];
        let changed = false;
        for (let i = 0; i < list.length; i += 1) {
            const note = list[i];
            const sig = noteSignature(note);
            const isOpen = open.indexOf(note.id) !== -1;
            const known = Object.prototype.hasOwnProperty.call(seen, note.id);
            if (isOpen || !known) {
                note._new = false;
                if (seen[note.id] !== sig) { seen[note.id] = sig; changed = true; }
            } else {
                note._new = seen[note.id] !== sig;
            }
        }
        if (changed) writeSeen(PROJECT, seen);
    };

    /* The reader just opened these: absorb their current state so the mark clears
       and stays clear until something new lands. */
    const markSeenNow = (list) => {
        if (!list || !list.length) return false;
        const seen = readSeen(PROJECT);
        let changed = false;
        let cleared = false;
        for (let i = 0; i < list.length; i += 1) {
            if (list[i]._new) cleared = true;
            const sig = noteSignature(list[i]);
            list[i]._new = false;
            if (seen[list[i].id] !== sig) { seen[list[i].id] = sig; changed = true; }
        }
        if (changed) writeSeen(PROJECT, seen);
        return cleared;
    };

    const showNotes = (notes, orphan, title, why) => {
        const ids = [];
        for (let i = 0; i < notes.length; i += 1) ids.push(notes[i].id);
        popNotes = { ids: ids, orphan: orphan, why: why || null };
        /* Opening is seeing: the "new" mark on these clears at once, in the list and
           on the page. redraw() below repaints both from the now-cleared flags. */
        const wasFresh = markSeenNow(notes);
        openPop(title, (into) => {
            /* WHY THE PAGE DID NOT MOVE, at the top of what the reader is now
               looking at. It is one line and it only exists when there is
               something to explain: a window that carried a strip every time
               would teach the reader to skip the place the explanation lives. */
            if (why) into.appendChild(create('p', 'ap-why', why));
            for (let i = 0; i < notes.length; i += 1) {
                into.appendChild(noteCard(notes[i], orphan));
            }
        });
        // Repaint the list row and the page badge only if a mark actually cleared.
        if (wasFresh) redraw();
    };

    /* `showNote` and not `openNote`: 40-api.js already has an openNote, and it
       DECRYPTS a note. Two functions with one name in one bundle is a bug waiting
       for whoever reads the second one first.

       AND IT TAKES THE READER TO THE ELEMENT. Opening a note from the list left
       them reading about a button they could not see: the list is sorted by the
       page's own order, not by what is on screen, so the thing being discussed is
       usually somewhere else entirely. The window says what was written; the page
       has to show what it was written about. `showElement` scrolls the viewpoint
       and outlines the element for a moment -- it touches no node and no style of
       the site.

       Not done from a badge: a badge is only drawn for an element inside the
       viewport, so the reader is already looking at it, and scrolling the page
       under a hand that just clicked would be the tool moving for no reason. */
    const showNote = (note, orphan) => {
        /* THE PAGE IS ASKED TO MOVE FIRST, so that what the window says about it is
           what actually happened rather than a guess made before trying. */
        const went = orphan ? 'gone' : locate(note);
        showNotes([note], orphan, note.title || note.excerpt || T('list.untitled'),
            went === 'scrolled' ? null
                : T(went === 'hidden' ? 'list.not_shown' : 'list.not_here'));
    };

    /* THE BADGE'S OWN WINDOW. Its title is what the ELEMENT says, not what the
       first note says: the window holds all of them, and naming it after one
       would be wrong as soon as there are two. */
    const showGroup = (group) => {
        /* No line about scrolling here: a badge is only drawn for an element
           inside the viewport, so the reader is already looking at it. */
        showNotes(group.notes, false,
            excerptOf(group.element) || T('list.untitled'), null);
    };

    const noteCard = (note, orphan) => {
        /* Resolution state, said on the card itself. Two distinct cases:
           resolved and online, or resolved but not deployed yet -- the second has
           to show, otherwise one believes the defect gone while it is still on
           screen. */
        const live = note.resolved_at ? alreadyDeployed(note.resolved_version) : false;
        const card = create('article', 'ap-note'
            + (orphan ? ' ap-orphan' : '')
            + (note.resolved_at ? (live ? ' ap-resolved' : ' ap-resolved-pending') : ''));
        card.setAttribute('data-ap-note', String(note.id));
        if (note.resolved_at) {
            const mark = create('div', 'ap-state-mark',
                live
                    ? T('note.resolved', {
                        date: readableDate(note.resolved_at),
                        by: note.resolved_by || '?',
                      })
                    : T('note.resolved_pending'));
            mark.title = note.resolved_version
                ? T('note.resolved_version', { version: note.resolved_version })
                : '';
            card.appendChild(mark);
        }

        const header = create('div', 'ap-note-header');
        header.appendChild(create('span', 'ap-note-author', note.author));
        header.appendChild(create('span', 'ap-note-date', readableDate(note.created_at)));
        card.appendChild(header);

        // What the reviewer sees of the element: its TEXT, never its path.
        const targetText = orphan
            ? (note.excerpt
                ? T('note.about', { excerpt: note.excerpt }) + ' -- ' + T('note.element_lost')
                : T('note.element_lost'))
            : (note.excerpt ? T('note.about', { excerpt: note.excerpt }) : T('note.no_element'));
        card.appendChild(create('p', 'ap-note-target', targetText));

        card.appendChild(create('p', 'ap-note-text', note.text));

        const actions = create('div', 'ap-note-actions');
        const reply = create('button', 'ap-secondary', T('note.reply'));
        reply.type = 'button';
        actions.appendChild(reply);
        if (!orphan) {
            const show = create('button', 'ap-link', T('note.show'));
            show.type = 'button';
            show.addEventListener('click', () => locate(note));
            actions.appendChild(show);
        }
        /* Mark resolved, and take that mark back. Without this button, half the
           tool -- the server action, its columns, the history and its labels --
           stayed written and out of reach: nobody could set the state the panel
           already knew how to show. */
        const state = create('button', 'ap-link',
            T(note.resolved_at ? 'note.reopen' : 'note.mark_resolved'));
        state.type = 'button';
        state.addEventListener('click', () => {
            const alreadyOpen = card.querySelector('.ap-resolve');
            if (alreadyOpen) {
                alreadyOpen.remove();
                return;
            }
            card.appendChild(resolutionForm(note, !note.resolved_at));
        });
        actions.appendChild(state);
        card.appendChild(actions);

        const replies = create('div', 'ap-replies');
        const list = note.replies || [];
        for (let i = 0; i < list.length; i += 1) {
            const r = list[i];
            const block = create('div', 'ap-reply');
            const e = create('div', 'ap-note-header');
            e.appendChild(create('span', 'ap-note-author', r.author));
            e.appendChild(create('span', 'ap-note-date', readableDate(r.created_at)));
            block.appendChild(e);
            block.appendChild(create('p', 'ap-note-text', r.text));
            replies.appendChild(block);
        }
        if (list.length) card.appendChild(replies);

        reply.addEventListener('click', () => {
            if (card.querySelector('.ap-reply-form')) return;
            card.appendChild(replyForm(note));
        });

        return card;
    };

    /**
     * Mark a note resolved, or reopen a resolved note.
     *
     * The name is asked for ONLY to mark a fix: it is what signs the gesture. To
     * reopen, the server does not require it and would erase it anyway -- asking
     * for the fixer's name in order to cancel the fix would make no sense.
     *
     * The site version is sent with the mark: it is what then allows "resolved
     * and online" to be told apart from "resolved, not deployed yet". Without
     * it, a note would be filed into the history while the defect is still on
     * screen.
     */
    const resolutionForm = (note, mark) => {
        const block = create('div', 'ap-resolve');
        block.appendChild(create('p', 'ap-help',
            T(mark ? 'resolution.help' : 'reopening.help')));

        const nameParts = mark ? nameField() : null;
        if (nameParts) block.appendChild(nameParts.block);

        const actions = create('div', 'ap-actions');
        const confirm = create('button', 'ap-primary',
            T(mark ? 'resolution.confirm' : 'reopening.confirm'));
        confirm.type = 'button';
        const cancel = create('button', 'ap-secondary', T('note.cancel'));
        cancel.type = 'button';
        cancel.addEventListener('click', () => block.remove());
        actions.appendChild(confirm);
        actions.appendChild(cancel);
        block.appendChild(actions);

        const say = (failure) => {
            const previous = block.querySelector('.ap-error');
            if (previous) previous.remove();
            if (failure) block.insertBefore(failureBlock(failure), block.firstChild);
        };

        confirm.addEventListener('click', () => {
            const name = nameParts ? normalize(nameParts.field.value) : author;
            if (mark && !name) {
                return say({ title: T('error.title_resolution'),
                             detail: T('form.name_missing') });
            }
            say(null);
            confirm.disabled = true;
            cancel.disabled = true;

            // The body is built BEFORE the send and, in encrypted mode, it has
            // to be encrypted to be obtained: that is asynchronous, like the
            // rest.
            resolutionBody(note, mark, name)
                .then((body) => call('resolve', body))
                .then((r) => {
                    confirm.disabled = false;
                    cancel.disabled = false;
                    if (!r.ok) {
                        say(failureFrom(r, 'error.title_resolution'));
                        return;
                    }
                    if (name) writeAuthor(name);
                    block.remove();
                    // As everywhere: we read the server back instead of assuming.
                    const done = reload();
                    // The host hears of it once the counts are the panel's again:
                    // "resolved" when a fix was marked, "reopened" when one was
                    // taken back. Nothing fires without a hook (notifyChange).
                    if (ON_CHANGE) done.then(() => notifyChange(mark ? 'resolved' : 'reopened', note));
                }, () => {
                    confirm.disabled = false;
                    cancel.disabled = false;
                    say({ title: T('error.title_resolution'), detail: T('error.encryption') });
                });
        });

        return block;
    };

    const replyForm = (note) => {
        const block = create('div', 'ap-reply-form');
        const area = create('textarea', 'ap-area');
        area.setAttribute('placeholder', T('note.reply_placeholder'));
        area.setAttribute('maxlength', String(MAX_TEXT));
        block.appendChild(area);

        const nameParts = nameField();
        if (nameParts) block.appendChild(nameParts.block);

        const actions = create('div', 'ap-actions');
        const send = create('button', 'ap-primary', T('note.reply_send'));
        send.type = 'button';
        const cancel = create('button', 'ap-secondary', T('note.cancel'));
        cancel.type = 'button';
        cancel.addEventListener('click', () => block.remove());
        actions.appendChild(send);
        actions.appendChild(cancel);
        block.appendChild(actions);

        const say = (failure) => {
            const previous = block.querySelector('.ap-error');
            if (previous) previous.remove();
            if (failure) block.insertBefore(failureBlock(failure), block.firstChild);
        };

        send.addEventListener('click', () => {
            const text = area.value.trim();
            const name = nameParts ? normalize(nameParts.field.value) : author;
            if (!name) return say({ title: T('error.title'), detail: T('form.name_missing') });
            if (!text) return say({ title: T('error.title'), detail: T('form.text_missing') });
            if (text.length > MAX_TEXT) {
                return say({
                    title: T('error.title'),
                    detail: T('form.too_long', { n: text.length, max: MAX_TEXT })
                });
            }
            say(null);
            send.disabled = true;
            cancel.disabled = true;
            send.textContent = T('form.sending');

            noteBody({
                author: name,
                text: text,
                version: SITE_VERSION,
                environment: ENVIRONMENT,
                viewport: currentViewport()
            }, note.id).then((body) => call('add', body)).then((r) => {
                send.disabled = false;
                cancel.disabled = false;
                send.textContent = T('note.reply_send');
                if (!r.ok) {
                    // The text stays in the area: nothing is lost.
                    say(failureFrom(r, 'error.title'));
                    return;
                }
                writeAuthor(name);
                block.remove();
                // We ask the server again instead of adding the reply to the
                // screen: what is shown is what the server says, never what the
                // browser assumes.
                reload();
            }, () => {
                send.disabled = false;
                cancel.disabled = false;
                send.textContent = T('note.reply_send');
                // Encryption failed: the reply did NOT go out, and the text
                // stays in the area.
                say({ title: T('error.title'), detail: T('error.encryption') });
            });
        });

        // Convenience: the reply can be written straight away.
        window.setTimeout(() => area.focus(), 0);
        return block;
    };

    /** The "your name" field, only for as long as we do not know it. */
    const nameField = () => {
        if (author) return null;
        const block = create('div');
        const label = create('label', 'ap-label', T('form.name'));
        const field = create('input', 'ap-field');
        field.type = 'text';
        field.setAttribute('maxlength', String(MAX_AUTHOR));
        field.setAttribute('placeholder', T('form.name_placeholder'));
        field.setAttribute('autocomplete', 'off');
        const id = 'ap-name-' + Math.random().toString(36).slice(2, 8);
        field.id = id;
        label.setAttribute('for', id);
        block.appendChild(label);
        block.appendChild(field);
        block.appendChild(create('p', 'ap-help', T('form.name_help')));
        return { block: block, field: field };
    };

    /**
     * The question asked before the key is dropped.
     *
     * It is asked, and not merely announced afterwards, because from this button
     * there is no way back: the tool cannot re-derive a key it has just removed,
     * and neither can the server. It sits at the FOOT of the list, right above
     * the link that opened it, so the answer appears where the question was
     * clicked rather than at the top of a panel that may be scrolled elsewhere.
     *
     * What the sentence must not do is claim the notes are lost. They are not:
     * they stay on the server, and the key brings them back. Overstating it
     * would scare somebody out of a perfectly reasonable clean-up -- and the
     * first time a reviewer forgot the key and found their notes again, they
     * would stop believing the warnings that are true.
     */
    /**
     * THE FILE THE ASSISTANT NEEDS, BUILT FROM WHAT THE TOOL ALREADY HOLDS.
     *
     * Both values are here: the address this panel talks to, and the key it reads
     * with. Writing that file by hand meant copying them out of a page and a tag
     * into a text editor -- and the site had to draw the file in a figure to
     * explain how. The tool hands it over instead: the text to copy, and the file
     * to save.
     *
     * THE PROJECT IS KEYED BY THE SITE, which is what lets the assistant be told
     * "the notes on staging.example.com" and find the right key on its own. The
     * origin is there because a relay demands it on every write.
     *
     * AND THE NAME THE ASSISTANT SIGNS WITH. Without it the MCP refuses to write,
     * which would leave a reviewer with a file that reads their notes and cannot
     * answer one.
     *
     * IT SAYS WHAT IT CARRIES. This file is the key: whoever holds it reads these
     * notes and writes them. That is one line, under the block, and not a dialog
     * to dismiss -- the reviewer asked for the file, they are not being warned off
     * it.
     */
    const assistantConfig = () => JSON.stringify({
        projects: {
            [location.host]: {
                api: API,
                key: keyText,
                origin: location.origin,
                /* Without a name the MCP refuses to write -- it says so itself, and
                   a file that cannot answer a note is half a file. It is the
                   ASSISTANT's name and not the reviewer's: both voices carrying one
                   name is a thread nobody can read. */
                author: T('config.author')
            }
        }
    }, null, 2);

    const configBlock = () => {
        /* NO TITLE OF ITS OWN. This block only ever appears inside a window, and
           the window's bar carries the same words: written twice, the second one
           reads as a section inside a section. */
        const block = create('div', 'ap-config');

        /* THE PATH IS AN ELEMENT, NOT MARKUP IN A LABEL. Writing `<code>` into the
           string and letting a node parse it would make one label on this panel a
           fragment of HTML -- and labels are replaceable by the host site, so that
           is a shipped file parsing markup, which this repository refuses
           everywhere else. Two labels and two nodes.

           (Said without naming the property: check-no-html-injection.mjs strips
           line comments and one-line block comments, but not the continuation
           lines of a block written in this file's own style, with no gutter. It
           flagged an earlier version of this comment, and it was right to -- a
           check that reads code cannot be asked to guess which occurrences are
           prose.) */
        block.appendChild(create('p', 'ap-help', T('config.where')));
        const path = create('p', 'ap-help');
        path.appendChild(create('code', null, T('config.path')));
        block.appendChild(path);

        const text = assistantConfig();
        copyBlock(block, T('config.file'), text);

        const actions = create('div', 'ap-actions');
        /* A Blob and an <a download>: no request leaves, and the file is built
           from the two values already on this page. revokeObjectURL after the
           click, because a URL kept alive keeps the blob alive with it. */
        const save = create('button', 'ap-primary', T('config.download'));
        save.type = 'button';
        save.addEventListener('click', () => {
            const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
            const link = document.createElement('a');
            link.href = url;
            link.download = 'annotepage.json';
            link.click();
            window.setTimeout(() => URL.revokeObjectURL(url), 0);
        });
        const close = create('button', 'ap-secondary', T('note.cancel'));
        close.type = 'button';
        /* It closes the window it is in, not itself: removing the block would
           leave an empty window with a title bar and nothing under it. */
        close.addEventListener('click', () => closePop());
        actions.appendChild(save);
        actions.appendChild(close);
        block.appendChild(actions);

        block.appendChild(create('p', 'ap-help ap-warn', T('config.warn')));
        return block;
    };

    /* -- A WINDOW THAT IS NOT THE PANEL ---------------------------------------
     *
     * WHY THIS EXISTS. Everything the tool had to say was said inside the panel,
     * and the panel is a 350px band down one edge of somebody else's page. The
     * notes belong there -- they point at the page beside them. Nothing else does:
     * a configuration file, three counts, what to do about a key. Each of them
     * arrived as another block pushed into the same column, and the column stopped
     * being readable.
     *
     * SO THEY LEAVE. One window, opened by the footer's links, floating over the
     * page rather than inside the band. It has room, and what is in it is one
     * subject at a time.
     *
     * IT MOVES, BY ITS TITLE BAR. A window that covers the very thing being
     * discussed is worse than no window, and this one sits over somebody else's
     * page: wherever it opens, it is in the way of something. Dragging it is the
     * whole answer, and a title bar is where every window on earth is dragged
     * from.
     *
     * ONE AT A TIME. A second would need a stacking order, a focus order and a
     * rule about which Escape closes -- three questions for a tool that has one
     * thing to say at a time.
     */

    let pop = null;
    /* The window listens to the viewport for as long as it is on screen, and not
       one moment longer. Kept here so closePop can take it back off: a listener
       left behind would move a window that no longer exists at the next turn of a
       phone. */
    let popWatch = null;

    const closePop = () => {
        if (!pop) return;
        if (popWatch) {
            window.removeEventListener('resize', popWatch);
            popWatch = null;
        }
        pop.remove();
        pop = null;
        popNotes = null;
        /* THE AIM COMES BACK, AND ON THE ELEMENT IT LEFT. onHover did not run while
           the window was up, so nothing has moved `hovered`; without this line the
           outline stays off until the pointer crosses another element, which on a
           hand that has not moved is never. */
        if (mode && hovered && document.contains(hovered) && pickable(hovered)) showHighlight(hovered);
    };

    const openPop = (title, fill) => {
        closePop();
        const box = create('div', 'ap-pop');
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-modal', 'false');
        box.setAttribute('aria-label', title);

        const bar = create('div', 'ap-pop-bar');
        bar.appendChild(create('span', 'ap-pop-title', title));
        const shut = create('button', 'ap-link', T('panel.close'));
        shut.type = 'button';
        shut.addEventListener('click', () => closePop());
        bar.appendChild(shut);
        box.appendChild(bar);

        const body = create('div', 'ap-pop-body');
        box.appendChild(body);
        ui.layer.appendChild(box);
        /* WITHOUT THIS THE WINDOW IS A PICTURE. `pop` is what closePop, Escape and
           leaveMode all test; it was never assigned, so the window could be opened
           and never closed by anything but another open -- Escape fell through to
           leaving annotation mode, taking the page's highlighting away and leaving
           the window floating over it. */
        pop = box;

        /* FILLED FIRST, THEN PLACED. This is the whole of the bug the reader hit:
           the window was measured BEFORE its content went in, so `h` was the
           height of an empty box -- about forty pixels -- and a window opened a
           third of the way down the viewport then grew a card underneath itself
           and ran off the bottom of the screen. What is written at the end of a
           note could only be reached by dragging the window up first.

           So nothing is placed until there is something to measure. */
        fill(body);

        /* AND IT OPENS AT A SHAPE, NOT AT ITS FULL LENGTH. A long note filled
           the window to the ceiling -- a column the height of the screen, which is
           the shape the panel already has and the one this window exists not to
           be. It opens at the smaller of what its content needs and 62% of the
           viewport, never under 220px, and the body scrolls inside. Growing it is
           the reader's to do, from the corner. */
        const ROOM = 12;
        const fits = (v) => Math.max(220, Math.min(v, window.innerHeight - ROOM * 2));
        box.style.height =
            fits(Math.min(box.offsetHeight, Math.round(window.innerHeight * 0.62))) + 'px';

        /* WHERE IT OPENS: in the space the panel leaves, never over it. The panel
           is a 360px band down one edge; on a narrow screen it is a bottom band
           instead and the whole width is free. Centred in what is left, a third of
           the way down -- and then clamped, which is what actually guarantees no
           edge is crossed. */
        let x = 0, y = 0;
        const clamp = () => {
            const w = box.offsetWidth;
            const h = box.offsetHeight;
            x = Math.max(ROOM, Math.min(x, window.innerWidth - w - ROOM));
            y = Math.max(ROOM, Math.min(y, window.innerHeight - h - ROOM));
            box.style.left = x + 'px';
            box.style.top = y + 'px';
        };
        (function () {
            const band = narrowScreen() ? 0 : 372;
            const free = Math.max(0, window.innerWidth - band);
            const from = (side === 'left' && !narrowScreen()) ? band : 0;
            x = Math.round(from + (free - box.offsetWidth) / 2);
            y = Math.round((window.innerHeight - box.offsetHeight) / 3);
            clamp();
        }());

        /* A WINDOW ON A VIEWPORT THAT CHANGED IS A WINDOW TO PLACE AGAIN. Turning
           a phone, or opening a laptop's keyboard drawer, can leave it entirely
           outside the screen with nothing to grab. The size is brought back inside
           first, then the position. */
        popWatch = () => {
            if (box.offsetHeight > window.innerHeight - ROOM * 2) {
                box.style.height = fits(box.offsetHeight) + 'px';
            }
            clamp();
        };
        window.addEventListener('resize', popWatch);

        /* THE DRAG. Pointer events and not mouse events: one code path for a
           mouse, a finger and a pen. setPointerCapture keeps the moves coming even
           when the pointer leaves the bar, which it does the moment the window
           starts following it.

           CLAMPED SO A TITLE BAR IS ALWAYS REACHABLE. A window dragged off the top
           or fully past an edge cannot be dragged back, and there is no menu here
           to bring it home. Dragging is allowed to put an edge past the screen --
           that is the reader's own doing, and how one reads the far side of a wide
           card -- where OPENING is not. */
        let from = null;
        bar.addEventListener('pointerdown', (e) => {
            if (e.target.closest('button')) return;
            from = { px: e.clientX, py: e.clientY, x: x, y: y };
            bar.setPointerCapture(e.pointerId);
            box.classList.add('ap-pop-moving');
            e.preventDefault();
        });
        bar.addEventListener('pointermove', (e) => {
            if (!from) return;
            const wide = box.offsetWidth;
            x = Math.min(Math.max(8 - wide + 60, from.x + (e.clientX - from.px)),
                window.innerWidth - 60);
            y = Math.min(Math.max(0, from.y + (e.clientY - from.py)),
                window.innerHeight - 32);
            box.style.left = x + 'px';
            box.style.top = y + 'px';
        });
        const release = (e) => {
            if (!from) return;
            from = null;
            box.classList.remove('ap-pop-moving');
            try { bar.releasePointerCapture(e.pointerId); } catch (err) { /* already gone */ }
        };
        bar.addEventListener('pointerup', release);
        bar.addEventListener('pointercancel', release);

        /* THE CORNER. `resize: both` in the stylesheet would have been three
           lines, and it is not used: it does nothing under a finger on iOS, and
           the drag two paragraphs up is written on pointer events precisely so
           that a finger, a pen and a mouse take one code path. A window one can
           move but not resize with the same gesture is a window that works twice
           as well for whoever has a mouse.

           BOTH DIMENSIONS, FREELY -- the ratio is the reader's. A wide card wants
           width, a long thread wants height, and the tool has no opinion on which.
           The floors are what keeps the title bar and its close button usable; the
           ceilings are the viewport, because a window bigger than the screen
           cannot be brought back. */
        const grip = create('div', 'ap-pop-grip');
        grip.setAttribute('aria-hidden', 'true');
        box.appendChild(grip);
        let size = null;
        grip.addEventListener('pointerdown', (e) => {
            size = { px: e.clientX, py: e.clientY,
                     w: box.offsetWidth, h: box.offsetHeight };
            grip.setPointerCapture(e.pointerId);
            box.classList.add('ap-pop-sizing');
            e.preventDefault();
            e.stopPropagation();
        });
        grip.addEventListener('pointermove', (e) => {
            if (!size) return;
            const w = Math.max(240, Math.min(size.w + (e.clientX - size.px),
                window.innerWidth - x - ROOM));
            const h = Math.max(140, Math.min(size.h + (e.clientY - size.py),
                window.innerHeight - y - ROOM));
            box.style.width = w + 'px';
            box.style.height = h + 'px';
        });
        const dropped = (e) => {
            if (!size) return;
            size = null;
            box.classList.remove('ap-pop-sizing');
            try { grip.releasePointerCapture(e.pointerId); } catch (err) { /* already gone */ }
        };
        grip.addEventListener('pointerup', dropped);
        grip.addEventListener('pointercancel', dropped);

        /* The close button rather than the body: whatever is inside may be a block
           of text with nothing to focus, and a dialog that opens with focus
           nowhere leaves a keyboard where it was. */
        shut.focus();
        return box;
    };

    const forgetForm = () => {
        const block = create('div', 'ap-forget');
        block.appendChild(create('p', 'ap-help', T('key.forget_confirm')));

        const actions = create('div', 'ap-actions');
        const confirm = create('button', 'ap-primary', T('key.forget'));
        confirm.type = 'button';
        confirm.addEventListener('click', () => forgetKey());
        const cancel = create('button', 'ap-secondary', T('note.cancel'));
        cancel.type = 'button';
        /* Closes the window, not the block: see the same button in configBlock. */
        cancel.addEventListener('click', () => closePop());
        actions.appendChild(confirm);
        actions.appendChild(cancel);
        block.appendChild(actions);
        return block;
    };

    /**
     * WHICH MODE THIS PROJECT RUNS IN, SAID IN BOTH OF THEM.
     *
     * What was here before was a paragraph, drawn only when the key was in the
     * page. It had the right content and the wrong shape, twice over:
     *
     *   - a reviewer in SECURE mode saw nothing at all, so the panel never told
     *     them which of the two modes they were in. The one case that says
     *     something is the case that is already the more alarming: silence was
     *     doing the reassuring, and silence is also what a broken build looks
     *     like;
     *   - a paragraph that is on screen for ever gets skipped after the second
     *     read. A word is read every time, because there is nothing to skip.
     *
     * So: one badge, same place, both modes, one word -- "Public" or "Secure",
     * the site's own two words and not a third vocabulary. The sentence that
     * explains it is asked for, and it is asked for BY POINTER OR BY KEYBOARD:
     * the badge takes focus (tabindex) although it is not a button and does
     * nothing when pressed, because a description reachable only by hovering is
     * a description half the people who need it cannot reach. The text is tied
     * to the badge with aria-describedby, so it is the badge's accessible
     * description whether or not it is on screen -- a native title= would be
     * neither of those things reliably.
     *
     * ENCRYPTION IS NOT ON THE BADGE. It is true in both modes, at all times, so
     * a word that appears in both says nothing about either. It belongs to the
     * sentence, which is where somebody asking "and what does that mean" is.
     */
    const modeBadge = () => {
        /* THREE STATES, NOT TWO, AND THE THIRD WAS SAYING THE OPPOSITE OF THE
           TRUTH. This badge read the KEY -- is it in the tag or not -- and both of
           its sentences begin "End-to-end encrypted", which is true of both key
           arrangements and false of a project the site declared `plain`. Measured:
           a note written in plain mode sat readable in the server's `text` column
           while the panel above it said the server never sees the words.
           Plain is the stronger fact, so it wins over the key: whoever is about to
           write a note is being told who can read it, and nothing else here
           matters more than that. */
        const isPlain = (MODE === 'plain');
        const isPublic = PUBLIC_KEY;
        const which = isPlain ? 'plain' : (isPublic ? 'public' : 'secure');
        /* THE PUBLIC WARNING, AND ONLY IT, CAN BE SILENCED. On a site that gates
           the page behind its own login, "the key is in this page" is not the alarm
           it is on an open page, and the host says so with publicnotice="off"
           (PUBLIC_NOTICE, 00-preamble). Off by default, so without it the badge is
           drawn exactly as before; 'plain' and 'secure' are never touched -- they
           say which mode this is, which nothing here lets a host hide. */
        if (which === 'public' && !PUBLIC_NOTICE) return null;
        const block = create('div', 'ap-mode ap-mode-' + which);

        /* The id is drawn, because the panel is redrawn: two badges alive at the
           same instant during a redraw must not both answer to one id, or the
           description would resolve to the older one. Same trick, same reason as
           the name field above. */
        const id = 'ap-mode-' + Math.random().toString(36).slice(2, 8);

        const chip = create('span', 'ap-mode-chip', T('mode.' + which));
        chip.setAttribute('role', 'note');
        chip.setAttribute('tabindex', '0');
        chip.setAttribute('aria-describedby', id);

        const tip = create('span', 'ap-mode-tip', T('mode.' + which + '_detail'));
        tip.id = id;
        tip.setAttribute('role', 'tooltip');

        block.appendChild(chip);
        block.appendChild(tip);
        return block;
    };

    /* WHAT IS STILL IN FRONT OF THE READER, AND HOW MANY THERE HAVE BEEN, in one
       place: the button's count, and the hook's. The same test the panel uses to
       fold a note away -- resolved AND online has done its job, anything else is
       still there. Orphans count with the rest: they are shown, so they are in
       front of somebody. */
    const pageCounts = () => {
        let open = 0;
        for (let i = 0; i < notes.length; i += 1) {
            const n = notes[i];
            if (!(n.resolved_at && alreadyDeployed(n.resolved_version))) open += 1;
        }
        return { open: open, total: notes.length };
    };

    /* THE HOST'S HOOK (onChange, 00-preamble), called when a note is ADDED,
       RESOLVED or REOPENED -- and for nothing else. It is the host page's own code,
       so it runs inside a try: a throw from it must not break a tool that has just
       succeeded at what it was asked, and the action itself is already done. The
       counts are the page's, read after the reload that every such action triggers,
       so they are exactly what the panel shows. */
    const notifyChange = (type, note) => {
        if (!ON_CHANGE) return;
        const counts = pageCounts();
        try {
            ON_CHANGE({
                type: type,
                id: note && note.id !== undefined && note.id !== null ? note.id : null,
                title: (note && (note.title || note.excerpt)) || '',
                open: counts.open,
                total: counts.total
            });
        } catch (e) {
            /* The host's hook threw: its problem, not the tool's. Nothing else is
               notified, by rule -- the tool tells the host, it does not react. */
        }
    };

    const drawPanel = () => {
        /* HOW LONG A THREAD IS KEPT, refreshed with the rest: the value arrives
           with the first list and can change under a server that was reconfigured
           between two loads. Empty when nothing expires, which is every server
           that has not chosen otherwise. */
        if (ui.keeps) {
            ui.keeps.textContent = retention > 0
                ? T('panel.keeps', { n: retention }) : '';
        }

        empty(ui.body);
        empty(ui.footer);


        // null when the public warning is silenced (publicnotice="off"); every
        // other mode draws a badge, so this is the only time there is none.
        const modeEl = modeBadge();
        if (modeEl) ui.body.appendChild(modeEl);

        /* A NEWER CLIENT EXISTS, AND WE ARE NOT GOING TO FETCH IT. This copy is
           served by the site itself -- somebody took the file off a CDN on
           purpose -- so it says so and stops there (80-upgrade). A copy served
           BY a CDN never gets here: it replaced itself before the panel existed.

           Said at every draw and not once at load, for the same reason as the
           badge above: a message shown at load time is read by whoever happened
           to be looking, and by nobody who opens this panel a week later. */
        if (upgradeAvailable) {
            const notice = create('div', 'ap-upgrade',
                T('upgrade.available', { version: upgradeAvailable, current: TOOL_VERSION }));
            notice.setAttribute('role', 'note');
            ui.body.appendChild(notice);
        }

        /* THE SERVER AND THIS CLIENT DO NOT SPEAK THE SAME PROTOCOL NUMBER, and
           that is a standing property of what is on screen, not an event: same
           register as the badge and the notice above, same place, at every draw
           (40-api, section 8bis).

           Which of the two sentences is drawn is the whole asymmetry. A server
           AHEAD of us also refuses our writes, and the sentence says so, here,
           before anybody types four hundred words into the form -- the refusal at
           send time (failureFrom) is the guarantee, not the announcement. A
           server BEHIND us is read normally and written to normally, so its
           sentence names what to update and stops there. */
        if (serverIsNewer() || serverIsOlder()) {
            const notice = create('div', 'ap-format',
                T(serverIsNewer() ? 'format.server_newer' : 'format.server_older',
                  { server: serverFormat, ours: FORMAT }));
            notice.setAttribute('role', 'note');
            ui.body.appendChild(notice);
        }

        if (currentFailure) {
            ui.body.appendChild(failureBlock(currentFailure, () => {
                currentFailure = null;
                drawPanel();
            }));
        }

        /* What we could not read is SAID, with its count. A note skipped in
           silence is a note that disappears, and the person who wrote it will
           think nobody read it. */
        const partial = readFailure();
        if (partial) ui.body.appendChild(failureBlock(partial));

        /* A note that is resolved AND whose fix is online leaves the main view:
           it has done its job. It is not deleted -- a correction believed done
           can turn out to be incomplete, and the note must be able to come
           back with its thread of replies.

           A resolved note whose fix is NOT deployed yet stays visible: the
           defect is still on screen, hiding it would suggest it is gone. */
        const current = [];
        const archived = [];
        for (let i = 0; i < notes.length; i += 1) {
            const n = notes[i];
            if (orphans.indexOf(n) !== -1) continue;
            if (n.resolved_at && alreadyDeployed(n.resolved_version)) archived.push(n);
            else current.push(n);
        }

        if (!current.length && !orphans.length && !archived.length) {
            ui.body.appendChild(create('p', 'ap-empty', T('panel.empty')));
        }

        if (current.length) {
            ui.body.appendChild(create('h2', 'ap-section-title', T('panel.section_page')));
            for (let i = 0; i < current.length; i += 1) {
                ui.body.appendChild(noteRow(current[i], false));
            }
        }

        if (orphans.length) {
            ui.body.appendChild(create('h2', 'ap-section-title', T('orphans.title')));
            ui.body.appendChild(create('p', 'ap-section-help', T('orphans.help')));
            for (let i = 0; i < orphans.length; i += 1) {
                ui.body.appendChild(noteRow(orphans[i], true));
            }
        }

        if (archived.length) {
            const toggle = create('button', 'ap-history-toggle',
                T(historyOpen ? 'history.hide' : 'history.show',
                  { n: archived.length }));
            toggle.type = 'button';
            toggle.addEventListener('click', () => {
                historyOpen = !historyOpen;
                drawPanel();
            });
            ui.body.appendChild(toggle);

            if (historyOpen) {
                ui.body.appendChild(create('p', 'ap-section-help', T('history.help')));
                for (let i = 0; i < archived.length; i += 1) {
                    ui.body.appendChild(noteRow(archived[i], false));
                }
            }
        }

        /* WHO YOU ARE, AND NOTHING ELSE IN PLAIN SIGHT. It is the one thing in
           this footer somebody reads without being asked to: a name they will be
           signing with. Everything else is behind a link now. */
        if (author) {
            /* ON ITS OWN LINE, and the rest under it. The footer is one wrapping
               flex row, so the name, the button that changes it and three links
               that open windows were strung together and broke wherever the width
               happened to run out -- "as Dominique." then "Change" then "Across
               the site" reading as one sentence of four unrelated things. This
               takes the whole width; everything after it starts a line. */
            const who = create('div', 'ap-foot-who');
            who.appendChild(create('span', null, T('author.known', { name: author })));
            /* No way to change a DECLARED name: the host set it, and the field it
               would reopen is the one the option hides. The name is still SHOWN --
               you see what you sign with -- it just cannot be cleared from here. */
            if (!AUTHOR_FIXED) {
                const change = create('button', 'ap-link', T('author.change'));
                change.type = 'button';
                change.addEventListener('click', () => {
                    writeAuthor('');
                    drawPanel();
                });
                who.appendChild(change);
            }
            ui.footer.appendChild(who);
        }

        /* AND THREE LINKS THAT OPEN A WINDOW, NEVER A BLOCK IN THIS COLUMN. Each
           used to push its own panel into the body, above the notes: the counts as
           a row, the file as a block, the key as a form. Three subjects competing
           with the one thing this band is for. */
        if (totals !== null) {
            const fig = create('button', 'ap-link', T('panel.stats_label'));
            fig.type = 'button';
            fig.addEventListener('click', () => openPop(T('panel.stats_label'), (into) => {
                const row = statsRow();
                if (row) into.appendChild(row);
            }));
            ui.footer.appendChild(fig);
        }

        /* The key gets pasted again from here. This is not a convenience
           setting: the day staging becomes production, localStorage changes
           origin and the key has to be pasted once more, on every browser.
           Without this button, one would have to clear the storage by hand to
           get there. */
        /* Not offered when the key comes from the tag: there is nothing stored
           to replace, and a key pasted here would be overruled by the tag on the
           next load -- while quietly leaving a copy in localStorage. */
        /* And the same key gets forgotten from here, under the same condition
           and for the same reason: this footer is where the panel already
           answers "and what about MY browser" -- the name it remembers, the key
           it remembers. Somebody handing back a borrowed laptop looks for it
           next to the name, not in a settings screen this tool does not have.

           The pair is deliberate: replacing a key and dropping it are the two
           halves of the same question, and offering only the first is what
           forced people to clear the storage by hand. */
        /* OFFERED WHEREVER THERE IS A KEY TO PUT IN IT, which includes the tag's:
           the reviewer who never pasted anything still has an assistant to hand the
           file to, and the values are the same values. */
        if (keyText) {
            const conf = create('button', 'ap-link', T('config.show'));
            conf.type = 'button';
            conf.addEventListener('click', () => openPop(T('config.title'), (into) => {
                into.appendChild(configBlock());
            }));
            ui.footer.appendChild(conf);
        }

        if (PROJECT && keyText && !PUBLIC_KEY) {
            const changeSalt = create('button', 'ap-link', T('key.replace'));
            changeSalt.type = 'button';
            changeSalt.title = T('key.origin_changed');
            changeSalt.addEventListener('click', () => openSaltScreen());
            ui.footer.appendChild(changeSalt);

            const forget = create('button', 'ap-link', T('key.forget'));
            forget.type = 'button';
            forget.addEventListener('click', () => openPop(T('key.forget'), (into) => {
                into.appendChild(forgetForm());
            }));
            ui.footer.appendChild(forget);
        }

        /* The single number is kept while nothing has been fixed yet: "3 notes"
           says it better than "3 of 3", and that is the state a page spends its
           first day in. The counts themselves are pageCounts (above), shared with
           the host's hook so the two never drift. */
        const { open, total } = pageCounts();
        /* AND THE WINDOW FOLLOWS. Replying or resolving redraws this panel from
           what the server answered; a window still showing the card as it was
           would be the one place on screen telling the old story. The note is
           looked up again by id -- it may have gained a reply, changed state, or
           gone. */
        if (popNotes) {
            const again = [];
            for (let i = 0; i < notes.length; i += 1) {
                if (popNotes.ids.indexOf(notes[i].id) !== -1) again.push(notes[i]);
            }
            /* Every one of them gone -- deleted, or moved to another page -- and
               the window has nothing left to say. One of several gone: the window
               stays, holding the rest, because the reader is still looking at the
               element they all belong to. */
            if (!again.length) closePop();
            else {
                const body = pop && pop.querySelector('.ap-pop-body');
                if (body) {
                    empty(body);
                    if (popNotes.why) body.appendChild(create('p', 'ap-why', popNotes.why));
                    for (let i = 0; i < again.length; i += 1) {
                        body.appendChild(noteCard(again[i], popNotes.orphan));
                    }
                }
            }
        }

        ui.buttonCount.textContent = (total && open !== total)
            ? T('button.notes_of', { open: open, total: total })
            : readableCount(total, 'button.notes_zero', 'button.notes_one', 'button.notes_n');
        // The button carries the failure: someone who does not open it must be
        // able to see, at a glance, that something is wrong.
        ui.button.classList.toggle('ap-failed', !!currentFailure);
        ui.button.title = currentFailure ? currentFailure.title
            : (total ? T('button.help_counts', { open: open, total: total })
                     : T('button.help'));
    };

    /* focusNote STOOD HERE, AND IT HAD ALREADY STOPPED WORKING. It put .ap-focused
       on whatever in the panel carried the note's id and scrolled it into view.
       The panel stopped drawing cards and started drawing rows: the class landed
       on a .ap-row, the only rule for it was written .ap-note.ap-focused, and
       nothing was ever outlined again -- no error, no trace, a gesture that simply
       did nothing. Its one caller was the badge, which now opens the window
       instead. The rule went with it. */

    /**
     * Brings the commented element back into view, by showing it on our side.
     *
     * AND IT SAYS WHICH OF THE THREE THINGS HAPPENED, because two of them look
     * identical from the reader's chair: the page does not move. Reported as "it
     * shows me the note but does not scroll to it", and on the page where it was
     * reported every visible note was in the third case -- the element it was
     * written on no longer exists. A feature that silently does nothing is
     * indistinguishable from one that is broken.
     *
     * `hidden` is the case nobody thinks of and this page makes common: the
     * element IS anchored, and a dial at the top of the site has folded the
     * chapter it lives in. It measures 0x0, so there is nothing to scroll to and
     * nothing to outline -- and the reader can fix it, which is exactly why they
     * have to be told.
     *
     * @returns {'scrolled'|'hidden'|'gone'}
     */
    /* -- 16. The form for a new note ------------------------------------------ */

    const positionForm = (el) => {
        const form = ui.form;
        const r = el.getBoundingClientRect();
        if (narrowScreen()) {
            // The stylesheet takes over: the form takes the full width.
            form.style.left = '';
            form.style.top = Math.max(8, Math.min(r.bottom + 8, window.innerHeight - 260)) + 'px';
            return;
        }
        const width = form.offsetWidth || 340;
        const height = form.offsetHeight || 260;

        /* THE PANEL IS AN OBSTACLE, not a neighbour. In annotation mode the
           layer takes every click, so a form drawn under the panel is a form
           whose Send button cannot be pressed.

           This is a defect that PREDATES the left/right choice, and it was
           already there on the right: the only clamp was "window.innerWidth -
           width - 12", which is a point INSIDE a panel sitting at right: 12.
           Point at anything near the right edge and the form landed under the
           panel. Moving the panel to the left would simply have mirrored it. So
           the form is now clamped against the free strip beside the panel, on
           whichever side that is. */
        const band = panelBand();
        let low = 8;
        let high = window.innerWidth - width - 12;
        if (band) {
            if (side === 'left') low = Math.max(low, band.right + 8);
            else high = Math.min(high, band.left - 8 - width);
        }
        let left = Math.min(Math.max(r.left, low), high);
        /* Between 560 px -- where the panel becomes a band and this whole branch
           stops running -- and roughly 720, no strip is wide enough for the
           form. It then starts at the free edge, which keeps its beginning
           reachable; there is no placement that does better on that width. */
        if (high < low) left = low;
        let top = r.bottom + 8;
        if (top + height > window.innerHeight - 12) top = Math.max(8, r.top - height - 8);
        form.style.left = Math.max(8, left) + 'px';
        form.style.top = Math.max(8, top) + 'px';
    };

    /** The horizontal strip the panel takes, or null when it is not showing.
        Measured rather than computed from the stylesheet: the width is capped by
        max-width on a narrow window, and a value read from the CSS would be the
        width the panel would have had. */
    const panelBand = () => {
        if (!ui || !ui.panel.classList.contains('ap-open')) return null;
        const r = ui.panel.getBoundingClientRect();
        if (r.width === 0) return null;
        return { left: r.left, right: r.right };
    };

    /** True on the screens where the panel and the form do not fit side by
        side. The threshold is the stylesheet's. */
    const narrowScreen = () => window.innerWidth <= 560;

    const closeForm = () => {
        target = null;
        ui.form.classList.remove('ap-open');
        empty(ui.form);
        // On a narrow screen, the list had given way to the typing.
        if (mode) ui.panel.classList.add('ap-open');
    };

    /**
     * @param existingText note already typed, when the form is REBUILT without
     *   having been closed (name change). Rebuilding a piece of typing without
     *   carrying it over would make it disappear under the fingers of whoever is
     *   writing: that is the same wrong as losing a note.
     */
    const openForm = (source, existingText) => {
        /* The element when it is in THIS document (full mode), otherwise null: in
           head/frame mode the element is in the sealed iframe and the hands have
           already sent its anchor. */
        const el = source && source.nodeType === 1 ? source : null;
        /* THE ANCHOR, COMPUTED ONCE. From the element here, or taken from what the
           hands sent -- the very three fields cssPath/fingerprintOf/excerptOf would
           have produced over there. The save reads it, so both modes write the same
           note. */
        const anchor = el
            ? { selector: cssPath(el), fingerprint: fingerprintOf(el), excerpt: excerptOf(el) }
            : {
                selector: (source && source.selector) || '',
                fingerprint: (source && source.fingerprint) || '',
                excerpt: (source && source.excerpt) || ''
            };
        target = el;
        const form = ui.form;
        empty(form);

        const excerpt = anchor.excerpt;
        form.appendChild(create('div', 'ap-form-title', T('form.title')));
        form.appendChild(create('div', 'ap-form-target',
            excerpt ? T('form.about', { excerpt: excerpt }) : T('form.about_no_text')));

        const name = nameField();
        if (name) {
            form.appendChild(name.block);
        } else {
            /* The name is already known: we RECALL it here, with a way to change
               it, instead of leaving it at the foot of the panel where nobody
               sees it while writing. Showing what one is signing at the moment
               one signs it keeps a note from going out under the name of a
               colleague who used the same machine. */
            const reminder = create('div', 'ap-form-signature');
            reminder.appendChild(create('span', null, T('author.known', { name: author })));
            // A declared name is shown here too, so you see what you sign with, but
            // it offers no way to change it (AUTHOR_FIXED): that is the host's call.
            if (!AUTHOR_FIXED) {
                const change = create('button', 'ap-link', T('author.change'));
                change.type = 'button';
                change.addEventListener('click', () => {
                    // The note in progress is CARRIED OVER into the rebuilt form:
                    // changing the name does not cost what has been written.
                    const pending = area.value;
                    writeAuthor('');
                    openForm(source, pending);
                });
                reminder.appendChild(change);
            }
            form.appendChild(reminder);
        }

        const area = create('textarea', 'ap-area');
        area.setAttribute('placeholder', T('form.text_placeholder'));
        area.setAttribute('maxlength', String(MAX_TEXT));
        if (typeof existingText === 'string') area.value = existingText;
        form.appendChild(area);

        const actions = create('div', 'ap-actions');
        const send = create('button', 'ap-primary', T('form.send'));
        send.type = 'button';
        const cancel = create('button', 'ap-secondary', T('form.cancel'));
        cancel.type = 'button';
        const counter = create('span', 'ap-counter',
            T('form.remaining', { n: Math.max(0, MAX_TEXT - area.value.length) }));
        actions.appendChild(send);
        actions.appendChild(cancel);
        actions.appendChild(counter);
        form.appendChild(actions);

        area.addEventListener('input', () => {
            counter.textContent = T('form.remaining',
                { n: Math.max(0, MAX_TEXT - area.value.length) });
        });
        cancel.addEventListener('click', () => closeForm());

        const say = (failure) => {
            const previous = form.querySelector('.ap-error');
            if (previous) previous.remove();
            if (failure) form.insertBefore(failureBlock(failure), form.firstChild);
        };

        send.addEventListener('click', () => {
            const text = area.value.trim();
            const writer = name ? normalize(name.field.value) : author;
            if (!writer) return say({ title: T('error.title'), detail: T('form.name_missing') });
            if (!text) return say({ title: T('error.title'), detail: T('form.text_missing') });
            if (text.length > MAX_TEXT) {
                return say({
                    title: T('error.title'),
                    detail: T('form.too_long', { n: text.length, max: MAX_TEXT })
                });
            }
            say(null);
            send.disabled = true;
            cancel.disabled = true;
            send.textContent = T('form.sending');

            /* The page path goes into the PAYLOAD, never into the query string:
               the server groups by blind index. In plain mode it still files it
               in its "page" column, as in format 1. */
            // The ids present BEFORE the send, so the one the reload brings back can
            // be told from the rest and named to the host's hook (onChange).
            const before = notes.map((n) => n.id);
            noteBody({
                page: pagePath(),
                selector: anchor.selector,
                fingerprint: anchor.fingerprint,
                excerpt: excerpt,
                author: writer,
                text: text,
                version: SITE_VERSION,
                environment: ENVIRONMENT,
                viewport: currentViewport()
            }, null).then((body) => call('add', body)).then((r) => {
                send.disabled = false;
                cancel.disabled = false;
                send.textContent = T('form.send');
                if (!r.ok) {
                    // The note stays on screen. Nothing is lost, and the
                    // person knows nothing is saved.
                    say(failureFrom(r, 'error.title'));
                    return;
                }
                writeAuthor(writer);
                closeForm();
                // The new note's id comes from the server's OWN answer to 'add':
                // it returns the note it just created, so the id is always present
                // and is the one the note is fetched by. The host hook (onChange)
                // must never be handed a null id -- an assistant reads the note
                // back by it. The pre/post reload diff stays only as a fallback,
                // and the title is kept as the element's excerpt, in the clear:
                // never the encrypted column the answer may carry in that mode.
                const saved = (r.data && r.data.note) || null;
                const savedId = saved && saved.id !== undefined && saved.id !== null
                    ? saved.id : null;
                const done = reload();
                if (ON_CHANGE) done.then(() => {
                    let id = savedId;
                    if (id === null) {
                        for (let i = 0; i < notes.length; i += 1) {
                            if (before.indexOf(notes[i].id) === -1) { id = notes[i].id; break; }
                        }
                    }
                    notifyChange('added', { id: id, title: excerpt });
                });
            }, () => {
                send.disabled = false;
                cancel.disabled = false;
                send.textContent = T('form.send');
                say({ title: T('error.title'), detail: T('error.encryption') });
            });
        });

        /* WHERE THE FORM SHOWS. With an element in this document it floats over it,
           and on a narrow screen the panel steps aside so the typing has the room --
           exactly as it always has. In head/frame mode there is no element here:
           the form shows inside the panel (decision A), so the panel stays and
           nothing is positioned over the page. The order is kept -- 'ap-open' is
           added before positionForm measures the form -- so full mode is untouched. */
        if (el && narrowScreen()) ui.panel.classList.remove('ap-open');
        if (!el) form.classList.add('ap-form-in-panel');
        form.classList.add('ap-open');
        if (el) positionForm(el);
        window.setTimeout(() => (name ? name.field : area).focus(), 0);
    };

    /* ==== 70-setup.js ==== */

    /* -- 18. Setup, and the key one pastes ----------------------------------

       These screens are the only places where the key is shown or typed in.
       They are BLOCKING: as long as the key is unknown, the tool shows neither
       an annotation button nor a panel of notes. There is nothing to annotate
       without a key -- not even in plain mode, where the page index is already
       an HMAC.

       None of these screens makes a network request. A consequence to be
       stated: a page carrying a tag with a project, on a site whose server is
       not configured yet, will still show the "paste the key" screen. That is
       accepted: without a key we cannot even ask for the list of notes, so we
       cannot check that the server answers. The tag, on the other hand, was put
       there by somebody. */

    /** Removes the current interface without touching the stylesheet. */
    const clearLayer = () => {
        if (!root) return;
        const previous = root.querySelectorAll('.ap-layer');
        for (let i = 0; i < previous.length; i += 1) previous[i].remove();
        ui = null;
    };

    /**
     * A panel on its own, open, with no annotation button behind it.
     * @return { body, panel }
     */
    const blockingScreen = (title, wide) => {
        if (!host) buildHost();
        clearLayer();

        const layer = create('div', 'ap-layer');
        root.appendChild(layer);

        const panel = create('aside', 'ap-panel ap-open' + (wide ? ' ap-panel-wide' : ''));
        panel.setAttribute('role', 'complementary');
        const header = create('div', 'ap-panel-header');
        header.appendChild(create('span', 'ap-panel-title', title));
        const close = create('button', 'ap-link', T('panel.close'));
        close.type = 'button';
        close.addEventListener('click', () => {
            // We stand down for this page load. Nothing is remembered: on the
            // next reload the screen comes back, because the problem itself has
            // not been dealt with.
            //
            // withdraw() and not the three lines it replaces: the host is now
            // also WATCHED (85-pages), and a list of what to take down written in
            // two places is the list that drifts.
            withdraw();
        });
        header.appendChild(close);
        const body = create('div', 'ap-panel-body');
        panel.appendChild(header);
        panel.appendChild(body);
        layer.appendChild(panel);
        return { body: body, panel: panel };
    };

    /** A value to copy out: it is SELECTABLE, and copiable from a button. */
    const copyBlock = (parent, label, value) => {
        parent.appendChild(create('div', 'ap-label', label));
        const block = create('div', 'ap-copy');
        const area = create('textarea', 'ap-code');
        area.value = value;
        area.readOnly = true;
        area.rows = value.length > 90 ? 4 : 2;
        area.setAttribute('spellcheck', 'false');
        area.addEventListener('focus', () => area.select());
        block.appendChild(area);

        const copy = create('button', 'ap-secondary', T('setup.copy'));
        copy.type = 'button';
        copy.addEventListener('click', () => {
            const say = (key) => {
                copy.textContent = T(key);
                window.setTimeout(() => { copy.textContent = T('setup.copy'); }, 2000);
            };
            // The clipboard can be refused (insecure context, permission). We
            // say so and let the selection do the work, rather than letting
            // someone believe the copy happened.
            try {
                navigator.clipboard.writeText(value)
                    .then(() => say('setup.copied'), () => {
                        area.select();
                        say('setup.copy_failed');
                    });
            } catch (e) {
                area.select();
                say('setup.copy_failed');
            }
        });
        block.appendChild(copy);
        parent.appendChild(block);
        return area;
    };

    /* THE SAME FACTS, IN THE SHAPE THE PAGE ALREADY USES. A copy configured by
       window.annotepageConfig (00-preamble) has no tag to copy: its address, its
       integrity and its crossorigin belong to whatever concatenated this file, and
       handing out a tag it did not ask for would tell the installer to undo the
       build they deliberately have. What is handed over is the object, which is
       the part they do own.

       The key is NOT in it, exactly as it is not in the tag this screen hands out:
       the setup screen creates a confidential project, and the key goes into the
       block above, to be put away. */
    const configToPaste = (id) => {
        const lines = [];
        if (DECLARED_SERVER) lines.push("        server: '" + DECLARED_SERVER + "'");
        lines.push("        project: '" + id + "'");
        if (MODE === 'plain') lines.push("        mode: 'plain'");
        if (PATH_PREFIX) lines.push("        path: '" + PATH_PREFIX + "'");
        if (DECLARED_PAGE) lines.push("        page: '" + DECLARED_PAGE + "'");
        return '<script>\n'
            + '    window.annotepageConfig = {\n'
            + lines.join(',\n') + '\n'
            + '    };\n'
            + '</' + 'script>';
    };

    /** The exact tag to paste, with the SRI digest ACTUALLY being served. */
    const tagToPaste = (id) => {
        let t = '<script src="' + script.src + '"';
        // We copy the integrity and the crossorigin of the current tag: they are
        // the ones that work, here, now. A digest copied from a documentation
        // page is a digest of another version.
        const attribute = (name) => (script.getAttribute(name) || '').trim();
        if (attribute('integrity')) t += '\n        integrity="' + attribute('integrity') + '"';
        if (attribute('crossorigin')) t += '\n        crossorigin="' + attribute('crossorigin') + '"';
        if (DECLARED_SERVER) t += '\n        data-server="' + DECLARED_SERVER + '"';
        t += '\n        data-project="' + id + '"';
        if (MODE === 'plain') t += '\n        data-mode="plain"';
        if (PATH_PREFIX) t += '\n        data-path="' + PATH_PREFIX + '"';
        // A document that names its page keeps naming it: the tag pasted back
        // without it would file the same document under its address again.
        if (DECLARED_PAGE) t += '\n        data-page="' + DECLARED_PAGE + '"';
        t += '\n        defer></' + 'script>';
        return t;
    };

    /* Is this page served from a local development machine?

       It matters because the setup screen is about to hand over three things that
       are all WRONG when it is: an `origins` line naming an origin every developer
       on earth shares, a tag whose src points at a host that will not exist
       tomorrow, and a project whose notes will land on staging and production too
       -- the page index is the PATH ALONE (FORMAT.md section 4), so nothing about
       where a note was written is recorded anywhere.

       `*.localhost` is included: it resolves to the loopback by RFC 6761 and dev
       servers hand it out for subdomains. */
    const isLocalHost = () => {
        const h = location.hostname;
        return h === 'localhost' || h === '127.0.0.1' || h === '[::1]' || h === '::1'
            || /\.localhost$/.test(h);
    };

    const serverConfig = (id) =>
        'project ' + id + '\n'
        + '  origins  ' + location.origin + '\n'
        + '  mode     ' + MODE;

    /* -- The "paste the key" screen ---------------------------------------- */

    const openSaltScreen = () => {
        const screen = blockingScreen(T('key.title'), false);
        screen.body.appendChild(create('p', 'ap-help', T('key.help')));
        screen.body.appendChild(create('p', 'ap-help', T('key.origin_changed')));

        screen.body.appendChild(create('div', 'ap-label', T('key.label')));
        const field = create('input', 'ap-field');
        field.type = 'text';
        field.setAttribute('autocomplete', 'off');
        field.setAttribute('spellcheck', 'false');
        field.setAttribute('maxlength', String(KEY_LENGTH + 8));
        screen.body.appendChild(field);

        const actions = create('div', 'ap-actions');
        const confirm = create('button', 'ap-primary', T('key.confirm'));
        confirm.type = 'button';
        actions.appendChild(confirm);
        screen.body.appendChild(actions);

        const say = (detail) => {
            const previous = screen.body.querySelector('.ap-error');
            if (previous) previous.remove();
            if (detail) {
                screen.body.insertBefore(
                    failureBlock({ title: T('key.title'), detail: detail }), screen.body.firstChild);
            }
        };

        confirm.addEventListener('click', () => {
            const raw = normalize(field.value).replace(/\s+/g, '');
            if (!raw) return say(T('key.empty'));
            const bytes = keyFromText(raw);
            if (!bytes) return say(T('key.shape'));
            say(null);
            confirm.disabled = true;

            /* The check happens HERE: we re-derive the project id and compare it
               with the tag's. Equal, the key is the right one. Nothing is sent
               to the network and nothing is decrypted before this test -- which
               is what saves us from carrying a checksum alongside the key: the
               project id already plays that part, and it is public. */
            derive(bytes).then((derived) => {
                confirm.disabled = false;
                if (derived.id !== PROJECT) return say(T('key.wrong'));
                if (!writeSalt(PROJECT, raw)) {
                    // Storage refuses: we carry on for this page anyway, but we
                    // do not let anyone believe it is remembered.
                    say(T('key.not_kept'));
                }
                startWithSalt(raw, derived);
            }, () => {
                confirm.disabled = false;
                say(T('error.encryption'));
            });
        });

        window.setTimeout(() => field.focus(), 0);
    };

    /* -- The setup screen --------------------------------------------------- */

    const openSetupScreen = () => {
        const screen = blockingScreen(T('setup.title'), true);

        if (!API) screen.body.appendChild(create('p', 'ap-help', T('setup.no_server')));
        if (MODE === 'plain') screen.body.appendChild(create('p', 'ap-help', T('setup.plain_mode')));

        const generate = create('button', 'ap-primary', T('setup.generate'));
        generate.type = 'button';
        screen.body.appendChild(generate);

        generate.addEventListener('click', () => {
            generate.disabled = true;
            const fresh = generateSalt();
            const bytes = keyFromText(fresh);
            derive(bytes).then((derived) => {
                empty(screen.body);

                /* The warning comes BEFORE the key, and before the button that
                   continues. It is spelled out in full, not in a footnote: it is
                   the only secret of the project, and there is no recovery. */
                const warning = create('div', 'ap-error');
                warning.setAttribute('role', 'alert');
                warning.appendChild(create('div', 'ap-error-title', T('setup.warning_title')));
                warning.appendChild(create('p', 'ap-error-detail', T('setup.warning')));
                screen.body.appendChild(warning);

                copyBlock(screen.body, T('setup.key'), fresh);
                copyBlock(screen.body, T('setup.project'), derived.id);
                // Whichever way THIS copy was configured is the way the next
                // pages will be: handing out the other one would be handing out
                // an installation the reader has just been shown does not apply.
                copyBlock(screen.body,
                    script ? T('setup.tag') : T('setup.config'),
                    script ? tagToPaste(derived.id) : configToPaste(derived.id));
                copyBlock(screen.body, T('setup.server'), serverConfig(derived.id));

                /* Only on a local machine, and only here. Not a runtime badge: a
                   permanent notice on every page load of every developer's app is
                   noise, and localhost is not an error. It is said once, at the
                   moment the three wrong values are handed over. */
                if (isLocalHost()) {
                    screen.body.appendChild(create('p', 'ap-help', T('setup.localhost')));
                }

                const actions = create('div', 'ap-actions');
                const proceed = create('button', 'ap-primary', T('setup.continue'));
                proceed.type = 'button';
                proceed.addEventListener('click', () => {
                    const kept = writeSalt(derived.id, fresh);
                    const done = create('p', 'ap-help',
                        kept ? T('setup.done') : T('key.not_kept'));
                    actions.replaceWith(done);
                });
                actions.appendChild(proceed);
                screen.body.appendChild(actions);
            }, () => {
                generate.disabled = false;
                screen.body.appendChild(failureBlock({
                    title: T('setup.title'), detail: T('error.encryption')
                }));
            });
        });
    };

    /* -- A tag that refuses itself ------------------------------------------

       Same rule as a key pasted wrong: nothing sent, nothing decrypted, and the
       reason said out loud rather than a tool that quietly does not appear.

       There is no field to correct here, and that is the difference with the
       key screen: the mistake is in the page's source, not in this browser. So
       the screen names what has to change, and stops.

       THE TITLE IS A PARAMETER because the mistake is not always in a tag: a page
       can declare the same settings in window.annotepageConfig (00-preamble), and
       telling somebody their tag is unusable when they have none sends them
       looking for a tag to fix. */

    const openTagScreen = (detail, title) => {
        const screen = blockingScreen(title || T('tag.title'), false);
        const block = create('div', 'ap-error');
        block.setAttribute('role', 'alert');
        block.appendChild(create('p', 'ap-error-detail', detail));
        screen.body.appendChild(block);
    };

    /* -- The "this browser cannot" screen ------------------------------------ */

    const openContextScreen = () => {
        const screen = blockingScreen(T('context.title'), false);
        screen.body.appendChild(create('p', 'ap-help', T('context.help')));
    };

    /* ==== 80-upgrade.js ==== */

    /* -- 19. A stale copy replaces itself ------------------------------------
       The problem, in one line: the distributed tag points at a RANGE on a CDN
       (annotepage-client@2), and jsDelivr serves that range with
       max-age=604800. A fix published today does not reach a visitor who came
       back within seven days. The lifetime is the CDN's to set and no attribute
       of <script> touches it -- integrity, crossorigin, defer, async, none of
       them. Cache-Control is a response header; the requester cannot overrule
       it.

       So we do not fight the cache, we WALK AROUND IT. The stale copy does not
       refresh its own URL: it loads a DIFFERENT one, the pinned
       annotepage-client@X.Y.Z/dist/annotepage.js, which this browser has never
       fetched and which therefore no cache entry can answer.

       WHERE THE CURRENT VERSION COMES FROM: the answer the client already asks
       for. `list` runs before the DOM is touched, and the server names the
       current client version in it. No second request, no extra file to host,
       and the answer lands exactly at the seam where the check belongs.

       IT ANNOUNCES, IT NEVER GATES. The announced version says "there is
       something newer" and nothing else. It must never decide whether a request
       is allowed, and nothing here compares it to authorise anything:
       compatibility belongs to the FORMAT number and only to it (FORMAT.md
       section 7). 2.1.0 and 2.2.0 speak the same format by construction, and a
       client that refused to talk to a server one release ahead would break a
       pair that works.

       WHY EVERY DOUBT IS A SILENCE. The announcement rides on an answer from a
       server that may be anybody's. A self-hosted server announces whatever it
       was installed with, which can be older than what is on this page. So:
       absent, unreadable, malformed, EQUAL or OLDER than ours -- carry on, say
       nothing. We only ever move forward, never back. A server cannot push a
       client downhill. */

    /* THE SHAPE OF A VERSION, and it is the only gate that matters here.

       This string arrives over the network from a server we do not own. It is
       never concatenated into a URL as it stands: it is matched against this
       expression, and the URL is then REBUILT from a base written here, in this
       file. A compromised or hostile server can therefore make us load a version
       of the official package that does not exist -- which fails, and is handled
       -- and nothing else. No host, no path, no scheme, no protocol-relative
       "//evil", no "../", no query, no "@" of its own.

       Strict on purpose: three numbers, nothing around them. No pre-release
       suffix (a pre-release is not what one pushes to every visitor of every
       site), no leading zero, at most four digits per part. */
    const ANNOUNCED_SHAPE = /^(0|[1-9][0-9]{0,3})\.(0|[1-9][0-9]{0,3})\.(0|[1-9][0-9]{0,3})$/;

    /* The CDNs whose exact-version address we know how to write ourselves, and
       only those. `base` is the whole beginning of the URL: nothing of what the
       server said ever appears before the version number.

       `prefix` is matched against the PATHNAME of the tag's own src, and the host
       is compared whole -- indexOf on the full URL would accept
       "cdn.jsdelivr.net.example.com". Both entries are the npm package, which is
       the only package this file will ever point at. */
    const CDNS = [
        {
            host: 'cdn.jsdelivr.net',
            prefix: '/npm/annotepage-client@',
            base: 'https://cdn.jsdelivr.net/npm/annotepage-client@'
        },
        {
            host: 'unpkg.com',
            prefix: '/annotepage-client@',
            base: 'https://unpkg.com/annotepage-client@'
        }
    ];

    /**
     * Which CDN is serving THIS copy, or null -- and null is the interesting
     * case, because it means the site serves the file itself.
     */
    const cdnServing = (src) => {
        let url;
        try {
            url = new URL(String(src));
        } catch (e) {
            return null;
        }
        if (url.protocol !== 'https:') return null;
        for (let i = 0; i < CDNS.length; i += 1) {
            const cdn = CDNS[i];
            if (url.host === cdn.host && url.pathname.indexOf(cdn.prefix) === 0) return cdn;
        }
        return null;
    };

    /** The address of one exact version, BUILT HERE. Null if anything is off. */
    const officialUrl = (cdn, version) => {
        // Checked again, on the very line that builds the string: the caller
        // already checked, and a second reader of this file should not have to
        // go and verify that it did.
        if (!cdn || !ANNOUNCED_SHAPE.test(String(version))) return null;
        return cdn.base + version + '/dist/annotepage.js';
    };

    /**
     * The version the server announces, IF it is newer than ours. Null in every
     * other case, and that includes every case of doubt: no field, not a string,
     * not three numbers, equal to ours, older than ours.
     */
    const announcedVersion = (data) => {
        if (!data || typeof data !== 'object') return null;
        const announced = data.client_version;
        if (typeof announced !== 'string' || !ANNOUNCED_SHAPE.test(announced)) return null;

        const theirs = versionNumbers(announced);
        const mine = versionNumbers(TOOL_VERSION);
        if (!theirs || !mine) return null;
        for (let i = 0; i < 3; i += 1) {
            if (theirs[i] !== mine[i]) return theirs[i] > mine[i] ? announced : null;
        }
        // Equal: nothing to say, and nothing to load.
        return null;
    };

    /* Set when we are behind and we are NOT going to do anything about it --
       the file is served by the site itself. The panel says so, at every draw,
       the way the public-key notice does: a message shown once at load is read
       by whoever happened to be looking. */
    let upgradeAvailable = '';

    /* True from the moment the replacement tag is in the document. It stops the
       old copy building anything, and it stops a second injection. */
    let handingOver = false;

    /**
     * Injects the pinned version and stands down.
     *
     * The new tag CARRIES THE data- ATTRIBUTES OF THE OLD ONE, and it has to:
     * the client reads everything it knows from its own tag
     * (document.currentScript, 00-preamble), so a bare tag would produce a copy
     * with no server, no project and no key -- which is a copy that does
     * strictly nothing. The integrity attribute is deliberately NOT carried
     * over: it is the digest of the version we are leaving, and it would refuse
     * the version we are fetching.
     *
     * `onFailure` is called if that tag never loads -- a version announced but
     * never published, a CDN that is down. We are then back to being merely old,
     * which is the state we started in, and the tool boots normally. Losing the
     * tool entirely because a number was wrong somewhere would be a worse
     * outcome than being one release behind.
     */
    const handOverTo = (cdn, version, onFailure) => {
        const url = officialUrl(cdn, version);
        /* No tag, nothing to hand over: the replacement copy reads the data-
           attributes of this one, and a copy configured by window.annotepageConfig
           has none. The caller cannot get here -- cdnServing('') says no -- and it
           is written anyway, because what this function does when `script` is null
           is dereference it. */
        if (!url || !script || handingOver) return false;
        handingOver = true;

        // BEFORE the new copy builds anything: its element and its listeners go
        // first, or the page ends up carrying two pills. At the seam there is
        // usually nothing to remove -- which is the whole point of checking
        // before the work rather than after it.
        withdraw();
        /* AND THE DOCUMENT IS GIVEN BACK, or the newer copy would find it held
           and stand down (00-preamble), leaving the page with no tool at all. It
           is the one release there is, and it records this copy's configuration,
           so that the old tag executed again stays silent (85-pages). */
        releaseDocument(document, thisCopy);

        const fresh = document.createElement('script');
        const attributes = script.attributes;
        for (let i = 0; i < attributes.length; i += 1) {
            const name = attributes[i].name;
            if (name.indexOf('data-') === 0) fresh.setAttribute(name, attributes[i].value);
        }
        fresh.src = url;
        fresh.addEventListener('error', () => {
            handingOver = false;
            /* Taken back only if still free. While the new version was being
               fetched, a tag with another configuration may have booted and taken
               the document: two tools on one page is what the slot exists to
               prevent, so this one stays down. The old tag executed again cannot
               be that copy: it stands down on the record releaseDocument left. */
            if (claimDocument(document, thisCopy)) onFailure();
        });
        (document.head || document.documentElement).appendChild(fresh);
        return true;
    };

    /* -- 19 bis. The label set that ships BESIDE this file --------------------
       Why this lives here, in the file about upgrading: the question is the same
       one, and the knowledge answering it is the same knowledge. This file is
       where the published package's LAYOUT is written down -- that an exact
       version of the client is at <base>@<version>/dist/annotepage.js on the two
       CDNs above. labels/fr.js is one directory over, in the same package, at the
       same version. Written down twice, the two copies drift the day the package
       moves a file, and the half nobody runs is the one that breaks. */

    /* THE SETS THIS PACKAGE ACTUALLY SHIPS. English is not one of them: English
       is what the tool already says (15-labels), and fetching a file to be told
       so would be a request that buys nothing.

       Everything else stays English AND ASKS FOR NOTHING. A page in German would
       otherwise cost every one of its visitors a request for a de.js this package
       has never published -- a 404 the browser writes into the console itself, on
       every page of that site, for a file that is not coming. */
    const SHIPPED_LABELS = ['fr'];

    /**
     * Which shipped set a declared language asks for, or '' for none.
     *
     * THE REGION IS NOT PART OF THE QUESTION. `lang="fr-CA"` is French -- the
     * subtag says which French, and this package ships one. Comparing the whole
     * string would leave every regional French page in English while its author
     * watched a lang attribute that looks right, which is the likeliest way for
     * this to fail in the wild.
     */
    const shippedLabelsFor = (language) => {
        const primary = String(language || '').trim().toLowerCase().split('-')[0];
        return SHIPPED_LABELS.indexOf(primary) === -1 ? '' : primary;
    };

    /**
     * The address of that set beside THIS copy of the client, or null.
     *
     * ONLY FROM A CDN WE RECOGNISE, and that is the rule rather than a gap. There
     * the layout is the npm package's own, so labels/fr.js is published beside
     * dist/annotepage.js and asking for it is asking for a file that exists. A
     * copy served by the site itself is one file somebody arranged as they liked:
     * deducing a neighbour for it is the request that answers 404 in every
     * console, which is exactly why a local label file is declared and never
     * looked for (15-labels). Those sites declare data-labels, as they do today.
     *
     * Relative to this file, so the set comes from the version -- or the range --
     * the tag pinned, and a page can never end up with labels from one release
     * and a panel from another.
     *
     * Nothing the page said is ever built into the address: the language SELECTS
     * one of the names in SHIPPED_LABELS, and those are written above.
     */
    const shippedLabelsUrl = (src, language) => {
        const set = shippedLabelsFor(language);
        if (!set || !cdnServing(src)) return null;
        try {
            return new URL('../labels/' + set + '.js', String(src)).href;
        } catch (e) {
            return null;
        }
    };

    /**
     * WHICH LABEL FILE THIS PAGE LOADS, if any -- the whole rule in one place,
     * because the rule is an order and an order written across two files is an
     * order that gets read wrong.
     *
     * A file DECLARED on the tag wins, always, including over a language this
     * package does ship: data-labels is how somebody OVERRIDES, and a site that
     * has said what its panel says must not be contradicted by its own lang
     * attribute. It is also the only way to load a language nobody ships.
     */
    const labelsFileFor = (declared, src, language) =>
        declared || shippedLabelsUrl(src, language);

    /* ==== 85-pages.js ==== */

    /* -- 19 ter. The page changes, the document does not --------------------
       Everything in this client was written for one page per document: the path
       was read at boot, the host element was appended to the body once, and
       nothing looked again. Two families of sites break that, in two different
       ways, and both are common enough to be the default of whole frameworks:

         THE ADDRESS CHANGES, THE BODY STAYS -- Next.js, Nuxt, Vue Router,
         SvelteKit, Inertia. history.pushState, replaceState, the back button. The
         tool stayed, with the first page's notes, on every page after it.

         THE BODY IS REPLACED -- Turbo, Astro's ClientRouter, htmx's hx-boost,
         Livewire's wire:navigate. The host element went away with the old body,
         and a tag sitting inside the body was executed again and built a second
         tool.

       WHAT COUNTS AS ANOTHER PAGE IS THE PATH, AND ONLY THE PATH: it is what the
       page index is computed from (20-crypto), so it is the only change that can
       move a note. A body swapped under the same address is the same page -- the
       anchoring already degrades an element that is gone into an orphan, and
       takes it back when it returns (50-anchors). A query string or a fragment
       that changes is the same page too, for the same reason.

       A DOCUMENT THAT DECLARES ITS PAGE (data-page) NEVER CHANGES PAGE: pagePath()
       answers the declared one whatever the address does, so every sign of
       navigation below compares it with itself and does nothing. That is the
       declaration being kept, not a navigation being missed.

       NOTHING HERE TOUCHES THE DERIVATION. pagePath() and indexOfPath() are
       called exactly as the boot calls them; what changed is how often. */

    /* -- The slot on the document -------------------------------------------
       Declared in 00-preamble, which is the first reader of it: a second copy has
       to find it before doing anything at all. Written here, by the copy that
       stays. Everything below takes the document and the window as parameters so
       that client/tools/check.mjs can hand it plain objects. */

    const slotOf = (doc) => {
        if (!doc[INSTANCE_SLOT]) doc[INSTANCE_SLOT] = { copy: null, listening: false };
        return doc[INSTANCE_SLOT];
    };

    /** Takes the document for `copy`. False when another copy already holds it. */
    const claimDocument = (doc, copy) => {
        const slot = slotOf(doc);
        if (slot.copy && slot.copy !== copy) return false;
        slot.copy = copy;
        return true;
    };

    /* Given back ONLY by a copy handing over to a newer version (80-upgrade). A
       copy that went silent keeps the slot, and that is deliberate: silent is
       still this document's answer, and a re-executed tag that booted again would
       ask the same server the same question at every navigation. So does a copy
       standing down outside its data-path: see NO TAKEOVER in 00-preamble.

       AND WHAT IT WAS CONFIGURED WITH IS REMEMBERED. The newer version arrives
       under another address, so the old tag executed again by a router no longer
       matches the copy holding the document. Without this record it would read
       as another configuration: warned about as a second tool, or -- during the
       fetch, with nobody holding the slot -- booting and handing over a second
       time. */
    const releaseDocument = (doc, copy) => {
        const slot = slotOf(doc);
        if (slot.copy !== copy) return;
        slot.copy = null;
        if (!slot.handedOver) slot.handedOver = [];
        slot.handedOver.push(copy.identity);
    };

    /**
     * Hears every change of address, ONCE PER DOCUMENT, and forwards it to
     * whichever copy holds the slot at that moment.
     *
     * ONCE, because a copy that hands over to a newer version cannot take a
     * wrapper back off history -- the site may have wrapped it again since -- and
     * the newer copy wrapping on top would announce every navigation twice. The
     * listeners installed here never belong to a copy: they read the slot when
     * they fire.
     *
     * THE NAVIGATION API WHERE THERE IS ONE. `currententrychange` fires for
     * pushState, replaceState and a traversal alike, and it costs the site
     * nothing. history is only wrapped where that API is missing, since wrapping
     * a method of somebody else's page is the more intrusive of the two. popstate
     * is heard in both cases: it is free, and the path comparison makes a second
     * announcement of the same change a no-op.
     *
     * @returns {boolean} whether this call installed anything
     */
    const listenForPages = (win, doc) => {
        const slot = slotOf(doc);
        if (slot.listening) return false;
        slot.listening = true;

        const tell = () => {
            if (slot.copy) slot.copy.recheck();
        };

        win.addEventListener('popstate', tell);

        const nav = win.navigation;
        if (nav && typeof nav.addEventListener === 'function') {
            nav.addEventListener('currententrychange', tell);
            return true;
        }

        /* A LIMIT, SAID HERE BECAUSE THIS IS WHERE IT COMES FROM. A router that
           kept its own reference to history.pushState before this tag loaded --
           `const push = history.pushState.bind(history)` at module load is a
           common way to write one -- calls that reference and never the wrapper
           below. Its navigations are not heard through history: only through
           popstate, a re-executed tag, a swapped body, or the Navigation API where
           the browser has it. Nothing a script loaded later can do reaches a
           reference taken earlier, and loading first is not this tag's to
           decide. */
        const history = win.history;
        ['pushState', 'replaceState'].forEach((name) => {
            const original = history && history[name];
            if (typeof original !== 'function') return;
            const wrapper = function () {
                // The site's call first, untouched, and its exception with it: a
                // refused URL is the site's to hear about, and a navigation that
                // did not happen is not one to follow.
                const result = original.apply(this, arguments);
                /* THE ONE try IN THIS SECTION, AND IT IS NOT A HABIT. This line
                   runs INSIDE the site's own call to pushState, in its router, in
                   the middle of its render. Anything thrown here would break the
                   site's navigation -- which is the one failure this tool may
                   never cause. A listener that throws only reaches the console;
                   this does not have that luxury. */
                try {
                    tell();
                } catch (e) {
                    /* The page moved on without us: the next sign of navigation
                       compares the path again. */
                }
                return result;
            };
            /* A HISTORY THE SITE FROZE. Object.freeze(History.prototype) -- a
               hardening script does it -- makes this assignment throw, since the
               bundle is strict, and it threw before the boot had started: the
               tool never appeared, on a page that had done nothing wrong. It is
               not worked around with defineProperty on the instance either: a
               site that froze its history has said it is not to be wrapped. This
               copy boots without hearing pushState, and hears the rest. */
            try {
                history[name] = wrapper;
            } catch (e) {
                /* Refused: the site's history stays exactly as the site froze it. */
            }
        });
        return true;
    };

    /**
     * WHAT A CHANGE OF ADDRESS ASKS OF THIS COPY -- the whole decision, with no
     * DOM in it, so it is checked rather than described.
     *
     *   none    nothing to do: same path, or a copy that must not move
     *   note    out of scope and already standing down there: remember the path
     *   leave   the path left the declared prefix: take everything down
     *   enter   the path came back into it: boot, as a full load of it would
     *   follow  another page for a running tool: its index, its notes
     *   wait    another page, but the tool is not in its normal shape -- a boot
     *           under way, a key being asked for, a silence. Nothing is recorded,
     *           so the boot looks again when it lands (proceed, 90-boot).
     *
     * `frozen` is a configuration that was refused, or a copy that has handed
     * over: neither depends on the page, and neither may act on one.
     */
    const pageStep = (s) => {
        if (s.frozen) return 'none';
        if (s.path === s.known) return 'none';
        if (!s.inScope) return s.outOfScope ? 'note' : 'leave';
        if (s.outOfScope) return 'enter';
        return s.running ? 'follow' : 'wait';
    };

    /**
     * WHETHER AN ANSWER STILL BELONGS TO THE BOOT THAT ASKED FOR IT.
     *
     * A boot is a derivation, a request and a label file, and the reader can
     * leave the declared prefix and come back into it before it lands. Coming
     * back starts a second boot (pageStep: enter) while the first is still on
     * the network, and the first one's list, applied, is page A's notes opened
     * with page B's index: every one of them "unreadable". So each boot carries
     * the number it was started under (`run`, against bootRun in 30-state) and
     * the index it asked with, and an answer that lands under another of either
     * is dropped whole. `index` undefined is a step taken before there is one.
     */
    const bootIsStale = (s) => s.run !== s.current
        || (s.index !== undefined && s.index !== s.pageIndex);

    /* -- What the running copy does about it --------------------------------- */

    /** Everything that belongs to ONE page and to no other. The key, the project
        totals and the side of the panel are not in it: they belong to the
        project and to the browser, and a navigation changes neither. */
    const forgetPage = () => {
        notes = [];
        anchored = [];
        orphans = [];
        historyOpen = false;
        currentFailure = null;
        skipped = { newer: 0, unreadable: 0, unknown: 0 };
    };

    /**
     * Another page, and the tool is running: the notes of this one, from now.
     *
     * THE PANEL STAYS OPEN IF IT WAS. In annotation mode every click on the page
     * is captured, so a navigation that happens then is the back button or the
     * site's own doing -- and a reviewer who pressed Back while reading the list
     * wants the list of where they landed, not to have the tool closed on them.
     *
     * WHAT DOES NOT SURVIVE is whatever was aimed at the page that left: the
     * window of a note, the form half written, the outline. The element they
     * point at is gone, and a note sent from that form now would be filed under
     * the NEW page's index -- a note on the wrong page, which is worse than a
     * note not written.
     *
     * THE OLD NOTES GO BEFORE THE NEW ONES ARRIVE. The panel is redrawn empty at
     * once, and PAGE_INDEX is cleared until the new one is computed: a reload
     * started in that gap (entering the mode, a reply landing) asks for nothing
     * rather than for the page that left, and one already in flight is discarded
     * when it lands (reload, 90-boot).
     */
    const changePage = () => {
        const path = PAGE_PATH;
        const derived = keys;
        closePop();
        closeForm();
        hideHighlight();
        hovered = null;
        forgetPage();
        PAGE_INDEX = '';
        redraw();
        return indexOfPath(derived.indexKey, path).then((index) => {
            // Moved again meanwhile, or the key was forgotten or replaced: the
            // later change owns the page now.
            if (path !== PAGE_PATH || keys !== derived) return null;
            PAGE_INDEX = index;
            return reload();
        });
    };

    /** Out of the declared prefix: exactly what a full load of that page shows,
        which is nothing. The key stays: coming back must not ask for it. */
    const stepAside = () => {
        // A boot still on the network belongs to the page that left (bootIsStale).
        bootRun += 1;
        withdraw();
        forgetPage();
        PAGE_INDEX = '';
        outOfScope = true;
    };

    /** Compares the address with the page this copy is on, and acts. */
    const followPage = () => {
        const path = pagePath();
        const step = pageStep({
            frozen: !!CONFIG_FAILURE || handingOver,
            path: path,
            known: PAGE_PATH,
            inScope: inScope(),
            outOfScope: outOfScope,
            running: !!(keys && ui)
        });
        if (step === 'none' || step === 'wait') return step;
        PAGE_PATH = path;
        if (step === 'leave') stepAside();
        else if (step === 'enter') start();
        else if (step === 'follow') changePage();
        return step;
    };

    /* -- The host element, kept in the document ------------------------------
       The host is a child of <body>, and a body that is replaced -- or emptied and
       refilled -- takes it along. It is PUT BACK rather than moved somewhere a
       swap cannot reach: its shadow root, its stylesheet and its listeners are
       all intact on the detached element, so reattaching it is the whole repair,
       and the one element the site receives stays where it always was.

       WATCHED ON TWO NODES, NEITHER OF THEM IN DEPTH. <html>'s children, which is
       where a body is swapped whole; the body's own children, which is where one
       is emptied. childList without subtree: the callback runs for a change at
       those two levels and for nothing else the page does, however busy. */

    let hostWatch = null;
    let watchedBody = null;

    /* HOW OFTEN THE HOST IS PUT BACK, AND WHEN THAT STOPS.

       A site can remove, on purpose, every child of <body> it does not know --
       a MutationObserver of its own, a "clean the DOM" script. Each removal is a
       mutation this copy answers by putting the host back, and each putting back
       is a mutation the site answers by removing it. Both callbacks are
       microtasks: the browser never gets to paint or to take a click again, and
       the page is frozen. Unbounded, this repair is the one failure the tool may
       never cause.

       So what is COUNTED is the ping-pong itself: a host found removed less than
       CONTESTED_WITHIN milliseconds after it was put back. REATTACH_LIMIT of
       those IN A ROW is somebody removing the element on purpose, and the tool
       then stops, takes everything it holds down with it, and says so once: an
       element that vanishes with nothing said is the failure nobody finds.

       NOT A NUMBER OF SWAPS PER WINDOW, which is what this was, and it switched
       the tool off on a site doing nothing wrong. Turbo visiting a page it has
       cached swaps the body twice -- the preview, then the response -- so five
       quick pagination clicks, or ten presses on Back, spent a budget of ten in
       two seconds. Those two swaps can land within a few milliseconds of each
       other, but the next navigation waits for a person: any removal later than
       CONTESTED_WITHIN starts the count again. A loop that removes the element
       more slowly than that is not refused, and does not need to be: the browser
       paints and takes clicks between two of its rounds. */
    const REATTACH_LIMIT = 10;
    const CONTESTED_WITHIN = 100;
    const reattached = { at: -Infinity, contested: 0 };
    let reattachRefusalSaid = false;

    /** Records one putting back at `now` in `record`. False when REATTACH_LIMIT
        removals in a row each came within CONTESTED_WITHIN of the putting back
        before it. */
    const reattachAllowed = (record, now) => {
        record.contested = now - record.at < CONTESTED_WITHIN ? record.contested + 1 : 0;
        if (record.contested >= REATTACH_LIMIT) return false;
        record.at = now;
        return true;
    };

    const watchFrame = () => {
        hostWatch.disconnect();
        watchedBody = document.body;
        hostWatch.observe(document.documentElement, { childList: true });
        if (watchedBody) hostWatch.observe(watchedBody, { childList: true });
    };

    /* A mutation is a sign the page may have changed: the same question a
       re-executed tag or a history change asks, answered in the same place. */
    const watchHost = () => {
        if (hostWatch || typeof MutationObserver !== 'function') return;
        hostWatch = new MutationObserver(() => recheck());
        watchFrame();
    };

    const unwatchHost = () => {
        if (hostWatch) hostWatch.disconnect();
        hostWatch = null;
        watchedBody = null;
    };

    const keepHostAttached = () => {
        const body = document.body;
        if (!body) return;
        const swapped = !!hostWatch && watchedBody !== body;
        if (swapped) {
            watchFrame();
            /* ANNOTATION MODE WATCHES THE BODY IN DEPTH (enterMode), and the one
               it watches has just left the document: it would never raise
               domDirty again. It moves to the body that is there, and the
               anchoring is redone once, since every element it held is gone. */
            if (observer) {
                observer.disconnect();
                observer.observe(body, { childList: true, subtree: true });
                domDirty = true;
            }
        }
        if (!host) return;
        const detached = !host.isConnected;
        if (!detached && !swapped) return;

        /* COPIES OF THE HOST THAT ARE NOT THE HOST. Turbo keeps a snapshot of
           every page it leaves as body.cloneNode(true), and htmx keeps its history
           as the body's markup: both put back, on Back, a body carrying an
           <annotepage-notes> with the inline style and without the shadow root --
           a full-screen element with nothing in it. Removed, because it is ours;
           and only when it has no shadow root, because one that has is a tool,
           and not this copy's to remove. */
        const found = document.querySelectorAll('annotepage-notes');
        for (let i = 0; i < found.length; i += 1) {
            if (found[i] !== host && !found[i].shadowRoot) found[i].remove();
        }
        if (!detached) return;
        /* DOCKED (container option): the host belongs INSIDE the page's element,
           not on the body. While that element is here, the host goes back into it;
           once the page has taken its own element away, there is nowhere of ours to
           put the host back -- the page owns that element's life, and pinning the
           panel to the body instead would be worse than letting it go with it. */
        if (dockEl && !dockEl.isConnected) return;
        if (!reattachAllowed(reattached, Date.now())) {
            /* THE BOOT UNDER WAY ENDS HERE TOO. The ping-pong runs in microtasks,
               so it can spend the budget while a label file is still on the
               network -- and that boot, landing, would build its interface into
               the shadow root withdraw() has just dropped: a TypeError in the
               site's error tracker. Raising the run makes every later turn of
               it a stale one (bootIsStale), which is how stepAside stops a boot
               as well. */
            bootRun += 1;
            withdraw();
            if (!reattachRefusalSaid) {
                reattachRefusalSaid = true;
                complain('something on this page removes the element this client draws in '
                    + '(<annotepage-notes>) each time it is put back. It was put back '
                    + REATTACH_LIMIT + ' times in a row, each removed again within '
                    + CONTESTED_WITHIN + ' ms, and the tool has stopped rather than freeze '
                    + 'the page. Whatever removes unknown children of <body> has to leave '
                    + 'that element alone.');
            }
            return;
        }
        (dockEl || body).appendChild(host);
    };

    /**
     * THE ONE ANSWER to every sign that the page may have changed: a history
     * entry, a traversal, a body swapped, a tag executed again. Each of them asks
     * both questions, since none of them says which one it is about: Turbo swaps
     * the body AND pushes a history entry, and a re-executed tag says nothing at
     * all about which.
     */
    function recheck() {
        keepHostAttached();
        followPage();
    }

    /* ==== 90-boot.js ==== */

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
}());
