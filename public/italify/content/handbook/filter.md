# The filter {#filter}

@lede *Filter → Italify* slants the selected glyphs and corrects them. The preview shows what *Apply* will give you.

## The dialogue {#dialogue}

```explore filter-window
hint: Point at a part of the window to see what it does. | Tap a part of the window to see what it does.
## Angle | angle
How far to slant, in degrees. [[↺]] takes the master’s italic angle. With the lock closed, the current layer’s angle is used at all times.
[→ Angle](#angle)
## Generate from | generate-from
Rebuilds the layer from another master every time the filter runs. Change the upright, run the filter again, and the italic is up to date.
[→ Generating a layer from another master](#generate-from)
## Save for | save-for
Keeps the slider values for the font, a master, a glyph, a layer or a group. The line above tells you which values are in effect, and the **⋯** menu removes them.
[→ Saving parameters](#saving-parameters)
## Curve correction | curve-correction
Slanting distorts the weight and shape of curves. This corrects them. Depending on the angle and the design, a value between 40 and 70 % usually works best.
[→ Curve correction](#curve-correction)
## Keep terminals | keep-terminals
What happens to the cut at the end of a stroke when the curves beside it are corrected: how much of its angle it keeps, and whether it stays in place or moves with the curve correction.
[→ Keep terminals](#keep-terminals)
## Diagonal correction | diagonal-correction
Slanting makes some diagonals heavier and others lighter. This keeps their weight. It only acts on tagged diagonals.
[→ Diagonal correction](#diagonal-correction)
## Stem compensation | stem-compensation
A slanted stem is a little thinner than an upright one. This widens the whole glyph to make up for it.
[→ Stem compensation](#stem-compensation)
## Keep nodes on extremes | keep-extremes
Place nodes back on curve extremes, wherever that is possible.
[→ Keep nodes on extremes](#keep-extremes)
## Menu | menu
Holds *Copy PreFilter Parameter*, which you can use on export, and the [*Settings and Licences…*](settings) window.
[→ Using Italify at export](#export)
```

## Parameters {#parameters}

#### Angle {#angle} | degrees | default 0°

[[↺]] takes the master’s italic angle. Close the lock to use the current layer’s angle at all times.

#### Curve correction {#curve-correction} | 0–100 % | default 100 %

Depending on the angle and the design, a value between 40 to 70% usually works best. Steep angles work better with less correction.

```figure curve-correction
caption: Dashed: just slanted.
```

#### Keep terminals {#keep-terminals} | default Angle 0 % | default Position 100 %

Control how the cut at the end of a segment is treated, after its adjoining curves are corrected.

```figure keep-terminals
caption: Dashed: Angle 0 %, Position 100 %.
```

```facts
Angle: At 0 %, the cut is slanted. At 100 %, it keeps the angle it has to its stroke in the upright.
Position: At 0 %, the cut moves along with the corrected curves. At 100 %, it stays where the slant puts it.
Applies to: Cuts at an angle. Horizontal and vertical ones always stay at the defaults.
Exceptions: Give a terminal [values of its own](tags#terminal-settings), or [tag](tags#terminal) one Italify didn’t find.
```

#### Diagonal correction {#diagonal-correction} | 0–100 % | default 100 %

Control the weight correction for slanted diagonal stems. It only acts on [tagged diagonals](diagonals).

```figure diagonal-correction
caption: The numbers are the thickness of each leg. Dashed: just slanted.
```

#### Stem compensation {#stem-compensation} | 0–100 % | default 0 %

A slanted stem is a little thinner than an upright one. This widens the whole glyph to make up for it, together with its advance width.

Useful for perfectly maintaining contrast, for subsequent adjustments with RMX tools.

```figure stem-compensation
caption: Thickness of the stem, and advance width. Dashed: at 0 %.
```

#### Keep nodes on extremes {#keep-extremes} | on / off | default off

Place nodes back on curve extremes, wherever that is possible. You can adjust the tolerance in the advanced settings.

```figure keep-extremes
caption: Where the outline would move by more than the [tolerance](#hidden-settings), the node stays where it is.
```

## Generating a layer from another master {#generate-from}

Tick *Generate from* to rebuild a layer from another master every time the filter runs. When the upright changes, run the filter again and the italic is up to date.

```facts
Tags: Diagonals, tags and anchor links are read from the **source**.
Parameters: The [saved parameters](#saving-parameters) of the generated layer apply.
Caution: Whatever you draw on the generated layer is replaced the next time. Untick *Generate from* before you retouch it.
Many glyphs: Select them all, or use [*Glyph → Italify → Generate from…*](glyph-menu)
At export: Plays no part
```

## Saving parameters {#saving-parameters}

Set the sliders, choose under **Save for:** what they apply to, and press *Save*. If several apply to a glyph, the most specific one wins:

```chain
Layer | Glyph | [Group](groups) | Master | Font | Global
caption: *Global* applies as long as nothing is saved, and keeps the last slider positions.
```

```figure save-parameters
caption: The line above *Save for* tells you which values are in effect.
```

```facts
Remove: The **⋯** menu, *Clear parameters for…*
Several glyphs: *Multiple parameters set* means that their values differ.
At export: Saved values take precedence over those in the instance’s parameter.
```

## Using Italify at export {#export}

Keep your sources upright and let Italify slant the instances. Add a `PreFilter` parameter to an instance in *Font Info → Exports*. The easiest way: set the sliders in the dialogue, choose *Copy PreFilter Parameter* from the menu at the bottom left, and paste it there.

```
Italify;angle:9.5;curveCorrection:0.8;keepTerminalAngle:1
```

**Important:** Use `PreFilter`, not `Filter`. A `Filter` runs after overlaps are removed, which can break your tags.

```more All arguments
Anything you leave out takes the value in brackets.

- `angle` – in degrees (0)
- `curveCorrection`, `diagonalCorrection` – 0 to 1 (1)
- `stemCompensation` – 0 to 1 (0)
- `keepTerminalAngle` – 0 to 1 (0)
- `keepTerminalPosition` – 0 to 1 (1)
- `keepExtremes` – 1 or 0 (0)
- `taggedDiagonalsOnly` – 1 or 0 (1), see [advanced settings](#hidden-settings)
- `autoDetectTerminals` – 1 or 0 (1), see [advanced settings](#hidden-settings)
- `include` or `exclude` – glyph names, separated by commas, with `*` as a wildcard: `exclude:A,B,*-ar`. If both are given, `include` is used.
```

```more Instances between masters
- Saved parameters are interpolated: halfway between a master at 40 % and one at 100 %, an instance gets 70 %. Beyond the outermost master, its values stay as they are.
- So are the amounts of a [Fix Point](tags#fix-point), a [Spine](tags#spine), a [Curve Flow](tags#curve-flow) (when every master has one) and a [terminal’s settings](tags#terminal-settings).
- Diagonals and all other tags come from the first master the instance is made from.
- With master credits, every master the instance is made from has to be [activated](settings#licences). A time pass covers all instances.
```

## Advanced settings {#hidden-settings}

These are in [*Settings and Licences… → Advanced*](settings#advanced) and apply to all fonts.

```facts
Flatten intersections: On. Where the correction would push an outline past a short line at a tight junction, both nodes are placed on the same spot instead. The masters stay compatible.
Correct tagged diagonals only: On. Switched off, all straight diagonal segments are corrected, with unpredictable results.
Auto-detect terminals: On. Switched off, only the [terminals](tags#terminal) you tag are kept.
Auto-link anchors to: All but corner nodes. What [Auto-Link Anchors](anchor-links#auto-link) may link to.
Keep nodes on extremes – tolerance: 1 unit. How far the outline may move for a node to get onto its extreme.
```

```more Setting them from a script
The keys are `flattenIntersections`, `taggedDiagonalsOnly`, `autoDetectTerminals`, `autoLinkSmoothNodes`, `autoLinkCornerNodes`, `autoLinkPathIntersections`, `autoLinkCurveIntersections` and `keepExtremesTolerance`, each starting with `com.eweracs.italify.`: `Glyphs.defaults["com.eweracs.italify.flattenIntersections"] = False`
```
