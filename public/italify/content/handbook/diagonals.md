# Diagonals {#diagonal-marks}

@lede Slanting makes one leg of a *v* heavier and the other lighter. Tagged as a diagonal, a stroke keeps its weight.

## What a diagonal is {#diagonals}

Four **corners** that frame a stroke, plus any nodes along it. The filter corrects them together.

```figure diagonal
```

```facts
Green: Corners
Blue: Everything else that belongs to the diagonal, with its axis down the middle
Pink: An [anchored edge](#anchor-edges) or [hinge corners](#hinge-corners)
Orange: The diagonal is selected. Click the coloured area to select one, [[⇧]]-click for several.
Red: The diagonal is [corrupted](#corruption)
```

## Creating and deleting diagonals {#creating-diagonals}

```facts
One: Select its nodes – at least four – and press [[D]]. Italify picks the corners, the rest become [extras](#extras).
All at once: Right-click and choose *Auto-Tag Diagonals*, or use the [Glyph → Italify menu](glyph-menu) for many glyphs. Existing diagonals stay as they are.
All masters: Hold [[⌥]]
Delete: Select the diagonal and press [[⌫]]. *Clear all Diagonals* in the context menu removes all of the layer’s diagonals.
```

```more When a diagonal can’t be added
- Its middle has to lie inside the black.
- Two diagonals can share two nodes at most.
- An extra belongs to one diagonal only.
```

## Anchored edges {#anchor-edges}

A diagonal is corrected around its centre, so both edges move a little. An anchored edge stays put, and the other edge takes the whole correction.

```figure anchored-edge
caption: Dashed: corrected around the centre.
```

```facts
Set: Click an edge and press [[A]]. [[⇧]]-click the edges of other diagonals first to anchor them all.
Marker: Pink edge
Automatic: A new diagonal on the outside of the glyph gets its outer edge anchored.
Limit: One per diagonal, and not together with hinge corners
```

## Hinge corners {#hinge-corners}

Two opposite corners stay put, and the stroke changes its angle instead. This keeps the diagonal of a *z* attached to its bars.

```figure hinge-corners
caption: Dashed: without hinge corners.
```

```facts
Set: Select one corner, or two opposite ones, and press [[H]]. Works on several diagonals at once.
Marker: Pink rings, joined by a dashed line
```

## Extras {#extras}

Nodes along the stroke that aren’t corners, such as those where the crossbar meets the legs of an *A*. As extras, they move along with the diagonal.

```figure extras
caption: Dashed: without extras, the correction doesn’t reach the legs.
```

```facts
Add: Select the diagonal and the nodes, then press [[E]]
Remove: Select the extras and press [[E]]
Handles: Can be extras, too, if their node belongs to the diagonal. Their curve is then left out of the curve correction.
```

## Flipping the axis {#flip-axis}

The axis shows which way the stroke runs. Very heavy strokes can be wider than they are long, and Italify may pick the wrong direction. Select the diagonal and click [[icon:button-flip]] in its middle.

```figure flip-axis
caption: The number is the thickness of the stroke, which is 281 in the upright. Dashed: with the wrong axis.
```

## Fixing corners {#corner-swap}

```gestures
swap-corner: **Wrong corner?** Drag its halo onto the right node. The old corner becomes an extra.
rebuild-corner: **Corner missing?** Point at a red edge and drag the dot onto the node that should replace it.
```

### Corrupted diagonals {#corruption}

A diagonal turns red when it no longer has four corners, for example after *Remove Overlap* or after deleting a node.

```facts
Repair all: *Resolve corrupted Diagonals* in the context menu rebuilds what it can and removes the rest.
Remove a corner: Click it and press [[⌫]]
```
