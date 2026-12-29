# Balises {#node-flags}

@lede Contrôlez certains points avec plus de précision.

```tiles
## [Point fixe](#fix-point) | fix-point | F
Garde un nœud en place.
## [Flux de courbe](#curve-flow) | curve-flow
Change la façon dont Italify prolonge une courbe courte.
## [Courbe centrale](#spine) | spine
Contrôle la transformation des courbes à inflexion.
## [Courbe non corrigée](#no-curve-correction) | no-curve-correction | N
Incline une courbe, sans plus.
## [Piège à encre](#inktrap) | inktrap | I
Conserve la taille d’un piège à encre.
## [Terminaison](#terminal) | terminal | C
Traite un segment droit comme l’extrémité d’un trait.
```

Sélectionnez les nœuds dans le [Tagger](tagger) et appuyez sur la touche, ou faites un clic droit pour accéder à la section *Balises*. La même touche retire la balise. Maintenez [[⌥]] pour agir dans tous les masters compatibles à la fois. Les balises peuvent aussi être [copiées et collées](sync-masters).

## Point fixe {#fix-point}

Le point fixe maintient en place un nœud situé entre une courbe et une droite. Modifiez son pourcentage pour lui appliquer une part de correction sur mesure.

```figure fix-point
caption: En pointillé : la même courbe sans point fixe.
```

```facts
Se place sur: Un nœud angulaire d’une courbe, ou un nœud lisse entre une courbe et une droite. Pas sur un nœud lisse entre deux courbes.
Repère: Carré bleu-vert
Maintien partiel: Sélectionnez le nœud et faites glisser la pastille à côté de la courbe. Ou cliquez sur cette pastille et appuyez sur [[↑]] [[↓]] pour 1 %, avec [[⇧]] pour 10 %. Si plusieurs nœuds sont sélectionnés, une seule pastille les règle tous.
Supprimer: [[F]] ou [[⌫]]
```

```more Nœuds doublés, masters et exportation
- Un nœud doublé se comporte comme un nœud simple : cliquez sur l’un des deux.
- Chaque master garde sa propre valeur. [À l’exportation](filter#export), une instance entre deux masters reçoit une valeur intermédiaire ; un master sans point fixe compte pour 0 %.
```

## Flux de courbe {#curve-flow}

Italify corrige une courbe d’après ses extrêmes. Lorsqu’une courbe s’arrête avant d’en atteindre un, Italify déduit comment elle se prolongerait : c’est la ligne pointillée, jusqu’à son extrême (le losange). Si le résultat ne convient pas, ajustez cette estimation.

```figure curve-flow
caption: Tourner la poignée déplace l’extrême supposé et, avec lui, la courbe corrigée. En pointillé à droite : la courbe sans flux de courbe.
```

```facts
Se place sur: Un coin où une courbe s’arrête avant son extrême. Les terminaisons entre deux courbes ont [leur propre commande](#terminal-curve-flow).
Ajuster: Sélectionnez le coin et faites glisser la poignée ronde ou la ligne de l’extrême. Ou cliquez sur l’une des deux et appuyez sur [[↑]] [[↓]] pour 0,5°, avec [[⇧]] pour 5°. Si plusieurs coins sont sélectionnés, une seule poignée les tourne tous.
Repère: Losange bleu-vert, une fois ajusté
Supprimer: [[⌫]] ou *Réinitialiser le flux de courbe*
```

## Courbe centrale {#spine}

Les courbes qui comportent une inflexion sont parfois corrigées de façon inattendue. La balise *Courbe centrale* vous donne un contrôle supplémentaire.

```figure spine
caption: Ajustez la ligne pour contrôler la courbe centrale. En pointillé à droite : la courbe centrale à 100 %.
```

```facts
Se place sur: Une courbe qui tourne dans un sens, puis dans l’autre, avec ou sans nœuds intermédiaires. Pas sur les courbes quadratiques.
Ajuster: Sélectionnez un nœud ou une poignée de la courbe centrale et faites glisser l’une des extrémités de la ligne. Ou cliquez sur l’une d’elles et appuyez sur [[↑]] [[↓]] pour 1 %, avec [[⇧]] pour 10 %. Si les deux côtés sont sélectionnés, une seule ligne les tourne tous les deux.
Par défaut: 100 %. La ligne s’y cale quand vous vous en approchez.
Repère: Losange bleu-vert, une fois ajustée
Supprimer: [[⌫]] ou *Réinitialiser la courbe centrale*
```

```more Masters et exportation
- Chaque master garde sa propre valeur. [À l’exportation](filter#export), une instance entre deux masters reçoit une valeur intermédiaire ; un master sans valeur propre compte pour 100 %.
```

## Courbe non corrigée {#no-curve-correction}

La courbe est inclinée et reste, pour le reste, exactement telle que dessinée.

```figure no-curve-correction
caption: En pointillé : la même courbe, corrigée.
```

```facts
Se place sur: Les deux nœuds d’extrémité d’un segment de courbe
Repère: Ligne jaune le long de la courbe
Prime sur: Le [point fixe](#fix-point), le [flux de courbe](#curve-flow) et le réglage de [courbe centrale](#spine) de cette courbe
```

## Piège à encre {#inktrap}

Un segment droit et court garde sa longueur et sa direction. Il se déplace de manière à rester entre ses voisins corrigés.

```figure inktrap
caption: La longueur du piège à encre en unités. En pointillé : sans la balise.
```

```facts
Se place sur: Les deux nœuds d’extrémité d’un segment droit, tous deux angulaires
Repère: Lueur violette. Cliquez n’importe où à l’intérieur pour sélectionner le piège à encre.
Supprimer: [[I]] ou [[⌫]]
```

## Terminaison {#terminal}

Une terminaison est la coupe droite à l’extrémité d’un trait. Les curseurs [*Conserver les terminaisons*](filter#parameters) déterminent ce qu’il advient de son angle et de sa position. Toutes les terminaisons reconnues par le filtre sont dessinées en vert.

```tiles
## Trouvée par Italify | terminal
Une coupe droite entre deux courbes allant dans la même direction. Aucune balise n’est nécessaire.
## Balisée par vous | terminal-tagged | C
Tout autre segment droit entre deux coins.
## Exclue | terminal-off | C
Appuyez sur la touche sur une terminaison trouvée par Italify : elle devient un segment ordinaire.
```

```more Coins ouverts, nœuds doublés et détection automatique
- Les coins ouverts et les nœuds doublés ne posent aucun problème : Italify regarde au-delà, jusqu’à la coupe visible.
- *Supprimer toutes les balises* rend les terminaisons du calque à la détection automatique. Pour désactiver entièrement la détection, passez par les [réglages avancés](filter#hidden-settings).
- Une [ancre](anchor-links) liée à un nœud d’une terminaison la suit complètement, horizontalement comme verticalement.
```

### L’angle et la position propres à une terminaison {#terminal-settings}

Survolez une terminaison et cliquez sur [[icon:button-settings]] pour lui donner des valeurs personnalisées, qui remplacent celles du filtre.

```figure terminal-settings
caption: En pointillé : Angle 0 %, Position 100 %.
```

```facts
Angle: À 0 %, l’angle qui résulte de la correction. À 100 %, la coupe garde l’angle qu’elle forme avec son trait dans le romain.
Position: À 0 %, la coupe se déplace avec les courbes corrigées. À 100 %, elle reste là où une simple inclinaison la place.
Valeur grise: Elle vient du filtre. Dès que vous la modifiez, elle appartient à la terminaison, et [[↺]] la réinitialise.
Plusieurs: Sélectionnez-les d’abord, ou cliquez sur d’autres avec [[⇧]] pendant que les réglages sont ouverts. *Mixte* signifie que leurs valeurs diffèrent.
Repère: Le bouton reste plein : [[icon:button-settings-own]]
Supprimer: [[↺]] en haut des réglages réinitialise l’angle et la position. Quand la terminaison est sélectionnée, [[⌫]] ou *Supprimer les réglages de terminaison personnalisés* les réinitialise, ainsi que son flux de courbe.
```

```more Coupes horizontales et verticales, masters et exportation
- Une coupe horizontale ou verticale ignore les curseurs du filtre et reste à Angle 0 %, Position 100 %, tant que vous ne lui donnez pas ses propres valeurs.
- Maintenez [[⌥]] pour définir ou supprimer les valeurs dans tous les masters compatibles.
- [À l’exportation](filter#export), les valeurs sont interpolées entre les masters. Un master où la terminaison n’en a pas contribue avec celles du filtre.
```

### Le flux de courbe d’une terminaison {#terminal-curve-flow}

Entre deux courbes, Italify définit lui-même le [flux de courbe](#curve-flow) : l’écart entre les deux lignes d’extrême est égal à l’épaisseur du trait. Pour le modifier, survolez la terminaison et cliquez sur [[icon:button-curve-flow]].

```figure terminal-curve-flow
caption: En pointillé à droite : les deux côtés sur Auto.
```

1. **Losange ou ligne** – déplace un côté. Il se recale sur Auto dès que vous vous en approchez. Avec [[⇧]], l’autre côté se déplace d’autant dans le sens opposé.
2. **Zone ombrée** – déplace les deux côtés ensemble, en gardant leur écart.
3. **Auto** – allumé tant qu’aucun côté n’est ajusté. Cliquez dessus pour y ramener les deux.

```facts
Pourcentage: L’écart entre les lignes, par rapport à l’épaisseur du trait. Il suit le contour quand vous le modifiez.
Plusieurs: Sélectionnez-les d’abord, ou cliquez sur d’autres avec [[⇧]] pendant que la commande est ouverte. En faire glisser une les règle toutes.
Tous les masters: Maintenez [[⌥]] au moment de relâcher
Fermer: Cliquez de nouveau sur le bouton ou n’importe où ailleurs, ou appuyez sur [[Échap]]
```
