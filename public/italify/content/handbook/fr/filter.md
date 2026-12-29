# Le filtre {#filter}

@lede *Filtre → Italify* incline les glyphes sélectionnés et les corrige. L’aperçu montre ce que donnera *Appliquer*.

## La fenêtre {#dialogue}

```explore filter-window
hint: Survolez une partie de la fenêtre pour voir ce qu’elle fait. | Touchez une partie de la fenêtre pour voir ce qu’elle fait.
## Angle | angle
L’inclinaison, en degrés. [[↺]] reprend l’angle italique du master. Cadenas fermé, c’est toujours l’angle du calque actuel qui est utilisé.
[→ Angle](#angle)
## Générer depuis | generate-from
Reconstruit le calque à partir d’un autre master à chaque exécution du filtre. Modifiez le romain, exécutez de nouveau le filtre, et l’italique est à jour.
[→ Générer un calque depuis un autre master](#generate-from)
## Pour | save-for
Conserve les valeurs des curseurs pour la police, un master, un glyphe, un calque ou un groupe. La ligne du dessus indique quelles valeurs s’appliquent, et le menu **⋯** permet de les supprimer.
[→ Enregistrer les paramètres](#saving-parameters)
## Correction des courbes | curve-correction
L’inclinaison déforme la graisse et la forme des courbes. Ce réglage les corrige. Selon l’angle et le dessin, une valeur entre 40 et 70 % convient généralement le mieux.
[→ Correction des courbes](#curve-correction)
## Conserver les terminaisons | keep-terminals
Ce qu’il advient de la coupe à l’extrémité d’un trait lorsque les courbes voisines sont corrigées : quelle part de son angle elle conserve, et si elle reste en place ou suit la correction des courbes.
[→ Conserver les terminaisons](#keep-terminals)
## Correction des diagonales | diagonal-correction
L’inclinaison épaissit certaines diagonales et en affine d’autres. Ce réglage préserve leur graisse. Il n’agit que sur les diagonales balisées.
[→ Correction des diagonales](#diagonal-correction)
## Compensation des fûts | stem-compensation
Un fût incliné est un peu plus fin qu’un fût droit. Ce réglage élargit tout le glyphe pour compenser.
[→ Compensation des fûts](#stem-compensation)
## Conserver les extrêmes | keep-extremes
Replace les nœuds sur les extrêmes des courbes, partout où c’est possible.
[→ Conserver les extrêmes](#keep-extremes)
## Menu | menu
Contient *Copier le paramètre PreFilter*, à utiliser pour l’exportation, et la fenêtre [*Réglages et licences…*](settings).
[→ Utiliser Italify à l’exportation](#export)
```

## Paramètres {#parameters}

#### Angle {#angle} | degrés | par défaut 0°

[[↺]] reprend l’angle italique du master. Fermez le cadenas pour toujours utiliser l’angle du calque actuel.

#### Correction des courbes {#curve-correction} | 0–100 % | par défaut 100 %

Selon l’angle et le dessin, une valeur entre 40 et 70 % convient généralement le mieux. Les angles prononcés demandent moins de correction.

```figure curve-correction
caption: En pointillé : seulement incliné.
```

#### Conserver les terminaisons {#keep-terminals} | par défaut Angle 0 % | par défaut Position 100 %

Détermine le traitement de la coupe à l’extrémité d’un segment, une fois les courbes adjacentes corrigées.

```figure keep-terminals
caption: En pointillé : Angle 0 %, Position 100 %.
```

```facts
Angle: À 0 %, la coupe est inclinée. À 100 %, elle garde l’angle qu’elle forme avec son trait dans le romain.
Position: À 0 %, la coupe se déplace avec les courbes corrigées. À 100 %, elle reste là où l’inclinaison la place.
S’applique à: Les coupes obliques. Les coupes horizontales et verticales gardent toujours les valeurs par défaut.
Exceptions: Donnez à une terminaison [ses propres valeurs](tags#terminal-settings), ou [balisez](tags#terminal) celle qu’Italify n’a pas trouvée.
```

#### Correction des diagonales {#diagonal-correction} | 0–100 % | par défaut 100 %

Détermine la correction de graisse des diagonales inclinées. N’agit que sur les [diagonales balisées](diagonals).

```figure diagonal-correction
caption: Les nombres indiquent l’épaisseur de chaque jambe. En pointillé : seulement incliné.
```

#### Compensation des fûts {#stem-compensation} | 0–100 % | par défaut 0 %

Un fût incliné est un peu plus fin qu’un fût droit. Ce réglage élargit tout le glyphe pour compenser, chasse comprise.

Utile pour conserver exactement le contraste, en vue de réglages ultérieurs avec les RMX Tools.

```figure stem-compensation
caption: Épaisseur du fût, et chasse. En pointillé : à 0 %.
```

#### Conserver les extrêmes {#keep-extremes} | activé / désactivé | par défaut désactivé

Replace les nœuds sur les extrêmes des courbes, partout où c’est possible. La tolérance se règle dans les réglages avancés.

```figure keep-extremes
caption: Là où le contour se déplacerait de plus que la [tolérance](#hidden-settings), le nœud reste où il est.
```

## Générer un calque depuis un autre master {#generate-from}

Cochez *Générer depuis* pour reconstruire un calque à partir d’un autre master à chaque exécution du filtre. Quand le romain change, exécutez de nouveau le filtre, et l’italique est à jour.

```facts
Balises: Les diagonales, les balises et les liens d’ancres sont lus dans la **source**.
Paramètres: Ce sont les [paramètres enregistrés](#saving-parameters) du calque généré qui s’appliquent.
Attention: Tout ce que vous dessinez sur le calque généré est remplacé la fois suivante. Décochez *Générer depuis* avant de le retoucher.
Plusieurs glyphes: Sélectionnez-les tous, ou utilisez [*Glyphe → Italify → Générer depuis…*](glyph-menu)
À l’exportation: Sans effet
```

## Enregistrer les paramètres {#saving-parameters}

Réglez les curseurs, choisissez sous **Pour :** à quoi ils s’appliquent, puis cliquez sur *Enregistrer*. Si plusieurs jeux de paramètres concernent un glyphe, le plus spécifique l’emporte :

```chain
Calque | Glyphe | [Groupe](groups) | Master | Police | Global
caption: *Global* s’applique tant que rien n’est enregistré, et garde les dernières positions des curseurs.
```

```figure save-parameters
caption: La ligne au-dessus de *Pour* indique quelles valeurs s’appliquent.
```

```facts
Supprimer: Dans le menu **⋯**, *Supprimer les paramètres pour…*
Plusieurs glyphes: *Plusieurs jeux de paramètres* signifie que leurs valeurs diffèrent.
À l’exportation: Les valeurs enregistrées priment sur celles du paramètre de l’instance.
```

## Utiliser Italify à l’exportation {#export}

Gardez vos sources en romain et laissez Italify incliner les instances. Ajoutez un paramètre `PreFilter` à une instance dans *Informations de police → Exportations*. Le plus simple : réglez les curseurs dans la fenêtre du filtre, choisissez *Copier le paramètre PreFilter* dans le menu en bas à gauche, puis collez-le à cet endroit.

```
Italify;angle:9.5;curveCorrection:0.8;keepTerminalAngle:1
```

**Important :** utilisez `PreFilter`, et non `Filter`. Un `Filter` s’exécute après la suppression des chevauchements, ce qui peut casser vos balises.

```more Tous les arguments
Tout argument omis prend la valeur entre parenthèses.

- `angle` – en degrés (0)
- `curveCorrection`, `diagonalCorrection` – de 0 à 1 (1)
- `stemCompensation` – de 0 à 1 (0)
- `keepTerminalAngle` – de 0 à 1 (0)
- `keepTerminalPosition` – de 0 à 1 (1)
- `keepExtremes` – 1 ou 0 (0)
- `taggedDiagonalsOnly` – 1 ou 0 (1), voir les [réglages avancés](#hidden-settings)
- `autoDetectTerminals` – 1 ou 0 (1), voir les [réglages avancés](#hidden-settings)
- `include` ou `exclude` – des noms de glyphes séparés par des virgules, avec `*` comme caractère générique : `exclude:A,B,*-ar`. Si les deux sont présents, c’est `include` qui est utilisé.
```

```more Instances entre les masters
- Les paramètres enregistrés sont interpolés : à mi-chemin entre un master à 40 % et un autre à 100 %, une instance reçoit 70 %. Au-delà du dernier master, ses valeurs restent inchangées.
- Il en va de même pour les valeurs d’un [point fixe](tags#fix-point), d’une [courbe centrale](tags#spine), d’un [flux de courbe](tags#curve-flow) (lorsque chaque master en a un) et des [réglages d’une terminaison](tags#terminal-settings).
- Les diagonales et toutes les autres balises proviennent du premier master dont l’instance est issue.
- Avec des crédits de master, chaque master dont l’instance est issue doit être [activé](settings#licences). Un pass couvre toutes les instances.
```

## Réglages avancés {#hidden-settings}

Ils se trouvent sous [*Réglages et licences… → Avancé*](settings#advanced) et s’appliquent à toutes les polices.

```facts
Aplatir les intersections: Activé. Là où, dans une jonction serrée, la correction pousserait un contour au-delà d’une ligne courte, les deux nœuds sont placés au même endroit. Les masters restent compatibles.
Corriger uniquement les diagonales balisées: Activé. Désactivé, tous les segments diagonaux droits sont corrigés, avec des résultats imprévisibles.
Détecter les terminaisons automatiquement: Activé. Désactivé, seules les [terminaisons](tags#terminal) que vous balisez sont conservées.
Lier les ancres automatiquement à: Tout sauf les nœuds angulaires. Ce à quoi [*Lier les ancres automatiquement*](anchor-links#auto-link) peut lier une ancre.
Conserver les extrêmes – tolérance: 1 unité. De combien le contour peut se déplacer pour qu’un nœud atteigne son extrême.
```

```more Les définir depuis un script
Les clés sont `flattenIntersections`, `taggedDiagonalsOnly`, `autoDetectTerminals`, `autoLinkSmoothNodes`, `autoLinkCornerNodes`, `autoLinkPathIntersections`, `autoLinkCurveIntersections` et `keepExtremesTolerance`, chacune précédée de `com.eweracs.italify.` : `Glyphs.defaults["com.eweracs.italify.flattenIntersections"] = False`
```
