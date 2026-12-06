# 2026-12-06 — configure() passe 2 : autre projet, autre iframe, reconnexion (couverture de tests)

**Relu :** la passe 2 — `configure({ key })` (autre projet), `configure({ frame })` (autre iframe), la reconnexion automatique quand une iframe recharge sa page, et l'arrêt propre de l'ancienne iframe. Toujours : rien ne change sans appel.

**Relecteurs :** Thomas (sécurité et données), Victor (rétrocompatibilité), Yann (API), Paul (simplicité).

## Thomas — sécurité et données

1. **[9/10]** Changer de clé est un changement d'identité : les notes déchiffrées avec l'ANCIENNE clé ne doivent pas rester à l'écran sous la nouvelle. → **Décision : appliquée.** Le rebranchement vide les clés, le `keyText` et les notes avant de redériver ; un test vérifie qu'elles sont tombées avant que la nouvelle liste arrive, et que l'outil se pose ensuite sur les notes du nouveau projet.
2. **[8/10]** L'identifiant du nouveau projet doit être DÉRIVÉ de la clé, jamais traîné depuis l'ancien. → **Décision : appliquée.** Le projet déclaré est effacé au rebranchement ; un test vérifie que `start()` dérive le nouvel id et l'adopte.
3. **[8/10]** `destroy()` en mode iframe laissait un écouteur de fenêtre (le pont). → **Décision : appliquée.** `destroy()` arrête le pont ; un test le vérifie (en mode « full » c'est sans effet).

## Victor — rétrocompatibilité

1. **[10/10]** Sans appel à `configure`/`destroy`, tout le comportement existant passe sans changement (toutes les vérifications).
2. **[8/10]** Le changement du gestionnaire « ready » (renvoyer les numéros à chaque reconnexion, pas seulement en mode annotation) ne doit pas changer le mode annotation existant. → **Vérifié + test :** deux tests du vrai pont — hors mode, les numéros reviennent sans le pointage ; en mode, les numéros ET le pointage. C'est aussi plus robuste à la première course de chargement.

## Yann — API

1. **[8/10]** Un appel combiné (changer de document = clé + page en une fois) doit se faire en UN seul rebranchement, et être attendable. → **Décision : appliquée.** Un test couvre `configure({ key, page })` : la page est posée, le rebranchement liste la nouvelle, la promesse se résout.
2. **[7/10]** Une clé invalide ou une `frame` qui n'est pas une `<iframe>` doivent être refusées en bloc. → **Décision : appliquée.** Deux tests le vérifient ; rien n'est appliqué.

## Paul — simplicité

1. **[10/10]** Rien de neuf à maintenir : `configure` réutilise `start()` (devenu attendable), `withdraw`, `changePage`, `redraw` ; la reconnexion réutilise l'envoi des numéros ; l'arrêt de l'ancienne iframe réutilise `handsLeave`.

## Bilan

Passe 2 : autre projet, autre iframe, reconnexion automatique sur rechargement d'iframe, arrêt propre de l'ancienne. 15 → 21 tests unitaires (dont le vrai pont pour la reconnexion). Le changement d'iframe de bout en bout reste couvert par l'épreuve navigateur (qui tourne en intégration continue). Tests et code client seulement ; aucune publication.
