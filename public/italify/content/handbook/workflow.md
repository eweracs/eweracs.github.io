# A typical workflow {#workflow}

@lede Italify works best late in a project. The more settled the upright, the less you have to do twice.

## 1. Start from a finished upright {#upright}

Clean paths give the best results: nodes on extremes, balanced handles, connected paths. See the [tips](tips).

## 2. Tag the diagonals {#bulk-tag}

Select all glyphs of **one master**, ideally a light one, and choose *Glyph → Italify → Auto → [Tag Diagonals](glyph-menu)*. The other masters follow in step 8.

## 3. Link the anchors {#anchors}

Choose *Glyph → Italify → Auto → [Link Anchors](anchor-links)*, so that accents follow the correction.

## 4. Review diagonals and anchor links {#review}

Go through all glyphs with the [tagger](tagger) and refine where needed:

```tiles
## [Missing diagonal](diagonals#creating-diagonals) | diagonal | D
Select the nodes and add it.
## [Anchored edge](diagonals#anchor-edges) | anchored-edge | A
One edge must stay in place, as on the outside of a *V*.
## [Hinge corners](diagonals#hinge-corners) | hinge-corners | H
Two corners must stay in place, as in a *Z*.
## [Extras](diagonals#extras) | extras | E
More nodes than the four corners belong to a diagonal.
## [Unwanted link](anchor-links#linking) | anchor-unlink | ⌫
Select the anchor and remove its links.
## [Link direction](anchor-links#linking) | anchor-direction | icon:button-direction
Switch the movement direction of anchors linked to curve intersections.
```

## 5. Tag the exceptions {#node-tags}

Use the appropriate [tags](tags) to adjust exceptions:

```tiles
## [Fix Point](tags#fix-point) | fix-point | F
Control how much a specific node moves.
## [Curve Flow](tags#curve-flow) | curve-flow
Adjust the transformation of short curve segments.
## [Inktrap](tags#inktrap) | inktrap | I
Keep ink trap lengths in place.
## [Terminal](tags#terminal) | terminal | C
Control the shape of your letters’ terminals.
```

## 6. Set the parameters {#tune}

Open *Filter → Italify*, set an angle, and judge the [sliders](filter#parameters) by the preview. In the tagger, hold [[Space]] and [[⇧]] for a quick preview.

## 7. Save the parameters {#scope}

[Save](filter#saving-parameters) them for the font, and other values where they are needed: for a master, a glyph or a [group](groups) such as the round letters.

## 8. Bring it to the other masters {#propagate}

Once you have checked that your diagonals, anchor links and tags are in place, either [propagate or link](copy-paste#masters) the metadata to the other masters. Propagating simply copies the data and lets you edit it in the other masters, while linking keeps everything in sync (for compatible glyphs). You can locally unlink a layer and edit the data if needed.

```tiles
## Propagate | propagate
Every master gets a copy. Make adjustments in other masters where necessary.
## [Link masters](copy-paste#linked-masters) | link-masters
All masters read the same source.
```

## 9. Duplicate the masters {#duplicate}

**Important:** A duplicated master is not activated. If you have used credits on your masters, make the **activated originals** the italics and keep the new duplicates as your uprights.

Set the italic angle of the new italic masters. With [*Generate from*](filter#generate-from), they can be updated whenever the upright changes.

## 10. Apply, or run at export {#apply}

```tiles
## [Apply](filter) | filter
Use the Italify filter in your masters, where you can adjust by hand if needed.
## [Run at export](filter#export) | export
Instead of duplicating your masters, run Italify on export, which allows for rapid testing while the upright sources are still in development.
```
