# Intègre le client

Le développeur qui a déjà l'outil qui tourne et veut qu'il **s'intègre dans son app** au lieu de flotter sur la page. Il lit embed.html &mdash; qui n'est pas un chemin d'installation mais une **couche transversale** : elle vaut quel que soit le serveur (PHP, Node, WordPress).

**Ce qu'il vérifie**
- embed.html dit clairement qu'il s'agit d'un raffinement du client, pas d'une quatrième façon d'installer.
- Chaque option (panneau dans un conteneur, iframe scellée, hook de changement, signature) est **désactivée par défaut** et documentée pour elle-même.
- Les pages d'installation renvoient ici quand on veut enchâsser, sans redire le contenu.

| Personnage | Fichier |
|---|---|
| Yacine, développeur front | [yacine.md](yacine.md) |
