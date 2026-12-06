# 2026-12-06 — configure() / destroy() pour les applications d'une seule page (passe 1, couverture de tests)

**Relu :** la couverture de tests de la passe 1 — `box.annotepage.configure({ page, version })` et `box.annotepage.destroy()` posés sur l'élément que l'outil crée, dans tous les modes. `key` et `frame` sont refusés pour l'instant (passe 2).

**Relecteurs :** Thomas (sécurité et données), Yann (API/MCP), Paul (simplicité), Victor (rétrocompatibilité).

## Thomas — sécurité et données

1. **[9/10]** `destroy()` est une réinitialisation : il faut vérifier qu'une liste **déjà partie sur le réseau** quand il est appelé ne vienne pas redessiner après coup (écriture tardive sur un outil éteint). → **Décision : appliquée.** Un test lance une liste, appelle `destroy()`, puis fait atterrir la réponse : rien n'est redessiné (le panneau est tombé, `redraw` ne fait rien sans `ui`).
2. **[8/10]** `configure({ version })` promettait « la note résolue-en-N passe dans l'historique dès que la version atteint N, sans recharger » : le test doit prouver que le **redessin a bien lieu** (la relecture en direct), pas seulement que l'étiquette a changé. → **Décision : appliquée.** Le test vérifie maintenant que `redraw` s'exécute et que rien n'est redemandé au réseau.
3. **[7/10]** `configure({ page })` doit jeter les notes de l'ancienne page avant celles de la nouvelle. → **Vérifié :** test déjà présent (`notes` vidé, index recalculé) — c'est le chemin de `changePage`, le même que la navigation.

## Yann — API

1. **[8/10]** Une entrée invalide doit être refusée **clairement**, pas appliquée à moitié. `key`/`frame` sont refusés ; une `page` malformée doit l'être aussi, sans rien changer. → **Décision : appliquée.** Un test vérifie que `configure({ page: '../x' })` est rejeté et que l'état ne bouge pas.
2. **[7/10]** `configure()` rend une promesse qu'on peut attendre (la nouvelle liste). → **Vérifié :** les tests `page` attendent cette promesse jusqu'au bout.

## Paul — simplicité

1. **[10/10]** Aucun second moteur : `configure` réutilise `changePage` (page), `redraw` (version) et `destroy` réutilise `withdraw`. Rien de neuf à maintenir en double. ✔

## Victor — rétrocompatibilité

1. **[10/10]** Sans appel à `configure`/`destroy`, le comportement est identique : toutes les anciennes vérifications passent sans changement.
2. **[8/10]** La poignée est désormais posée sur l'élément de l'outil dans **tous** les modes (avant : seulement en mode conteneur). Un site flottant existant n'interroge pas cet élément : rien ne change pour lui ; les épreuves navigateur (frame, navigation) couvrent les vrais modes.

## Bilan

Passe 1 : `destroy()` et `configure({ page, version })`, poignée dans tous les modes, 12 → 15 tests unitaires. `key` et `frame` (une autre clé, une autre iframe — identité, dérivation, pont) refusés proprement, à faire en passe 2. Tests et code client seulement ; aucune publication.
