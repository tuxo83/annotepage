# Menu « Installer » à trois chemins + page WordPress

_Mise en place sur le site du menu validé en maquette : « Installer » ouvre trois chemins complets (PHP, Node, WordPress), « Embarquer » reste la couche transversale. Branche `docs-install-menu`._

## Rose (voix éditoriale)

- Libellés directs : **With PHP / With Node / In WordPress**. Les sous-titres ont été retirés (ils répétaient le titre ; « un serveur fourni » était faux). Le libellé dit *à qui* c'est destiné, sans bruit.
- `wordpress.html` : une idée par phrase, « note » partout, pas de jargon. Honnête sur le serveur — « served from your own site », « your own server » : on n'écrit nulle part qu'on *fournit* un serveur. ✓

## Élise (accessibilité et forme)

- Le menu « Installer » **réutilise** le patron accessible déjà en place pour « Source » : un `<button>` qui ouvre le panneau au focus (`:focus-within`), donc clic, tape et clavier font la même chose, sans script.
- Repère « page courante » : seule la page d'installation principale (**With PHP**, la page détaillée) marque son entrée ; les deux chemins spécifiques (Node, WordPress) n'en marquent aucun — exactement comme `node.html` l'a toujours fait. Choix assumé : dans un menu déroulant, un tel repère ne s'annonce qu'une fois le menu ouvert, donc peu de valeur ; ça reste cohérent et sans surprise. Les quatre entrées du haut gardent leur repère visible.

## La famille site (Benoît, Julie, Sébastien)

- « Est-ce pour moi ? » répondu par les trois chemins nommés. Plus direct que l'ancienne page « Installer » unique où le Node était glissé à l'intérieur.

## Olivier (publication et intégrité)

- Deux gardes veillent sur l'en-tête : `check-site-header.mjs` (identité octet pour octet + `aria-current`) et `check-shell.mjs` (même menu, une seule entrée courante, pas de lien mort vers soi-même). `node.html` étant lié **deux fois** (menu Installer + panneau Source), le marquer casserait la règle « une seule entrée courante » ; c'est pourquoi Node et WordPress ne marquent rien et restent dans la liste UNLISTED (où `node.html` était déjà). Les deux vérifs passent, en-tête identique sur les 7 pages.

## Verdict

Prêt sur la branche `docs-install-menu`. Rien en ligne : en attente du feu vert de PG pour fusionner dans `main`. La page Source garde encore Node et WordPress (angle « où vit le code ») — à voir plus tard si on veut l'alléger.
