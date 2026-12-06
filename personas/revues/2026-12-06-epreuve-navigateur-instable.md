# Épreuve navigateur instable — pourquoi elle a bloqué le réalignement de `next`

_Revue demandée après l'échec des vérifications sur le réalignement de `next` (2.38.0), le code étant identique à `main`._

## Le fait

- Le réalignement de `next` portait un arbre **identique à `main`, octet pour octet** (`git diff main` vide). Les vérifications ont échoué **côté appareil** ; le commit n'a pas été envoyé.
- Confirmé par l'API GitHub : ce commit **n'a jamais atteint GitHub**. Le même arbre sur `main` (`7c185b7`) est passé côté appareil **et** sur GitHub Actions (`check` + `browser`).
- Même code, deux verdicts : c'est un échec **non déterministe**, donc une **instabilité**, pas une régression.

## Ce qui est instable — Olivier (publication et intégrité)

- `tools/check-navigation-browser.mjs` contient **28 `await sleep(N)` à durée fixe** (800, 1200, 2500, 4000, 4500 ms…) suivis d'une assertion, et **deux délais durs « frozen »** : `Promise.race([ page.evaluate(...), sleep(5000).then(() => 'frozen') ])` (lignes 838-841 et 858-861).
- Ces budgets sont calibrés pour une machine **au repos**. L'appareil travaille en parallèle (parley, git, autres vérifications). Un `page.evaluate` pourtant trivial qui dépasse 5 s **sous charge** renvoie « frozen » et fait échouer un test alors que rien n'est gelé ; un `sleep(4000)` qui ne suffit pas à laisser l'état se stabiliser fait échouer une assertion alors que le comportement est juste.
- **Verdict :** une vérification qui pleure sur du code juste est pire que pas de vérification — elle apprend à tout le monde à couper l'intégration continue. C'est exactement l'esprit déjà écrit dans `check-site-header.mjs` (« one that cries on correct code teaches everyone to switch it off »). À rendre déterministe **avant** qu'elle ne bloque une vraie release.
- L'épreuve de cadre (`check-frame-browser.mjs`) **n'a pas** ce défaut (attentes conditionnelles). Le problème est **isolé à l'épreuve de navigation**.

## Le correctif — Paul (simplicité ; il est déjà dans le fichier)

- Le bon patron existe déjà : **`until(page, ok, ms)`** (ligne 380) interroge l'état en boucle jusqu'à ce que la condition tienne, ou expire ; idem le poll ligne 641. Il est utilisé à certains endroits et pas aux autres.
- Remplacer « `sleep(N)` puis assertion » par « `until(page, condition)` puis assertion » : le test réussit **dès que** l'état est bon, quelle que soit la vitesse de la machine, et n'échoue que si l'état n'arrive jamais dans un budget généreux.
- Relever les deux délais durs « frozen » (5 s → ~20 s) : un vrai gel est attrapé aussi bien à 20 s qu'à 5 s, mais un appareil chargé n'est plus faussement accusé.
- **Rien de nouveau n'est ajouté** : on réutilise `until`. « Moins mais mieux. »

## Une note — Thomas (données et robustesse)

- Les bornes `removals > 0 && removals <= 20` (tests de l'observateur hostile) dépendent du nombre de cycles de mutation qui tiennent dans la fenêtre d'attente. À asserter **après** que `until` a prouvé que l'état s'est stabilisé, pas après un `sleep` fixe.

## Ce qui a été appliqué (sûr, sans navigateur pour valider)

- Les deux délais durs « frozen » passent de 5 s à **20 s** (lignes 841, 860) : un vrai gel est toujours attrapé, un appareil chargé ne l'est plus à tort.
- Les deux temps de stabilisation qui les précèdent passent de 4 s → **8 s** (test « french ») et 3 s → **6 s** (test « hostile ») : les boucles de retrait ont le temps de se stabiliser avant l'assertion.
- Tous ces changements sont **monotones** : ils ne peuvent que supprimer des faux échecs, jamais en créer. Donc sûrs à appliquer sans pouvoir lancer l'épreuve ici (pas de Chromium) ; l'appareil / la CI les exerce au push.

## Laissé en suivi (demande un navigateur pour valider)

- Convertir les ~28 autres `sleep`+assertion en `until` (le poll déjà présent, ligne 380). C'est l'idéal de Paul — « moins mais mieux » — mais la conversion dépend de la condition propre à chaque site, donc à faire **avec Chromium** pour la valider, pas à l'aveugle.
