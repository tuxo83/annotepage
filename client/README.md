# annotepage-client

> ### The documentation is [annotepage.com](https://annotepage.com)
> [How you use it](https://annotepage.com/how-to-use-it.html) &nbsp;·&nbsp; [Every way to install it](https://annotepage.com/how-to-install-it.html) &nbsp;·&nbsp; [Questions people ask](https://annotepage.com/questions.html)
>
> **This file is the package's own contract. What annotepage is, and the tag that loads it, are on the site and are not repeated here.**

The annotation layer of annotepage: one file, one `<script>` tag, no
dependency, no bundler, no stylesheet of its own.

`npm install annotepage-client` gives you `dist/annotepage.js` — the file the
tag loads, byte for byte — and `labels/fr.json`.
**[The install page](https://annotepage.com/how-to-install-it.html) builds the
tag**, with your address, your key and the digest for the version you take.

## The tag has to stay a classic script tag

The tool reads its own attributes through `document.currentScript`, which is
`null` inside a module — and just as null once a “combine JS” option, an asset
pipeline or a bundler has concatenated this file with others. There is then no
tag to read: the client writes one line in the console and stands down, having
drawn nothing and sent nothing.

## Declaring the settings without a tag

For those pages, the same settings go in one object, declared **before** the
client is loaded:

```html
<script>
  window.annotepageConfig = {
    server: 'https://example.com/annotepage/api.php',
    key: '<43 characters>'
  };
</script>
```

The names are the ones in the table below, without `data-`. Three differences,
each of them deliberate:

- **`server` is required here.** On a tag, a client served by the site itself
  falls back on `../api.php` *relative to its own file*; with no tag there is
  no file address to deduce one from, and an address guessed wrong sends the
  remarks nowhere at all. Missing, it is refused and said.
- **`setup` is a value**, `true` or `false`, where the attribute is presence.
- **`domains`** takes an array as well as the comma-separated string.

A page may carry both. They must then say the same thing: every setting the
object writes has to be written on the tag, with the same value. Anything else
is refused and named — nothing sent, nothing decrypted, no winner picked, for
the same reason a tag whose key and id disagree is refused. The tag is the
standard way and stays the one the install page hands out;
[the question this answers](https://annotepage.com/questions.html#config) is on
the site.

## The attributes

| Attribute | What it declares |
|---|---|
| `data-server` | the address of `api.php`, the annotepage server. Required as soon as the client comes from a CDN — served from your own origin, one directory above, it falls back to `../api.php` relative to its own `src` |
| `data-key` | **the key itself**, 43 characters. The project is then **public**: the tool derives the id from it and starts, asking nothing |
| `data-project` | the project id, 22 characters. The project is then **confidential**: the key is asked for once per browser. Without either attribute the tool does nothing |
| `data-setup` | opens the setup screen, which creates the project and shows the key once. Remove it afterwards |
| `data-mode` | `encrypted` (default) or `plain` |
| `data-path` | path prefix: which pages belong to the project. `/fr/` does not annotate `/en/`. One tool runs per page: several projects on one site means each page loads only its own tag |
| `data-zone` | a CSS selector list, `.article, main .content`: in annotation mode a remark can only be written on an element inside one of the matching elements, which are outlined, and a click elsewhere says so. Notes already written outside stay listed. A selector that does not parse, or matches nothing on the page, leaves nothing to annotate and says so in the console. It is guidance for reviewers, not a security boundary: the server never sees an element, and a hand-made client writes wherever it likes |
| `data-page` | the page this document is, written as a path: `/reviews/budget.html`. For a file that is **sent rather than served** — opened from a different directory by everyone who receives it, so each of them would otherwise be alone on a page of their own. With it, every copy shares one set of notes, and a copy declared with the path of a page that is online shares that page's. A single leading slash, no space, no `..`, 300 characters at most; anything else is refused and said. On one document only, never in a template shared by a site: it would make every page the same page |
| `data-domains` | origins of the project, separated by commas |
| `data-version` | the version really being served, as the site names it |
| `data-environment` | the name of the environment, written into the note as it stands |
| `data-labels` | a label file belonging to the site, resolved against the document |
| `data-author` | the reviewer's name: the tool signs with it and never asks for one. Without it, the name is asked for once and remembered. The object's `author` is the same |
| `data-container` | a CSS selector for an element to draw the panel **inside**, instead of floating it over the page; the host then opens and closes annotation mode itself. The object may pass the element itself. See **Embedding it in an application** |
| `data-publicnotice` | `off` silences the "this project is public" warning the panel shows when the key is in the page (`data-key`). Off hides only that one badge — the `plain` and `secure` badges are untouched — for a host that gates the page behind its own login, where "the key is in the page" is not the alarm it is on an open page. Any other value, or no attribute, shows it exactly as before |

`data-version` earns its place: when a note is resolved, the tool compares the
version of the fix with this one to tell "resolved and online" — which folds
into the history — from "resolved, not deployed yet" — which stays in front of
the reviewer, because the defect is still on their screen. Missing: the fix is
taken as not deployed and the note stays visible.

## Embedding it in an application

Four options let the tool sit inside a component you already have, rather than
float over a whole page. Each is **off by default**: without it, the tool
behaves exactly as it does today — same tag, same attributes, same format.

- **`author`** — the signature, given once by the host (`data-author`, or
  `author` in the object). The "your name" field is then never shown and every
  remark and reply is signed with this name. Left out, the name is asked for and
  remembered, as before.
- **`container`** — where the panel is drawn: a CSS selector (`data-container`,
  or `container`), or — in the object only — the **element itself**. The panel
  fills that element instead of floating, and there is **no floating button**:
  the host opens and closes annotation mode. When the tool is ready it sets a
  small controller on the element and raises a `ready` event on it:

  ```js
  const box = document.querySelector('#remarks');
  box.addEventListener('annotepage:ready', () => {
    myButton.onclick = () => box.annotepage.toggle();
  });
  ```

  `box.annotepage` carries `open()`, `close()`, `toggle()` and `isOpen`.
- **`frame`** — an `<iframe>` (object only) whose page is annotated instead of
  this one. The iframe is sealed (`sandbox="allow-scripts"`, without
  `allow-same-origin`): it reaches no network and no storage, and the host
  cannot touch its DOM. The page inside it loads the small companion
  `dist/annotepage-frame.js`, which does only the pointing, the numbers and the
  scrolling; this client, in the host page, holds the panel (drawn in
  `container`) and talks to the server. The two speak by `postMessage`, each
  message namespaced and checked by source. The page path (the blind index)
  comes from the `page` option on the host side, never from the iframe's URL.
- **`onChange`** — a function (object only), called when a remark is **added,
  resolved or reopened**, with `{ type, id, title, open, total }`. The tool
  notifies nothing else; without it, nothing happens.

`frame` and `onChange` carry a live value — an element, a function — that a
`data-` attribute cannot hold, so they live in `window.annotepageConfig` alone,
never on a tag. They are page wiring, not a statement about which project runs
here, so they take no part in the "one tool per page" rule.

## Translating it

Every text is in `src/15-labels.js`, a flat object, in English. Replace what
you like without touching the code:

```html
<script>window.Annotepage = { labels: { 'button.open': 'Annoter la page' } };</script>
```

before the tag, or a file of your own declared on it with `data-labels`. A
missing label falls back on English, so a partial translation is usable.

A complete French set ships in the package, and **a French page gets it without
declaring anything**. A tag served by one of the CDNs above, on a page that says
`<html lang="fr">` — `fr-CA` and every other region included — loads
`labels/fr.js` from beside the client, at the version or the range that tag
pinned. Any other language stays English **and fetches nothing**: asking for a
file this package has never published would put a 404 in the console of every
page of the site.

Two cases deduce nothing, on purpose, and `data-labels` is the answer to both: a
copy of the client served by your own site, whose neighbouring files are yours to
arrange and not ours to guess, and a client configured by `window.annotepageConfig`
with no tag at all — there is no file address to deduce one from, the same reason
`server` is required there.

```html
data-labels="https://cdn.jsdelivr.net/npm/annotepage-client@2/labels/fr.js"
```

A declared file wins over the page's language — it is how you force one, or ship
a language nobody else does — and labels your page set before the tag win over
both. The same set, as JSON, is `labels/fr.json`.

The **browser's** language is never consulted, anywhere. Two people in front of
one screen share the page and not the browser, and a panel that differed between
them would leave neither able to tell the other what to click.

## What it does not touch

No cookie, no analytics, no third-party request. The interface lives in a
shadow root, so no rule of the site can reach it and no rule of the tool can
reach the site. Outside annotation mode the page is exactly the site's.

## Licence

MIT. Source: [github.com/tuxo83/annotepage](https://github.com/tuxo83/annotepage),
where [`FORMAT.md`](https://github.com/tuxo83/annotepage/blob/main/FORMAT.md)
specifies the envelope, the derivations and the export.
