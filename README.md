# Répare Ohm

Jeu en français pour débuter avec un kit Arduino Uno R3, à partir de 11 ans.
Ouvrir `repare-ohm.html` dans un navigateur : il fonctionne sans Internet.

- `sources/` : contenu, dessins, simulations et moteur du jeu
- `repare-ohm.html` : le jeu assemblé
- `publication/index.html` : la même page, telle que publiée en ligne

Après une modification dans `sources/` :

    node sources/check.js
    node sources/build.js repare-ohm.html
    node sources/build.js publication/index.html

`check.js` compare chaque montage à une liste attendue et s'arrête en erreur au moindre écart.
Les montages et les programmes n'ont pas encore été essayés sur une vraie carte.

## Licence

[MIT-0](LICENSE) : utilisation, modification, partage et vente libres, sans condition
et sans obligation de citer l'auteur. Le jeu est fourni sans garantie.

La licence couvre le contenu de ce dépôt, pas la documentation d'origine du kit Miuzei
ni les marques citées, qui appartiennent à leurs propriétaires.
