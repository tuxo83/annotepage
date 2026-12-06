# 2026-12-06 — Étanchéité entre projets (couverture de tests)

**Relu :** la couverture de tests de l'isolement entre projets — un serveur ne sert que les projets qu'il déclare — dans les deux serveurs (PHP, Node).

**Relecteurs :** Thomas (sécurité et données), Victor (rétrocompatibilité).

## Thomas — sécurité et données

1. **[9/10]** Seul `list` était testé pour un projet non déclaré ; `add`, `resolve`, `title` et l'export texte pouvaient régresser sans qu'un test le voie. → **Décision : appliquée.** Quatre tests Node ajoutés : chacune de ces actions refuse en 404 « Project unknown to this server ».
2. **[8/10]** La garantie doit tenir des DEUX côtés (PHP et Node), sinon les serveurs dérivent. Le PHP ne tourne pas dans les tests ici (mbstring manquant), mais sa source peut être verrouillée. → **Décision : appliquée.** Un test de parité vérifie que `api.php` refuse le projet non déclaré **avant** de distribuer l'action.
3. **[7/10]** Le refus ne doit rien révéler de plus que ce que l'identifiant (un jeton porteur) implique déjà. → **Vérifié, rien à faire :** même message, même code 404, pour toutes les actions non-`list` ; le chemin de refus est unique.

## Victor — rétrocompatibilité

1. **[10/10]** Les tests ne touchent aucun code de production : ils figent le comportement existant. ✔
2. **[8/10]** `diagnostic` doit continuer à répondre même pour un projet inconnu (c'est la page qu'on consulte quand rien n'est configuré) ; un changement futur ne doit pas la ranger par projet. → **Décision : appliquée.** Un test fige ce comportement.

## Bilan

Six actions couvertes pour le cas « projet non déclaré » : `list` (déjà là), `add`, `resolve`, `title`, `text` ; plus `diagnostic`, qui ignore le projet exprès. Tests seulement — aucune modification de code de production, aucune publication.
