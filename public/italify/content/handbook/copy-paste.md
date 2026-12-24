# Copy, paste & propagate {#copy-paste}

@lede Tag one layer, and reuse the work in others – by copying it, or by linking masters so that they share it.

## Copying and pasting {#copying}

```tiles
## Copy the selection | copy-paste | ⌘C
Exactly what is selected: diagonals, tagged nodes, anchors or a mix.
## Cut the selection | cut | ⌘X
Takes it off this layer.
## Copy all | copy-all
*Copy all Diagonals*, *Tags* or *Anchor Links* in the context menu takes the whole layer.
## Paste | paste | ⌘V
Adds to what is there. Nothing is removed.
```

```facts
Tags onto other nodes: Select as many nodes as you copied, then paste. This also works in another glyph.
A diagonal onto another stroke: Copy a single diagonal, select nodes of the same structure, and paste. Corners, extras, the axis and the anchored edge end up in the matching places.
```

## Working across masters {#masters}

Hold [[⌥]] with almost any command to run it in all compatible masters, including brace and bracket layers. *Copy all…* becomes *Propagate … to all Masters*. Layers with an incompatible outline are skipped.

```tiles
## Propagate | propagate | ⌥
Gives every master a **copy**. Each can then be changed on its own.
## [Link masters](#linked-masters) | link-masters
The masters **read** the data of one source. Change it there, and it changes everywhere.
```

```facts
Many glyphs: Use *Propagate to all Masters* in the [Glyph → Italify menu](glyph-menu).
Check a diagonal: [[⌥]]-click it to select its nodes in all masters.
```

## Linked masters {#linked-masters}

Set up links for the whole font under *Glyph → Italify → Link Masters…*

```facts
Source: Where the selected masters take their data from. *Own Data* means no link.
Link: *All*, or only *Diagonals*, *Tags* or *Anchor Links*
Link all to: Links every other master to one source.
Existing data: Linking removes the masters’ own data; Italify asks first. Unlinking leaves them a copy.
```

On a linked master, everything from the source is grey and can’t be edited. If a glyph needs data of its own, right-click and click the kind under **Source** to unlink it on that layer. Click it again to return to the source.

```more Links in detail
- Links work the same in the Edit View and at export.
- A source always has its own data. If you choose a linked master as a source, its own link is removed, and masters that were linked to it follow.
- A layer whose outline doesn’t match the source keeps its own data. The context menu says so.
```
