# La page WordPress ne ressemble pas aux autres

_PG : « la page que tu as faite pour le plugin WordPress, ça n'a absolument rien à voir avec les autres pages. » Il a raison. Voici d'où vient l'écart et comment la remettre dans la famille._

## Le constat, d'abord

La page a déjà **le bon cadre** : même en-tête, même pied, et même bloc de styles en tête que `node.html` — la grille `.use-steps`, `.cap`, `.say`, `.snip`, `.part-intro`, `.see-out` y sont **toutes présentes**. Le `<head>` est celui d'une page sœur.

Mais **le corps n'utilise rien de tout ça**. Là où `node.html` et la page d'installation écrivent chaque section en **étapes numérotées à deux colonnes** (une légende `.cap` + des phrases `.say`, à côté d'un objet montré — un `.snip` de code, une capture), la page WordPress est une suite de `<h2>` suivis d'un `.part-intro` et de **paragraphes libres**. Pas de numéros, pas d'étapes, aucun objet montré à côté. D'où l'impression : un article posé dans le décor du site, pas une page du site.

## Rose (voix éditoriale)

- Le texte lui-même est bon (une idée par phrase, honnête sur le serveur, « note » partout). Ce n'est pas le fond.
- Mais le site **raconte en étapes**, pas en prose. « Télécharge, dépose dans wp-admin, active, ouvre une page » est **déjà** une suite d'étapes — elle est juste écrite en paragraphe au lieu d'être posée comme les autres.

## Élise (accessibilité et forme)

- La grille `.use-steps` est chargée mais jamais déclenchée : on paie le style, on n'a pas la forme. À deux colonnes au-dessus de 62rem, une seule en dessous — exactement le rythme des sœurs.
- Attention au vrai manque : les sœurs posent un **objet** dans la colonne de droite (code, capture). Le plugin WordPress n'a pas de code, et nous **n'avons pas de captures** de l'écran wp-admin. Sans rien à droite, une grille à deux colonnes sonne creux.

## La famille site (Benoît, Julie, Sébastien)

- Benoît (PME) arrive de WordPress : il veut **les gestes**, numérotés, pas un paragraphe à lire. « Où je clique ensuite » doit sauter aux yeux.
- Le ton actuel donne « page secondaire » ; or pour lui, WordPress **est** le chemin principal.

## Olivier (intégrité)

- Bonne nouvelle : la grille et les composants sont déjà dans le `<head>` de la page (hérités de `node.html`), donc la remise en forme ne touche **que le corps** — en-tête inchangé, les deux gardes restent vertes.

## Le fix, et la seule vraie question

Remettre le corps en **étapes numérotées** comme `node.html`. Reste à trancher la colonne de droite, puisqu'il n'y a ni code ni capture :

- **Option A — pleine parité :** faire 2–3 **captures** de wp-admin (écran « Ajouter une extension / Téléverser », le réglage « qui le voit »), et écrire les étapes à deux colonnes comme les sœurs. Le plus riche, le plus cohérent. Demande de produire les images.
- **Option B — sans images, tout de suite :** adopter le rythme en étapes numérotées (`.cap` + `.say`), la colonne de droite portant ce que WordPress a vraiment : le **zip à télécharger** et le **chemin wp-admin** posés comme petits objets. Même structure que les sœurs, zéro capture à produire.

**Recommandation :** B maintenant (la page rejoint la famille sans attendre d'images), A plus tard si on veut la parité visuelle complète avec captures.
