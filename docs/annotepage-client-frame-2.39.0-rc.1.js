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

    /* ==== 05-hands-preamble.js ==== */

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
       file a note the full tool anchors one way and the frame tool another. */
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

    /* ==== 59-hands-boot.js ==== */

    /* ============================================================================
       59-hands-boot.js -- THE HANDS' BOOT (frame build only).

       Loaded inside the sandboxed iframe. It builds the overlay in this document,
       opens the one bridge to the parent (the head), and tells the head it is here.
       It asks no server and reads no key: a sealed iframe can do neither, and it is
       the head, in the host page, that holds them.
       ============================================================================ */

    /* What the head can ask of the hands. Registered once; dormant until the head
       speaks. Each handler is a page operation the hands already know how to do --
       the same functions the full tool calls locally. */
    const wireHands = () => {
        /* Turn pointing ON, with the zone the host page declared (the hands have no
           config of their own; the zone travels with the command). The judged zone
           is reset so it is re-read against what just arrived. */
        onBridge('pick:on', (zone) => {
            handsZone = zone || null;
            zoneJudged = null;
            zoneMissingSaid = false;
            handsEnter();
        });

        onBridge('pick:off', () => handsLeave());

        /* The head switched away -- configure({ frame }) pointed it at another
           iframe -- and THIS one was kept in the page. Leave no trace: stop pointing
           (handsLeave takes down every listener and empties the badges) and drop the
           notes. If the host removed the iframe instead, this never runs: the
           message reached a window that is gone. */
        onBridge('stop', () => { notes = []; handsLeave(); });

        /* The note dataset: the hands hold it as their `notes`, anchor it to the
           live page, draw the badges, and report which ones they could not place so
           the head's panel can list them (reportAnchored). */
        onBridge('markers', (data) => {
            notes = (data && data.items) || [];
            anchor();
            drawMarkers();
            reportAnchored();
        });

        /* Scroll an element into view and flash it -- the panel row's "find on page"
           in the full tool, here driven from the head. */
        onBridge('show', (data) => {
            const id = data && data.id;
            let found = null;
            for (let i = 0; i < notes.length; i += 1) {
                if (notes[i].id === id) found = notes[i];
            }
            if (found) showElement(found);
        });
    };

    const bootHands = () => {
        buildHost();
        buildUi();
        wireHands();
        /* The parent is the only window that can reach a sealed iframe; the hands
           pin to it (bridgeConnect) and also accept it as it first speaks
           (bridgeStart with no expected peer, 55-bridge). */
        bridgeConnect(window.parent === window ? null : window.parent);
        bridgeStart();
        /* We are up. A reload of the iframe runs this again; the head's `ready`
           handler catches the new hands up with pick:on + the markers. */
        bridgeSend('ready');
    };

    if (document.body) {
        bootHands();
    } else {
        document.addEventListener('DOMContentLoaded', bootHands);
    }
}());
