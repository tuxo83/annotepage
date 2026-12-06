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
