# A typical workflow {#workflow}

@lede Italify works at any stage in your project, and you can minimise doing work twice.

## 1. Start from a finished upright {#upright}

Clean paths give the best results: nodes on extremes, balanced handles, connected paths. See the [tips](tips).

```figure flow-upright
alt: A node moves onto its extreme, uneven handles are balanced, and a shoulder is joined with its stem into one path, with an open corner.
```

## 2. Tag the diagonals {#bulk-tag}

Select all glyphs of **one master**, ideally a light one, and choose *Glyph → Italify → Auto → [Tag Diagonals](glyph-menu)*. The other masters follow in step 8.

```figure flow-diagonals
alt: Three selected glyphs get their diagonals tagged from the Glyph menu.
```

## 3. Link the anchors {#anchors}

Choose *Glyph → Italify → Auto → [Link Anchors](anchor-links)*, so that accents follow the correction.

```figure flow-anchors
alt: The anchors of three selected glyphs are linked from the Glyph menu.
```

## 4. Review diagonals and anchor links {#review}

Go through all glyphs with the [tagger](tagger) and refine where needed:

```showcase
## [Missing diagonal](diagonals#creating-diagonals) | add-diagonal | D
Select the nodes and add it.
## [Anchored edge](diagonals#anchor-edges) | anchor-edge | A
One edge must stay in place, as on the outside of a *V*.
## [Hinge corners](diagonals#hinge-corners) | set-hinge | H
Two corners must stay in place, as in a *Z*.
## [Extras](diagonals#extras) | add-extras | E
More nodes than the four corners belong to a diagonal.
## [Unwanted link](anchor-links#linking) | remove-link | ⌫
Select the anchor and remove its links.
## [Link direction](anchor-links#linking) | link-direction | icon:button-direction
Switch the movement direction of anchors linked to curve intersections.
```

## 5. Tag the exceptions {#node-tags}

Use the appropriate [tags](tags) to adjust exceptions:

```showcase
## [Fix Point](tags#fix-point) | use-fix-point | F
Control how much a specific node moves.
## [Curve Flow](tags#curve-flow) | use-curve-flow
Adjust the transformation of short curve segments.
## [Spine](tags#spine) | use-spine
Control how inflecting curves transform.
## [Inktrap](tags#inktrap) | use-inktrap | I
Keep ink trap lengths in place.
## [Terminal](tags#terminal) | use-terminal | C
Control the shape of your letters’ terminals.
```

## 6. Set the parameters {#tune}

Open *Filter → Italify*, set an angle, and judge the [sliders](filter#parameters) by the preview. In the tagger, hold [[Space]] and [[⇧]] for a quick preview.

```figure flow-parameters
alt: The Italify filter opens beside the letters n, o, v and a. The angle is set to 12 degrees, then the sliders for curves, terminals and diagonals are moved up from 0 one after the other, with a close look at the top of the a for the terminals and at the v for the diagonals.
```

## 7. Save the parameters {#scope}

[Save](filter#saving-parameters) them for the font, and other values where they are needed: for a master, a glyph or a [group](groups) such as the round letters.

```figure save-parameters
alt: A slider is moved, a group is chosen under Save for, and the values are saved.
```

## 8. Bring it to the other masters {#propagate}

Once you have checked that your diagonals, anchor links and tags are in place, either [link or propagate](sync-masters#masters) the metadata to the other masters. Linking keeps everything in sync (for compatible glyphs). You can locally unlink a layer and edit the data if needed. Propagating simply copies the data once and lets you edit it in the other masters.

```gestures
flow-link: **[Link masters](sync-masters#linked-masters).** All masters read the same source.
flow-propagate: **Propagate.** Every master gets a copy. Make adjustments in other masters where necessary.
```

## 9. Duplicate the masters {#duplicate}

**Important:** A duplicated master is not activated. If you have used credits on your masters, make the **activated originals** the italics and keep the new duplicates as your uprights.

Set the italic angle of the new italic masters. With [*Generate from*](filter#generate-from), they can be updated whenever the upright changes.

```figure flow-duplicate
alt: An activated master is duplicated. The two change places, then the original becomes the italic, and the copy stays as the upright.
```

## 10. Apply, or run at export {#apply}

```gestures
flow-apply: **[Apply](filter).** Use the Italify filter in your masters, where you can adjust by hand if needed.
flow-export: **[Run at export](filter#export).** Instead of duplicating your masters, run Italify on export, which allows for rapid testing while the upright sources are still in development.
```
