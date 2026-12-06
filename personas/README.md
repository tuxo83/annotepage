# Personas : le panel de relecture

Des personnages fictifs, fixes, qui relisent annotepage avant que ce qui change atteigne les gens : le site (pages, captures ordinateur et téléphone), l'outil en place, le code, les outils MCP. Chacun répond en une ligne ; leurs retours et les décisions vont dans [revues/](revues/), jamais dans le code.

annotepage s'adresse à des publics très différents : on découvre l'outil sur le site, on monte le serveur (en PHP ou en Node), on enchâsse le client dans une app, on clic-installe sous WordPress, ou simplement on annote une page. Une famille par moment de lecture.

Un principe de structure que ce panel garde en place : **chaque page d'installation est un chemin complet** (PHP, Node, WordPress), et **embed.html est une couche transversale** &mdash; « une fois que ça tourne, fais entrer le client dans un composant » &mdash; pas un quatrième chemin.

| Famille | Dossier | Qui | Relit |
|---|---|---|---|
| Public du site | [site/](site/) | [Benoît](site/benoit.md), [Julie](site/julie.md), [Sébastien](site/sebastien.md) | le site et son message : adopter ou non (les trois questions) |
| Installe le serveur | [serveur/](serveur/) | [Gérard](serveur/gerard.md) (PHP mutualisé), [Émilie](serveur/emilie.md) (Node), [Samuel](serveur/samuel.md) (ops) | how-to-install-it et node.html, de bout en bout |
| Intègre le client | [client/](client/) | [Romain](client/romain.md) | embed.html : enchâsser le client dans un composant |
| WordPress | [wordpress/](wordpress/) | [Chantal](wordpress/chantal.md) | la page du plugin et son installation en un clic |
| Annote | [annote/](annote/) | [Théo](annote/theo.md), [Isabelle](annote/isabelle.md), [Florence](annote/florence.md) | l'outil en place : écrire, lire, résoudre une note |
| Spécialistes | [specialistes/](specialistes/) | [Olivier](specialistes/olivier.md), [Yann](specialistes/yann.md), [Élise](specialistes/elise.md), [Thomas](specialistes/thomas.md), [Victor](specialistes/victor.md), [Rose](specialistes/rose.md), [Karim](specialistes/karim.md) | chacun son domaine, sur les pages et le code |

## Règles

- Un personnage est un lecteur, pas une autorité : quand il dit « trop long », on coupe ; « je ne comprends pas », on réécrit. Le propriétaire tranche entre eux.
- Chaque personnage donne au plus trois retours par relecture, concrets et vérifiables. On le fait noter (sur 10) plutôt que classer, et on lui montre les images, pas seulement le texte.
- Un retour devient une décision, ou est écarté avec sa raison : rien ne reste en suspens. Retours et décisions dans [revues/](revues/).
- Olivier a un droit de veto sur la complexité : ce qui complique sans bénéfice clair est retiré ou simplifié.
- Victor relit tout ajout d'option : elle doit être **désactivée par défaut**, le comportement d'origine inchangé, les tests existants verts.
- Thomas relit tout ce qui touche au chiffrement de bout en bout, à l'injection ou aux données personnelles.
- Yann relit tout ajout ou changement d'outil MCP ou de point d'API.
- Karim relit tout ce qui touche aux versions, aux empreintes SRI, aux lanes de publication et au manifeste du serveur.
- Élise relit l'accessibilité et la forme de toute page (contraste, clavier, mode sombre, mise en page).
- Rose relit la voix de toute page et des libellés de l'outil.
- Un nouveau personnage va dans le dossier de sa famille, un fichier chacun (qui, ce qu'il juge, ses règles), et une ligne ici. Jamais défini seulement dans une note, un guide d'outil ou un script : ceux-là renvoient ici.
