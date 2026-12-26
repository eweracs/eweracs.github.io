# Travailler sur plusieurs masters {#masters}

@lede Gardez votre travail synchronisé d’un master à l’autre.

Liez les masters pour que votre travail reste toujours synchronisé avec votre master principal.

Vous pouvez aussi maintenir [[⌥]] avec presque toutes les commandes pour les exécuter dans tous les masters compatibles, y compris les calques « accolade » et « crochet ».

Les calques dont le contour est incompatible sont ignorés.

```tiles
## [Lier les masters](#linked-masters) | link-masters
Les masters **lisent** les données d’une seule source. Modifiez-les là, et elles changent partout.
## [Propager](#copying) | propagate | ⌥
Donne à chaque master une **copie**. Chacune peut ensuite être modifiée séparément.
```

```facts
Plusieurs glyphes: Utilisez *Propager à tous les masters* dans le [menu Glyphe → Italify](glyph-menu).
```

## Lier les masters {#linked-masters}

Définissez les liens pour toute la police sous *Glyphe → Italify → Lier les masters…*

```facts
Source: D’où les masters sélectionnés tirent leurs données. *Données propres* signifie qu’il n’y a pas de lien.
Lier: *Tout*, ou seulement *Diagonales*, *Balises* ou *Liens d’ancres*
Tout lier à: Lie tous les autres masters à une même source.
Données existantes: Lier supprime les données propres des masters ; Italify demande d’abord confirmation. Délier leur en laisse une copie.
```

Sur un master lié, tout ce qui vient de la source est gris et non modifiable. Si un glyphe a besoin de ses propres données, faites un clic droit et cliquez sur le type de données sous **Source** pour le délier sur ce calque. Cliquez de nouveau pour revenir à la source.

```figure flow-unlink
alt: Un calque du master Bold lit ses diagonales dans Regular ; elles sont grises. Dans le menu contextuel, un clic sur « Diagonales » sous « Source : Regular » ouvre une question, à laquelle il est répondu par « Délier ». Les diagonales retrouvent leurs couleurs, et un côté est ancré. Regular reste inchangé.
```

```more Les liens en détail
- Les liens fonctionnent de la même façon dans l’affichage édition et à l’exportation.
- Une source a toujours ses propres données. Si vous choisissez un master lié comme source, son propre lien est supprimé, et les masters qui lui étaient liés le suivent.
- Un calque dont le contour ne correspond pas à la source garde ses propres données. Le menu contextuel l’indique.
```

## Copier, coller et propager {#copying}

Si vous préférez copier vos données, [[⌥]] transforme *Copier* en *Propager à tous les masters*. Les données en question sont alors copiées une fois dans tous les masters. Elles ne restent pas synchronisées si vous les modifiez ensuite.

```tiles
## Copier la sélection | copy-paste | ⌘C
Exactement ce qui est sélectionné : des diagonales, des nœuds balisés, des ancres ou un mélange.
## Couper la sélection | cut | ⌘X
La retire de ce calque.
## Tout copier | copy-all
*Copier toutes les diagonales*, *toutes les balises* ou *tous les liens d’ancres*, dans le menu contextuel, prend tout le calque.
## Coller | paste | ⌘V
S’ajoute à ce qui est déjà là. Rien n’est supprimé.
```

```facts
Vers tous les masters: Maintenez [[⌥]] : les commandes *Copier…* deviennent *Propager … à tous les masters*.
Des balises sur d’autres nœuds: Sélectionnez autant de nœuds que vous en avez copié, puis collez. Cela fonctionne aussi dans un autre glyphe.
Une diagonale sur un autre trait: Copiez une seule diagonale, sélectionnez des nœuds de même structure et collez. Les coins, les extras, l’axe et le côté ancré se retrouvent aux endroits correspondants.
```
