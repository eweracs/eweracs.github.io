# Exemple de flux de travail {#workflow}

@lede Italify s’utilise à n’importe quelle étape de votre projet et vous évite de faire deux fois le même travail.

## 1. Partir d’un romain terminé {#upright}

Des tracés propres donnent les meilleurs résultats : des nœuds aux extrêmes, des poignées équilibrées, des tracés reliés. Voir les [conseils](tips).

```figure flow-upright
alt: Un nœud se place sur son extrême, des poignées inégales sont équilibrées, et une épaule est réunie à son fût en un seul tracé, avec un coin ouvert.
```

## 2. Baliser les diagonales {#bulk-tag}

Sélectionnez tous les glyphes d’**un seul master**, de préférence un maigre, et choisissez *Glyphe → Italify → Auto → [Baliser les diagonales](glyph-menu)*. Les autres masters suivent à l’étape 8.

```figure flow-diagonals
alt: Les diagonales de trois glyphes sélectionnés sont balisées depuis le menu Glyphe.
```

## 3. Lier les ancres {#anchors}

Choisissez *Glyphe → Italify → Auto → [Lier les ancres](anchor-links)* pour que les accents suivent la correction.

```figure flow-anchors
alt: Les ancres de trois glyphes sélectionnés sont liées depuis le menu Glyphe.
```

## 4. Vérifier les diagonales et les liens d’ancres {#review}

Parcourez tous les glyphes avec le [Tagger](tagger) et corrigez si nécessaire :

```showcase
## [Diagonale manquante](diagonals#creating-diagonals) | add-diagonal | D
Sélectionnez les nœuds et ajoutez-la.
## [Côté ancré](diagonals#anchor-edges) | anchor-edge | A
Un côté doit rester en place, comme à l’extérieur d’un *V*.
## [Coins charnières](diagonals#hinge-corners) | set-hinge | H
Deux coins doivent rester en place, comme dans un *Z*.
## [Extras](diagonals#extras) | add-extras | E
La diagonale compte plus de nœuds que ses quatre coins.
## [Lien indésirable](anchor-links#linking) | remove-link | ⌫
Sélectionnez l’ancre et supprimez ses liens.
## [Direction du lien](anchor-links#linking) | link-direction | icon:button-direction
Changez la direction de déplacement des ancres liées à une intersection avec une courbe.
```

## 5. Baliser les exceptions {#node-tags}

Traitez les exceptions avec les [balises](tags) appropriées :

```showcase
## [Point fixe](tags#fix-point) | use-fix-point | F
Déterminez de combien un nœud donné se déplace.
## [Flux de courbe](tags#curve-flow) | use-curve-flow
Ajustez la transformation des segments de courbe courts.
## [Courbe centrale](tags#spine) | use-spine
Contrôlez la transformation des courbes à inflexion.
## [Piège à encre](tags#inktrap) | use-inktrap | I
Conservez la longueur des pièges à encre.
## [Terminaison](tags#terminal) | use-terminal | C
Contrôlez la forme des terminaisons de vos lettres.
```

## 6. Régler les paramètres {#tune}

Ouvrez *Filtre → Italify*, définissez un angle et jugez les [curseurs](filter#parameters) d’après l’aperçu. Dans le Tagger, maintenez [[Espace]] et [[⇧]] pour un aperçu rapide.

```figure flow-parameters
alt: Le filtre Italify s’ouvre à côté des lettres n, o, v et a. L’angle est réglé sur 12 degrés, puis les curseurs des courbes, des terminaisons et des diagonales sont augmentés l’un après l’autre à partir de 0, avec un gros plan sur le haut du a pour les terminaisons et sur le v pour les diagonales.
```

## 7. Enregistrer les paramètres {#scope}

[Enregistrez-les](filter#saving-parameters) pour la police, puis d’autres valeurs là où il en faut : pour un master, un glyphe ou un [groupe](groups), par exemple les lettres rondes.

```figure save-parameters
alt: Un curseur est déplacé, le calque est choisi sous « Pour », et les valeurs sont enregistrées.
```

## 8. Passer aux autres masters {#propagate}

Une fois vos diagonales, liens d’ancres et balises vérifiés, [liez ces données aux autres masters ou propagez-les](sync-masters#masters). Les lier maintient tout synchronisé (pour les glyphes compatibles) ; vous pouvez délier un calque en particulier et y modifier les données si besoin. Les propager les copie une seule fois, et vous pouvez ensuite les modifier dans les autres masters.

```gestures
flow-link: **[Lier les masters](sync-masters#linked-masters).** Tous les masters lisent la même source.
flow-propagate: **Propager.** Chaque master reçoit une copie. Ajustez les autres masters si nécessaire.
```

## 9. Dupliquer les masters {#duplicate}

**Important :** un master dupliqué n’est pas activé. Si vous avez utilisé des crédits pour vos masters, faites des **originaux activés** les italiques et gardez les nouvelles copies comme romains.

Définissez l’angle italique des nouveaux masters italiques. Avec [*Générer depuis*](filter#generate-from), vous pouvez les mettre à jour chaque fois que le romain change.

```figure flow-duplicate
alt: Un master activé est dupliqué. Les deux échangent leurs places, puis l’original devient l’italique et la copie reste le romain.
```

## 10. Appliquer, ou exécuter à l’exportation {#apply}

```gestures
flow-apply: **[Appliquer](filter).** Utilisez le filtre Italify dans vos masters, où vous pouvez retoucher à la main si besoin.
flow-export: **[Exécuter à l’exportation](filter#export).** Au lieu de dupliquer vos masters, exécutez Italify à l’exportation : idéal pour tester rapidement tant que les sources romaines sont en cours de dessin.
```
