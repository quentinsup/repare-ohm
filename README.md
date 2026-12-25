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

Les montages et les programmes n'ont pas encore été essayés sur une vraie carte.
