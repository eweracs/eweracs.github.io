# Tags {#node-flags}

@lede Control specific aspects with more precision.

```tiles
## [Fix Point](#fix-point) | fix-point | F
Keeps a node in place.
## [Curve Flow](#curve-flow) | curve-flow
Changes how Italify continues a short curve.
## [Spine](#spine) | spine
Controls how inflecting curves transform.
## [No Curve Correction](#no-curve-correction) | no-curve-correction | N
Only slant a curve.
## [Inktrap](#inktrap) | inktrap | I
Keeps an ink trap at its size.
## [Terminal](#terminal) | terminal | C
Treats a straight segment as the end of a stroke.
```

Select the nodes in the [tagger](tagger) and press the key, or right-click for the *Tags* section. The same key takes the tag off again. Hold [[⌥]] to do either in all compatible masters at once. Tags can also be [copied and pasted](sync-masters).

## Fix Point {#fix-point}

Fix Point holds a node in place that sits between a curve and a line. Adjust its percentage to have it use a custom amount of correction.

```figure fix-point
caption: Dashed: the same curve without a Fix Point.
```

```facts
Goes on: A corner node of a curve, or a smooth node between a curve and a line. Not on a smooth node between two curves.
Marker: Teal square
Hold partly: Select the node and drag the knob beside the curve. Or click the knob and press [[↑]] [[↓]] for 1 %, with [[⇧]] for 10 %. With several nodes selected, one knob sets them all.
Remove: [[F]] or [[⌫]]
```

```more Doubled nodes, masters and export
- A doubled node behaves like a single one: click either of the two.
- Each master keeps its own amount. [At export](filter#export), an instance between masters gets an amount in between; a master without a Fix Point counts as 0 %.
```

## Curve Flow {#curve-flow}

Italify corrects a curve by its extremes. Where a curve ends before it reaches one, Italify works out how it would continue – the dashed line, up to its extreme (the diamond). If the result looks off, adjust that guess.

```figure curve-flow
caption: Turning the handle moves the assumed extreme, and the corrected curve with it. Dashed on the right: the curve without Curve Flow.
```

```facts
Goes on: A corner where a curve ends before its extreme. Terminals between two curves have [a control of their own](#terminal-curve-flow).
Adjust: Select the corner and drag the round handle or the extreme’s line. Or click either and press [[↑]] [[↓]] for 0.5°, with [[⇧]] for 5°. With several corners selected, one handle turns them all.
Marker: Teal diamond, once adjusted
Remove: [[⌫]] or *Reset Curve Flow*
```

## Spine {#spine}

Curves that contain an inflection can be corrected in unexpected ways. You can add extra control with the Spine tag.

```figure spine
caption: Adjust the line to control the spine. Dashed on the right: the spine at 100 %.
```

```facts
Goes on: A curve that bends one way, then the other, with or without nodes along it. Not on quadratic curves.
Adjust: Select a node or handle of the spine and drag either end of the line. Or click one and press [[↑]] [[↓]] for 1 %, with [[⇧]] for 10 %. With both sides of the spine selected, one line turns them both.
Default: 100 %. The line settles there when you come close.
Marker: Teal diamond, once adjusted
Remove: [[⌫]] or *Reset Spine*
```

```more Masters and export
- Each master keeps its own amount. [At export](filter#export), an instance between masters gets an amount in between; a master without one counts as 100 %.
```

## No Curve Correction {#no-curve-correction}

The curve is slanted and otherwise stays exactly as drawn.

```figure no-curve-correction
caption: Dashed: the same curve, corrected.
```

```facts
Goes on: Both end nodes of a curve segment
Marker: Yellow line along the curve
Overrides: [Fix Point](#fix-point), [Curve Flow](#curve-flow) and [Spine](#spine) on that curve
```

## Inktrap {#inktrap}

A short straight segment keeps its length and direction. It moves along so that it still sits between its corrected neighbours.

```figure inktrap
caption: The length of the trap in units. Dashed: without the tag.
```

```facts
Goes on: Both end nodes of a straight segment, both of them corners
Marker: Purple glow. Click anywhere inside it to select the trap.
Remove: [[I]] or [[⌫]]
```

## Terminal {#terminal}

A terminal is the straight cut at the end of a stroke. Use the [*Keep terminals*](filter#parameters) sliders to control what happens to its angle and position. Every terminal the filter recognises is drawn in green.

```tiles
## Found by Italify | terminal
A straight cut between two curves that head the same way. No tag needed.
## Tagged by you | terminal-tagged | C
Any other straight segment between two corners.
## Opted out | terminal-off | C
Press the key on a terminal Italify found, and it becomes an ordinary segment.
```

```more Open corners, doubled nodes and automatic detection
- Open corners and doubled nodes are fine: Italify looks past them to the visible cut.
- *Clear all Tags* hands the layer’s terminals back to automatic detection. To switch the detection off altogether, use the [advanced settings](filter#hidden-settings).
- An [anchor](anchor-links) linked to a node of a terminal follows it completely, sideways and up or down.
```

### A terminal’s own angle and position {#terminal-settings}

Hover over a terminal and click [[icon:button-settings]] to use custom values that override the filter’s.

```figure terminal-settings
caption: Dashed: Angle 0 %, Position 100 %.
```

```facts
Angle: At 0 %, the angle the correction leads to. At 100 %, the cut keeps the angle it has to its stroke in the upright.
Position: At 0 %, the cut moves along with the corrected curves. At 100 %, it stays where a plain slant puts it.
Grey value: Comes from the filter. Once you change it, it is the terminal’s own, and [[↺]] resets it.
Several: Select them first, or [[⇧]]-click more while the settings are open. *Mixed* means that their values differ.
Marker: The button stays filled: [[icon:button-settings-own]]
Remove: [[↺]] at the top of the settings resets angle and position. With the terminal selected, [[⌫]] or *Remove Custom Terminal Settings* resets these and its Curve Flow.
```

```more Horizontal and vertical cuts, masters and export
- A horizontal or vertical cut ignores the filter’s sliders and stays at Angle 0 %, Position 100 %, until you give it values of its own.
- Hold [[⌥]] to set or remove the values in all compatible masters.
- [At export](filter#export), the values are interpolated between masters. A master where the terminal has none contributes the filter’s.
```

### A terminal’s Curve Flow {#terminal-curve-flow}

Between two curves, Italify sets the [Curve Flow](#curve-flow) by itself: the two extreme lines lie as far apart as the stroke is thick. To change it, hover over the terminal and click [[icon:button-curve-flow]].

```figure terminal-curve-flow
caption: Dashed on the right: both sides on Auto.
```

1. **Diamond or line** – moves one side. It snaps back to Auto when you come close. With [[⇧]], the other side moves by as much the opposite way.
2. **Shaded area** – moves both sides together, keeping their distance.
3. **Auto** – lit while neither side is adjusted. Click it to bring both back.

```facts
Percentage: The distance between the lines, as a share of the stroke’s thickness. It follows the outline when you edit it.
Several: Select them first, or [[⇧]]-click more while it is open. Dragging one sets them all.
All masters: Hold [[⌥]] as you let go
Close: Click the button again or anywhere else, or press [[Esc]]
```
