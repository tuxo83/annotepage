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
