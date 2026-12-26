# Diagonales {#diagonal-marks}

@lede Des diagonales qui gardent leur graisse, même inclinées.

## Qu’est-ce qu’une diagonale {#diagonals}

Quatre **coins** qui encadrent un trait, et tous les nœuds situés le long de celui-ci. Le filtre les corrige ensemble.

```figure diagonal
```

```facts
Vert: Les coins
Bleu: Tout le reste de la diagonale, avec son axe au milieu
Rose: Un [côté ancré](#anchor-edges) ou des [coins charnières](#hinge-corners)
Orange: La diagonale est sélectionnée. Cliquez sur la zone colorée pour en sélectionner une, avec [[⇧]] pour en sélectionner plusieurs.
Rouge: La diagonale est [corrompue](#corruption)
```

## Créer et supprimer des diagonales {#creating-diagonals}

```facts
Une seule: Sélectionnez ses nœuds – au moins quatre – et appuyez sur [[D]]. Italify choisit les coins, les autres deviennent des [extras](#extras).
Toutes à la fois: Faites un clic droit et choisissez *Baliser les diagonales automatiquement*, ou utilisez le [menu Glyphe → Italify](glyph-menu) pour de nombreux glyphes. Les diagonales existantes restent inchangées.
Tous les masters: Maintenez [[⌥]]
Supprimer: Sélectionnez la diagonale et appuyez sur [[⌫]]. *Supprimer toutes les diagonales*, dans le menu contextuel, supprime toutes celles du calque.
```

```more Quand une diagonale ne peut pas être ajoutée
- Son milieu doit se trouver dans le noir.
- Deux diagonales peuvent avoir deux nœuds en commun au maximum.
- Un extra n’appartient qu’à une seule diagonale.
```

## Côtés ancrés {#anchor-edges}

Une diagonale est corrigée autour de son centre : ses deux côtés se déplacent donc un peu. Un côté ancré reste en place, et l’autre absorbe toute la correction.

```figure anchored-edge
caption: En pointillé : correction autour du centre.
```

```facts
Définir: Cliquez sur un côté et appuyez sur [[A]]. Pour en ancrer plusieurs, cliquez d’abord sur les côtés d’autres diagonales en maintenant [[⇧]].
Repère: Côté rose
Automatique: Une nouvelle diagonale située à l’extérieur du glyphe reçoit un côté extérieur ancré.
Limite: Un par diagonale, et pas en même temps que des coins charnières
```

## Coins charnières {#hinge-corners}

Deux coins opposés restent en place, et c’est l’angle du trait qui change. La diagonale d’un *z* reste ainsi attachée à ses barres.

```figure hinge-corners
caption: En pointillé : sans coins charnières.
```

```facts
Définir: Sélectionnez un coin, ou deux coins opposés, et appuyez sur [[H]]. Fonctionne sur plusieurs diagonales à la fois.
Repère: Anneaux roses, reliés par une ligne pointillée
```

## Extras {#extras}

Des nœuds situés le long du trait qui ne sont pas des coins. En tant qu’extras, ils se déplacent avec la diagonale.

```figure extras
caption: En pointillé : sans extras, la correction n’atteint pas les jambes.
```

```facts
Ajouter: Sélectionnez la diagonale et les nœuds, puis appuyez sur [[E]]
Retirer: Sélectionnez les extras et appuyez sur [[E]]
Poignées: Elles peuvent aussi être des extras si leur nœud fait partie de la diagonale. Leur courbe est alors exclue de la correction des courbes.
```

## Inverser l’axe {#flip-axis}

L’axe indique le sens du trait. Un trait très gras peut être plus large que long, et Italify risque alors de choisir la mauvaise direction. Sélectionnez la diagonale et cliquez sur [[icon:button-flip]] en son milieu.

```figure flip-axis
caption: Le nombre est l’épaisseur du trait, qui est de 281 dans le romain. En pointillé : avec le mauvais axe.
```

## Corriger les coins {#corner-swap}

```gestures
swap-corner: **Mauvais coin ?** Faites glisser son halo sur le bon nœud. L’ancien coin devient un extra.
rebuild-corner: **Coin manquant ?** Survolez un côté rouge et faites glisser le point sur le nœud qui doit le remplacer.
```

### Diagonales corrompues {#corruption}

Une diagonale devient rouge lorsqu’elle n’a plus ses quatre coins, par exemple après *Supprimer le chevauchement* ou la suppression d’un nœud.

```facts
Tout réparer: *Résoudre les diagonales corrompues*, dans le menu contextuel, reconstruit ce qui peut l’être et supprime le reste.
Supprimer un coin: Cliquez dessus et appuyez sur [[⌫]]
```
