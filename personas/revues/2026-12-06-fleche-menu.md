# Faut-il une flèche (caret ▾) sur les menus déroulants ?

_Les mots « Installer » et « Source » ouvrent un panneau au survol / au focus, mais ne portent aucun petit symbole. Le style note ce choix comme volontaire (« une chose qui apparaît sous le pointeur s'est déjà annoncée »). PG penche pour en ajouter une, sans être sûr. Avis des personnages._

## Élise (accessibilité et forme)

- Le raisonnement « le survol l'annonce » ne vaut que pour la **souris**. Sur **tactile**, il n'y a pas de survol : le panneau s'ouvre au focus (tap), et rien à l'écran ne dit, avant de taper, que le mot cache un choix. Un petit ▾ est le signal universel « ceci ouvre un menu ».
- La flèche est un repère **visuel** : à mettre `aria-hidden`, pour qu'un lecteur d'écran ne la lise pas. Le vrai repère non-visuel, lui, serait `aria-haspopup` sur le bouton — indépendant de la flèche, et à ajouter tant qu'on y est.
- Contrainte de forme : une flèche en `::after` (couleur héritée → s'adapte au mode sombre toute seule) qui **ne décale pas** le mot de la ligne des autres. Le bouton avait justement été remis à plat pour tenir dans la rangée ; la flèche ne doit pas rouvrir ce problème.
- **Penche pour** — surtout pour le tactile et le premier coup d'œil.

## La famille site (Benoît, Julie, Sébastien)

- Question 2, « où je clique ensuite ? » : c'est exactement ce que la flèche règle. **Benoît** (PME, sur son téléphone, captures à l'appui) ne survole rien ; sans indice, « Installer » ressemble à un lien qui mène à une page, pas à un choix. **Sébastien** veut filer vers son chemin : la flèche dit « choisis ici ». **Julie** connaît la convention — la flèche confirme « déroulant » en un dixième de seconde.
- **Penchent pour**, pour la découverte au téléphone. C'est le « c'est pour moi / je sais où aller » plus rapide.

## Rose (voix éditoriale)

- Son axe : pas de décoration, pas de bruit. Deux flèches ajoutent deux glyphes à une barre volontairement sobre.
- Mais une flèche n'est pas un ornement : c'est un **signal fonctionnel**. Elle l'accepte **à condition** qu'elle reste discrète — petite, de la couleur atténuée des mots, sans animation. Rien de clinquant.
- **Neutre à favorable** : d'accord si c'est quiet ; reconnaît que l'absence actuelle se défend.

## Olivier (publication et intégrité)

- L'en-tête est identique octet pour octet sur les 7 pages (garde `check-site-header.mjs`). Donc la flèche se fait **dans le style**, en une seule règle sur `.drop-word`, appliquée aux **deux** menus — **zéro changement dans le HTML** des en-têtes. Les deux gardes restent vertes, pas de dérive page à page.
- Si on la mettait en balise dans chaque page, risque de divergence. Donc : CSS uniquement.
- **Favorable si fait ainsi.**

## Verdict

**Majorité pour l'ajout** — ce qui confirme l'instinct de PG. Moteur principal : le **tactile et le premier coup d'œil** (la famille site), appuyé par Élise. Conditions, toutes compatibles :

1. **Petite et discrète**, couleur atténuée, pas d'animation (Rose).
2. Sur les **deux** menus (Installer *et* Source), pour la cohérence.
3. En **une règle de style** sur `.drop-word`, en `::after`, sans toucher le HTML des en-têtes → les deux gardes restent vertes (Olivier), et sans décaler le mot de la rangée (Élise).
4. `aria-hidden` sur la flèche ; **bonus** : `aria-haspopup` sur les deux boutons pour les lecteurs d'écran (Élise).

Seul bémol : cela renverse la note « pas de caret » écrite dans le style — à réécrire pour refléter la nouvelle raison (découverte / tactile l'emporte sur « le survol l'annonce »).
