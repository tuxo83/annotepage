# 2026-12-06 — Le badge numéro recouvrait la première lettre

**Relu :** la position du badge (le numéro posé sur un élément annoté) qui recouvrait les premières lettres de tout élément non collé au bord gauche — un paragraphe indenté, ou n'importe quel élément d'une page affichée dans une iframe à marge (mode frame).

**Relecteurs :** Élise (accessibilité et forme), Victor (rétrocompatibilité).

## Élise — accessibilité et forme

1. **[9/10]** Le badge se posait à 8 px sur le coin de l'élément et mordait ~20 px à l'intérieur : sur tout élément non collé à gauche, il cachait le début du texte (« 1exte »). → **Décision : appliquée.** Le badge se place désormais hors de l'élément — au-dessus par défaut, à gauche quand l'élément touche le haut de la page.
2. **[8/10]** Le correctif déplace **tous** les badges (ils montent pour dégager le texte) : c'est visible partout, pas seulement sur les cas indentés. → **Décision : assumé** — c'est le but ; à annoncer dans la publication.
3. **[7/10]** Un élément au coin haut-gauche exact (à ~24 px des deux bords) ne peut pas être entièrement dégagé par un badge de 28 px : léger recouvrement résiduel. → **Accepté :** cas dégénéré et rare ; le badge retombe sur sa position d'avant, jamais pire.

## Victor — rétrocompatibilité

1. **[8/10]** Sans aucune option, le comportement change (position des badges). Mais c'est la correction d'un défaut d'affichage, pas une rupture d'API ni de données ; le contrat d'usage (où l'on clique, ce qui s'ouvre) est intact. → **Accepté.**
2. **[9/10]** Les preuves navigateur verrouillaient l'**ancienne** position (la mauvaise) : un test qui figeait le défaut. → **Décision : appliquée.** Réécrites pour vérifier le **non-recouvrement** (le badge est au-dessus ou à gauche du texte), plus une position fixe. Tests unitaires ajoutés côté client.

## Bilan

Correctif dans le code client — il faut donc une **republication client** pour qu'il atteigne les gens. Vérifié localement par les tests unitaires ; les preuves navigateur (frame comprise) le confirmeront en CI à la publication.
