# 2026-12-06 — configure()/destroy() + correctif #3 : validation rétrocompatibilité (avant publication)

**Relu :** tout ce qui part dans la livraison groupée — le correctif du numéro (#3) et `configure`/`destroy` (passes 1 et 2) — avec une seule question : **sans aucun appel à la nouvelle API, le comportement d'un site existant change-t-il ?** La règle : au mieux ça améliore, en aucun cas ça ne casse.

**Relecteurs :** Victor (rétrocompatibilité), Thomas (données), Paul (simplicité).

## Victor — ce qui pourrait changer pour un site existant

Passés un par un, tous les changements :

1. **`const` → `let`** (00-preamble : version, page, projet, clé, iframe). Mêmes valeurs, aucun effet à l'exécution. **Aucun delta.**
2. **La poignée est publiée dans tous les modes** (57-shell). Avant : seulement en mode conteneur. Maintenant : aussi en mode flottant, sur l'élément que l'outil crée. → **Seul vrai delta, et il est additif :** un évènement « ready » et une propriété posés sur *notre propre* élément, que les sites existants n'interrogent pas. L'évènement ne remonte pas (il ne « bouillonne » pas), donc un site conteneur ne le reçoit pas deux fois. **N'enlève rien, ne change aucun flux.**
3. **Le pont (55-bridge)** garde son écouteur dans une variable pour pouvoir l'enlever : même écouteur, même comportement. `bridgeStop` n'est appelé que par `destroy`/`configure({frame})`. **Aucun delta sans appel.**
4. **Gestionnaire « stop » (hands)** : ne se déclenche que si le head l'envoie (configure frame). **Dormant sinon.**
5. **Gestionnaire « ready » (60-ui)** : laissé tel quel (une tentative d'« améliorer » a été annulée). Reconnexion inchangée. **Aucun delta.**
6. **`teardown`/`reconfigure` (90-boot)** : nouvelles fonctions, appelées seulement par l'API. `start()` renvoie désormais sa promesse sur tous les chemins — les appelants existants l'ignorent. **Aucun delta.**

**Conclusion : un seul changement visible pour l'existant, et il est purement additif.** Tout le reste est dormant tant que personne n'appelle `configure`/`destroy`.

## Thomas — données

1. **[—]** Rien n'est supprimé ni déplacé sans appel. `destroy` et `configure({key})` ne touchent aux données (notes en mémoire, clés) que lorsqu'ils sont appelés, et par les chemins déjà éprouvés (`withdraw`, re-dérivation). ✔

## Paul — simplicité

1. **[—]** Aucun second moteur introduit : tout réutilise le boot, la navigation, le redessin existants. Moins il y a de neuf, moins il y a à casser. ✔

## Preuves

- **Vérif complète hors-ligne** (`npm run check`, 29 contrôles + tests unitaires) : **au vert**, aucune attente existante modifiée (seules des attentes ont été *ajoutées*).
- **Épreuve navigateur « cadre »** (vrai navigateur, serveur Node) : **14/14 au vert**, y compris le mode cadre de bout en bout et le correctif du numéro.
- **Épreuve navigateur « navigation »** : ne tourne pas ici (php sans mbstring) ; elle tourne en intégration continue à la poussée.

## Trouvaille annexe (#3)

En lançant l'épreuve « cadre » pour la première fois (puppeteer enfin disponible), une de ses vérifications échouait. Diagnostic : la **vérification** était mal écrite — elle exigeait qu'*aucun* numéro ne touche le paragraphe `p.lead`, alors que ce paragraphe ne porte pas de numéro ; le numéro qui le frôlait est celui du bouton juste en dessous, posé dans sa marge haute. Ce n'est pas le bug #3 (un numéro sur le texte de *son propre* élément). Le **positionnement était correct** ; seule la vérification a été corrigée (on teste maintenant que les éléments qui portent un numéro en sont dégagés).
