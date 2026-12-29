# Italify Python API

@lede Author diagonals, tags and anchor links from Macro-panel scripts and batch jobs – the same metadata the tagger writes, scripted.

```toc
1. [Overview](#overview)
2. [Installation](#installation)
3. [Results & strict mode](#results)
4. [Quick start](#quick-start)
5. [Reading tags](#reads)
6. [Diagonals](#diagonals)
7. [Corner roles](#corner-roles)
8. [Extras](#extras)
9. [Diagonal objects](#diagonal-objects)
10. [Tags](#tags)
11. [Anchor links](#anchor-links)
12. [Bulk operations](#bulk)
13. [Transfer between fonts](#transfer)
14. [Correction](#correction)
15. [Refusal reasons](#refusals)
```

## Overview {#overview}

The `italify` module exposes the [Tagger](handbook/tagger#tagger)’s authoring verbs to Python. It accesses the same methods the items in the [Glyph → Italify menu](handbook/glyph-menu#glyph-menu) use. A script therefore writes the exact `userData` the filter reads – and, like the tool, it only writes metadata, with one exception: the [`correct`](#correction) verb runs the filter’s actual correction pass, so a script can drive the whole tag-then-correct workflow headless.

## Installation {#installation}

Install the Italify plugin from the Plugin Manager and relaunch Glyphs once. You can then write:

```python
import italify
```

## Results & strict mode {#results}

Every **mutating** call returns an `ItalifyResult`:

- it is **truthy on success**, falsy on refusal – so `if italify.add_diagonal(…):` reads naturally;
- `.diagonal_id` is the new diagonal’s UUID string (for `add_diagonal` / `add_diagonal_explicit`), otherwise `None`;
- `.count` is how many things the call touched – masters mirrored to, diagonals repaired, segments tagged;
- on refusal, `.reason` is a [machine code](#refusals) and `.message` a human-readable sentence.

Refusals are **returned, not raised**, by default. Set `italify.strict = True` (module-wide) or pass `strict=True` to a single call to make a refusal raise `ItalifyError` (carrying the same `.reason` / `.message`) instead. Read calls return plain values – lists, tuples, or booleans.

Every mutating call is **one undo step**. Most accept an `all_masters=True` keyword that fans the change out to compatible layers of the glyph in the same step – the scripted equivalent of the tool’s [[⌥]] modifier; incompatible layers are skipped, and so are masters that read that kind of data from another master ([linked masters](handbook/sync-masters#linked-masters)).

## Quick start {#quick-start}

```python
import italify

layer = Glyphs.font.selectedLayers[0]

# Tag a diagonal from the current node selection.
r = italify.add_diagonal(layer, layer.selection)
if r:
    print("tagged diagonal", r.diagonal_id)
    # Pin one edge of it.
    a, b = layer.selection[0], layer.selection[1]
    italify.set_anchored_edge(layer, r.diagonal_id, a, b)
else:
    print("refused:", r.reason, "–", r.message)

# Or let the auto-tagger do the whole layer, then mirror to all masters.
italify.auto_tag(layer)
italify.propagate_diagonals(layer)
```

## Reading tags {#reads}

Read calls never refuse; they return plain values.

**`diagonal_ids(layer)`**

Every diagonal tagged on the layer.

*Parameters:*

- `layer` (`GSLayer`)

*Returns:*

- `list[str]` – the diagonal-id (UUID) strings, sorted

**`corners(layer, diagonal_id)`**

A diagonal’s corner nodes.

*Parameters:*

- `layer` (`GSLayer`)
- `diagonal_id` (`str`) – the diagonal’s UUID

*Returns:*

- `list[GSNode]` – the (up to four) corner nodes

**`extras(layer, diagonal_id)`**

A diagonal’s non-corner member nodes.

*Parameters:*

- `layer` (`GSLayer`)
- `diagonal_id` (`str`) – the diagonal’s UUID

*Returns:*

- `list[GSNode]` – the member nodes that aren’t corners (on- and off-curve)

**`is_corrupted(layer, diagonal_id)`**

Whether a diagonal’s tags still form a valid frame.

*Parameters:*

- `layer` (`GSLayer`)
- `diagonal_id` (`str`) – the diagonal’s UUID

*Returns:*

- `bool` – `True` when the tags no longer form a valid frame

**`is_flipped(layer, diagonal_id)`**

Whether a diagonal’s axis is flipped.

*Parameters:*

- `layer` (`GSLayer`)
- `diagonal_id` (`str`) – the diagonal’s UUID

*Returns:*

- `bool` – `True` when the axis is flipped

**`anchored_edge(layer, diagonal_id)`**

A diagonal’s anchored edge, if any.

*Parameters:*

- `layer` (`GSLayer`)
- `diagonal_id` (`str`) – the diagonal’s UUID

*Returns:*

- `tuple[GSNode, GSNode] | None` – the edge’s two corner nodes, or `None` if unset

**`hinge_corners(layer, diagonal_id)`**

A diagonal’s hinge pair, if any.

*Parameters:*

- `layer` (`GSLayer`)
- `diagonal_id` (`str`) – the diagonal’s UUID

*Returns:*

- `tuple[GSNode, GSNode] | None` – the pair’s two corner nodes, or `None` if unset

**`linked_nodes(layer, anchor_name)`**

The nodes an anchor is linked to.

*Parameters:*

- `layer` (`GSLayer`)
- `anchor_name` (`str`) – the anchor’s name

*Returns:*

- `list[GSNode]` – the linked nodes

**`linked_anchors(node)`**

The anchors a node belongs to.

*Parameters:*

- `node` (`GSNode`) – the node to query (this verb takes no `layer`)

*Returns:*

- `list[str]` – the anchor names linked to it

**`fix_point(node)`**

The node’s [Fix Point](handbook/tags#fix-point) amount: `0.0` when it carries none, `1.0` when it is fully fixed (what Limit Curve was).

*Parameters:*

- `node` (`GSNode`) – the node to query (this verb takes no `layer`)

*Returns:*

- `float` – the amount in `0 … 1`

**`curve_flow(node)`**

The corner’s [Curve Flow](handbook/tags#curve-flow) setting: how far, in degrees, the tangent Italify derives the curve’s next extreme from is turned away from the drawn one (positive is steeper).

*Parameters:*

- `node` (`GSNode`) – the node to query (this verb takes no `layer`)

*Returns:*

- `float` or `None` – the angle in degrees, or `None` when the node carries none

**`has_no_curve_correction(node)`**

Whether a node carries the [No Curve Correction](handbook/tags#no-curve-correction) tag. The tag sits on both on-curve endpoints of an opted-out segment, so a `True` on either end identifies the segment.

*Parameters:*

- `node` (`GSNode`) – the node to query (this verb takes no `layer`)

*Returns:*

- `bool` – `True` when the tag is set

**`has_inktrap(node)`**

Whether a node carries the [Inktrap](handbook/tags#inktrap) tag. The tag sits on both on-curve endpoints of the straight length-preserving segment, so a `True` on either end identifies the segment.

*Parameters:*

- `node` (`GSNode`) – the node to query (this verb takes no `layer`)

*Returns:*

- `bool` – `True` when the tag is set

**`terminal(node, other=None)`**

The [Terminal](handbook/tags#terminal) override for the segment `node` bounds. The tag sits on both endpoints, so either identifies the segment.

*Parameters:*

- `node` (`GSNode`) – the node to query (this verb takes no `layer`)
- `other` (`GSNode`, optional) – the segment’s other end. A node between two terminals has a tag for each; this says which one is meant

*Returns:*

- `bool | None` – `True` (force-terminal), `False` (opt out), or `None` (no override – auto detection decides)

**`terminal_angle(node, other=None)`** · **`terminal_position(node, other=None)`**

A terminal’s [own angle / position](handbook/tags#terminal-settings) – the value that replaces the filter’s *Keep terminals → Angle* / *Position* for the one terminal `node` bounds. Like the Terminal tag, each sits on both endpoints, so either identifies the terminal.

*Parameters:*

- `node` (`GSNode`) – the node to query (these verbs take no `layer`)
- `other` (`GSNode`, optional) – the terminal’s other end, as for `terminal`

*Returns:*

- `float | None` – the stored value (angle `0 … 1`; position `−1 … 2`, where `0` is where the curve correction carries the cut and `1` where a plain slant puts it), or `None` when the terminal follows the filter

**`terminal_curve_flow(node, other=None)`**

A terminal’s [Curve Flow](handbook/tags#terminal-settings). Italify sets it automatically – the two extreme lines as far apart as the stroke is thick, following the outline – and each side can be moved off that. Like the other terminal values, it sits on both endpoints, so either identifies the terminal.

*Parameters:*

- `node` (`GSNode`) – the node to query (this verb takes no `layer`)
- `other` (`GSNode`, optional) – the terminal’s other end, as for `terminal`

*Returns:*

- `tuple[float, float]` – `(inner, outer)`: how far each side’s extreme line sits from Auto, as a share of the terminal’s width (`−0.5 … 0.5`, positive moves it outwards); `0.0` where the side is on Auto

## Diagonals {#diagonals}

**`add_diagonal(layer, nodes, all_masters=False)`**

Tag a diagonal from ≥ 4 on-curve nodes; corners are auto-picked, the rest become extras.

*Parameters:*

- `layer` (`GSLayer`)
- `nodes` (sequence of `GSNode`) – at least four on-curve nodes, e.g. `layer.selection`
- `all_masters` (`bool`) – also tag every compatible master

*Returns:*

- `ItalifyResult` – `.diagonal_id` carries the new diagonal’s UUID

**`add_diagonal_explicit(layer, corners, extras=None, all_masters=False)`**

Tag a diagonal from an explicit four-corner set plus optional extras.

*Parameters:*

- `layer` (`GSLayer`)
- `corners` (sequence of `GSNode`) – exactly four on-curve corner nodes
- `extras` (sequence of `GSNode`, optional) – further member nodes, on- or off-curve
- `all_masters` (`bool`) – also tag every compatible master

*Returns:*

- `ItalifyResult` – `.diagonal_id` carries the new diagonal’s UUID

**`delete_diagonal(layer, diagonal_id, all_masters=False)`**

Remove a diagonal’s tags.

*Parameters:*

- `layer` (`GSLayer`)
- `diagonal_id` (`str`) – the diagonal’s UUID
- `all_masters` (`bool`) – also clear it from every compatible master

*Returns:*

- `ItalifyResult`

**`set_flipped(layer, diagonal_id, flipped, all_masters=False)`**

Set the diagonal’s [flip-axis](handbook/diagonals#flip-axis) state.

*Parameters:*

- `layer` (`GSLayer`)
- `diagonal_id` (`str`) – the diagonal’s UUID
- `flipped` (`bool`) – the state’s new value
- `all_masters` (`bool`) – also set it on every compatible master

*Returns:*

- `ItalifyResult`

## Corner roles {#corner-roles}

A diagonal has at most one pin – setting an anchored edge clears any hinge and vice versa.

**`set_anchored_edge(layer, diagonal_id, node_a, node_b, on=True, all_masters=False)`**

Pin (or, with `on=False`, clear) the [anchored edge](handbook/diagonals#anchor-edges) formed by two adjacent corners (joined by one line or curve segment).

*Parameters:*

- `layer` (`GSLayer`)
- `diagonal_id` (`str`) – the diagonal’s UUID
- `node_a` (`GSNode`) – one corner of the edge
- `node_b` (`GSNode`) – the adjacent corner forming the edge
- `on` (`bool`) – pin when `True`, clear when `False`
- `all_masters` (`bool`) – also apply to every compatible master

*Returns:*

- `ItalifyResult`

**`set_hinge_corners(layer, diagonal_id, node_a, node_b, on=True, all_masters=False)`**

Pin (or clear) two opposite corners as a [hinge](handbook/diagonals#hinge-corners).

*Parameters:*

- `layer` (`GSLayer`)
- `diagonal_id` (`str`) – the diagonal’s UUID
- `node_a` (`GSNode`) – one corner
- `node_b` (`GSNode`) – the diagonally-opposed corner
- `on` (`bool`) – pin when `True`, clear when `False`
- `all_masters` (`bool`) – also apply to every compatible master

*Returns:*

- `ItalifyResult`

## Extras {#extras}

**`add_extras(layer, diagonal_id, nodes, all_masters=False)`**

Add nodes as [extras](handbook/diagonals#extras) of a diagonal.

*Parameters:*

- `layer` (`GSLayer`)
- `diagonal_id` (`str`) – the owning diagonal’s UUID
- `nodes` (sequence of `GSNode`) – the nodes to add, on- or off-curve
- `all_masters` (`bool`) – also add them on every compatible master

*Returns:*

- `ItalifyResult`

**`remove_extras(layer, nodes, all_masters=False)`**

Remove nodes from whichever diagonal owns them.

*Parameters:*

- `layer` (`GSLayer`)
- `nodes` (sequence of `GSNode`) – the extra nodes to detach; the owning diagonal is found automatically
- `all_masters` (`bool`) – also remove them on every compatible master

*Returns:*

- `ItalifyResult`

Handles whose curve has **both** on-curve ends in the diagonal are locked in as extras; removing one is refused with `lockedHandle` until you take an end out of the diagonal.

An off-curve handle can only be an extra while the on-curve node it belongs to is a corner or an extra of the same diagonal. `add_extras` (and `add_diagonal` / `add_diagonal_explicit` for their extras) skips handles whose node isn’t – pass the node in the same call to add both; when only such handles are left, `add_extras` refuses with [`handleWithoutOncurve`](#refusals). Likewise, `remove_extras` on an on-curve node also removes the handle extras that would be left without it.

## Diagonal objects {#diagonal-objects}

An `ItalifyDiagonal` reference lets you read and drive a diagonal directly instead of using methods to define and read it.

A reference stores only `(layer, diagonal_id)` and **reads through to the engine on every access** – it never caches. A diagonal deleted out from under it reports empty `corners` and `exists == False` rather than going stale.

Get one three ways:

**`diagonals(layer)`**

Every tagged diagonal on the layer, as a list of `ItalifyDiagonal` references.

*Parameters:*

- `layer` (`GSLayer`)

*Returns:*

- `list[ItalifyDiagonal]` – one reference per tagged diagonal

**`diagonal(layer, diagonal_id)`**

A reference to a single diagonal id. The diagonal need not exist yet – check `.exists`.

*Parameters:*

- `layer` (`GSLayer`)
- `diagonal_id` (`str`) – the diagonal’s UUID (need not exist yet)

*Returns:*

- `ItalifyDiagonal` – a reference bound to that id

**`result.diagonal`**

On a successful [`add_diagonal`](#diagonals) / `add_diagonal_explicit` result, the freshly-tagged diagonal as a reference.

*Returns:*

- `ItalifyDiagonal | None` – a reference to the new diagonal, or `None` on any other call

### Reads – properties

| Property | Value |
|---|---|
| `.id` | the diagonal’s UUID string |
| `.exists` | `True` while the diagonal is still tagged on the layer |
| `.corners` | the (up to four) corner `GSNode`s |
| `.extras` | the non-corner member nodes (on- and off-curve) |
| `.is_corrupted` | `True` if the tags no longer form a valid frame |
| `.is_flipped` | `True` if the diagonal’s axis is flipped |
| `.anchored_edge` | the [anchored edge](#corner-roles)’s two corners as a tuple, or `None` |
| `.hinge_corners` | the hinge pair’s two corners as a tuple, or `None` |

### Writes – methods

Each returns an [`ItalifyResult`](#results) and keeps the underlying verb’s `all_masters` / `strict` keywords.

| Method | Does |
|---|---|
| `.set_flipped(flipped, all_masters=False)` | set the [flip-axis](handbook/diagonals#flip-axis) state |
| `.set_anchored_edge(a, b, on=True, all_masters=False)` | pin (or clear) the [anchored edge](handbook/diagonals#anchor-edges) of two adjacent corners |
| `.set_hinge_corners(a, b, on=True, all_masters=False)` | pin (or clear) two opposite [hinge](handbook/diagonals#hinge-corners) corners |
| `.add_extras(nodes, all_masters=False)` | add nodes as [extras](handbook/diagonals#extras) |
| `.remove_extras(nodes, all_masters=False)` | remove nodes from whichever diagonal owns them |
| `.propagate()` | mirror this diagonal to the glyph’s compatible masters (see [`propagate_diagonals`](#bulk); no `all_masters` – inherently all-masters) |
| `.delete(all_masters=False)` | remove the diagonal’s tags |

```python
import italify

layer = Glyphs.font.selectedLayers[0]

# Tag a diagonal from the selection, then drive it as an object.
r = italify.add_diagonal(layer, layer.selection)
if r:
    s = r.diagonal  # the new ItalifyDiagonal
    a, b = s.corners[:2]  # two adjacent corners
    s.set_anchored_edge(a, b, all_masters=True)  # pin, mirrored to all masters
    print(s.id, "flipped?", s.is_flipped)

# Sweep the layer: pin the first edge of every healthy, un-pinned diagonal.
for s in italify.diagonals(layer):
    if s.is_corrupted or s.anchored_edge:
        continue
    a, b = s.corners[:2]
    res = s.set_anchored_edge(a, b)
    if not res:
        print("skipped", s.id, "–", res.message)
```

An `ItalifyDiagonal` is a thin wrapper, so it refuses exactly as the free functions do: a write returns a falsy result carrying a [reason](#refusals); set `strict=True` (per call or module-wide) to raise [`ItalifyError`](#results) instead.

## Tags {#tags}

**`set_fix_point(layer, node, amount, all_masters=False)`**

Store a [Fix Point](handbook/tags#fix-point) on an on-curve node – the same value the tagger’s *Fix Point* and its amount knob write. `1` fixes the node fully, `0` removes the Fix Point, anything between blends the free and the fixed correction. Refuses with [`notFixPointNode`](#refusals) unless the node borders a curve and isn’t a smooth node between two curves – the tool’s own precondition; removing (`0`) always works.

*Parameters:*

- `layer` (`GSLayer`)
- `node` (`GSNode`) – the on-curve node to tag
- `amount` (`float`) – how much the node is held back, `0 … 1`
- `all_masters` (`bool`) – also apply it on every compatible master

*Returns:*

- `ItalifyResult`

**`set_curve_flow(layer, node, degrees, all_masters=False)`**

Store a [Curve Flow](handbook/tags#curve-flow) setting on a curve corner – the same value the tagger’s Curve Flow control writes. Positive turns the tangent steeper (the derived extreme comes closer), negative flatter; `None` removes the setting.

*Parameters:*

- `layer` (`GSLayer`)
- `node` (`GSNode`) – the corner node to tag
- `degrees` (`float` or `None`) – the angle in degrees, or `None` to remove it
- `all_masters` (`bool`) – also apply it on every compatible master

*Returns:*

- `ItalifyResult`

**`set_no_curve_correction(layer, node_a, node_b, on, all_masters=False)`**

Toggle [No Curve Correction](handbook/tags#no-curve-correction) on the segment between two nodes.

*Parameters:*

- `layer` (`GSLayer`)
- `node_a` (`GSNode`) – one on-curve node bounding the segment
- `node_b` (`GSNode`) – the other on-curve node bounding the segment
- `on` (`bool`) – set the tag when `True`, clear it when `False`
- `all_masters` (`bool`) – also apply it on every compatible master

*Returns:*

- `ItalifyResult` – refuses with [`notCurveSegment`](#refusals) unless `node_a` and `node_b` are the on-curve endpoints of the same curve segment (at least one off-curve between them), the same precondition the tool’s own Toggle No Curve Correction verb enforces

**`set_inktrap(layer, node_a, node_b, on, all_masters=False)`**

Toggle [Inktrap](handbook/tags#inktrap) on the straight segment between two nodes – held to its original length after the adjoining segments are corrected.

*Parameters:*

- `layer` (`GSLayer`)
- `node_a` (`GSNode`) – one on-curve endpoint of the segment
- `node_b` (`GSNode`) – the other on-curve endpoint of the segment
- `on` (`bool`) – set the tag when `True`, clear it when `False`
- `all_masters` (`bool`) – also apply it on every compatible master

*Returns:*

- `ItalifyResult` – refuses with [`notInktrapSegment`](#refusals) unless `node_a` and `node_b` are directly-connected, unsmooth on-curve endpoints of a straight segment, the same precondition the tool’s own Toggle Inktrap verb enforces

**`set_terminal(layer, node_a, node_b, on, all_masters=False)`**

Set the [Terminal](handbook/tags#terminal) override on the segment between `node_a` and `node_b` – force it to be a terminal, opt it out, or hand it back to the automatic detection.

*Parameters:*

- `layer` (`GSLayer`)
- `node_a` (`GSNode`) – one on-curve endpoint of the segment
- `node_b` (`GSNode`) – the other on-curve endpoint of the segment
- `on` (`bool | None`) – `True` forces the segment to be a terminal, `False` opts it out, `None` removes the override (back to auto)
- `all_masters` (`bool`) – also apply on every compatible master

*Returns:*

- `ItalifyResult` – refuses with [`notTerminalSegment`](#refusals) unless `node_a` and `node_b` are the on-curve endpoints of a directly-connected straight segment

**`set_terminal_angle(layer, node_a, node_b, value, all_masters=False)`** · **`set_terminal_position(layer, node_a, node_b, value, all_masters=False)`**

Give one terminal [its own angle / position](handbook/tags#terminal-settings) – what the *Angle* / *Position* settings of the tagger’s terminal settings write. The value replaces the filter’s *Keep terminals → Angle* / *Position* for this terminal only, whatever scope that comes from, whatever the filter’s own amount. The two are independent: set one and the other keeps following the filter.

*Parameters:*

- `layer` (`GSLayer`)
- `node_a` (`GSNode`) – one on-curve endpoint of the terminal
- `node_b` (`GSNode`) – the other on-curve endpoint of the terminal
- `value` (`float | None`) – angle: `0 … 1`. Position: `0` is where the curve correction carries the cut, `1` where a plain slant puts it, and anything in `−1 … 2` overshoots along the adjoining segments. Stored as a whole percentage; out-of-range values are clamped. `None` removes the override
- `all_masters` (`bool`) – also apply on every compatible master

*Returns:*

- `ItalifyResult` – refuses with [`notTerminalSegment`](#refusals) unless `node_a` and `node_b` are the on-curve endpoints of a directly-connected straight segment. The value is only *read* on a segment the filter treats as a terminal (detected automatically, or forced with `set_terminal`)

```python
import italify

# Keep the c’s apertures exactly as drawn, whatever the filter is set to.
layer = Glyphs.font.glyphs["c"].layers[0]
a, b = layer.selection[0], layer.selection[1]   # the terminal’s two nodes
italify.set_terminal_position(layer, a, b, 1.0, all_masters=True)
```

**`set_terminal_curve_flow(layer, node_a, node_b, inner=None, outer=None, all_masters=False)`**

Move one or both sides of a terminal’s [Curve Flow](handbook/tags#terminal-settings) off Auto, or back – what dragging a handle in the tagger’s terminal settings writes. An adjusted side still follows the outline: it is stored as a share of the terminal’s width, not as an angle. Both sides change in one undo step.

*Parameters:*

- `layer` (`GSLayer`)
- `node_a` (`GSNode`) – one on-curve endpoint of the terminal
- `node_b` (`GSNode`) – the other on-curve endpoint of the terminal
- `inner` (`float | None`) – the inside side’s extreme line, as a share of the terminal’s width from Auto: positive moves it outwards, negative inwards (`−0.5 … 0.5`, stored as a whole percentage; out-of-range values are clamped). `0` puts the side back on Auto; `None` leaves it as it is
- `outer` (`float | None`) – the same for the outside side
- `all_masters` (`bool`) – also apply on every compatible master

*Returns:*

- `ItalifyResult` – refuses with [`notTerminalSegment`](#refusals) unless `node_a` and `node_b` are the on-curve endpoints of a directly-connected straight segment. Only a terminal with a curve on each side gets Auto Curve Flow; on any other segment the values are kept but not read. Where the two sides together would bring the lines closer than 15 % of the stroke’s thickness, the filter gives both back equally

```python
import italify

# Let the outside of the c’s terminals flow a little wider, then reset both sides.
layer = Glyphs.font.glyphs["c"].layers[0]
a, b = layer.selection[0], layer.selection[1]   # the terminal’s two nodes
italify.set_terminal_curve_flow(layer, a, b, outer=0.1)
italify.set_terminal_curve_flow(layer, a, b, inner=0, outer=0)
```

## Anchor links {#anchor-links}

**`link_anchor(layer, anchor_name, node, all_masters=False)`**

Link an [anchor](handbook/anchor-links#anchor-links) to a node (additive – an anchor links to any number of nodes).

*Parameters:*

- `layer` (`GSLayer`)
- `anchor_name` (`str`) – the anchor’s name
- `node` (`GSNode`) – the node to link it to
- `all_masters` (`bool`) – also link on every compatible master

*Returns:*

- `ItalifyResult`

**`unlink_anchor(layer, anchor_name, node, all_masters=False)`**

Remove one anchor → node link.

*Parameters:*

- `layer` (`GSLayer`)
- `anchor_name` (`str`) – the anchor’s name
- `node` (`GSNode`) – the node to unlink
- `all_masters` (`bool`) – also unlink on every compatible master

*Returns:*

- `ItalifyResult`

## Bulk operations {#bulk}

These mirror the [Glyph → Italify menu](handbook/glyph-menu#glyph-menu) verbs.

**`auto_tag(layer)`**

Run the diagonal [auto-tagger](handbook/diagonals#creating-diagonals) on the layer (active layer only; additive).

*Parameters:*

- `layer` (`GSLayer`)

*Returns:*

- `ItalifyResult` – `.count` is how many diagonals were added

**`auto_link_anchors(layer, anchor_names=None, exclude=None, all_masters=False)`**

Run the [anchor auto-linker](handbook/anchor-links#auto-link) on the layer: an anchor sitting on a path intersection links to it, an anchor sitting on a curve gets an x/y-intersection link onto it, every other anchor links to its nearest on-curve node, if one lies within 220‰ of the UPM (220 units in a 1000 UPM font) – limited to the kinds ticked under *Auto-link anchors to* in the Advanced settings. An anchor farther than that from every node stays unlinked. Anchors that already have a link are never touched. Unlike the menu, the anchors can be chosen by name – list the ones to link, or the ones to leave alone. Names are **patterns**: `*` matches any run of characters, so `*top*` covers `top`, `_top`, `topright` and `_topright`; a name without `*` must match exactly. Patterns are resolved against each layer’s own anchors.

*Parameters:*

- `layer` (`GSLayer`)
- `anchor_names` (sequence of `str`, optional) – only auto-link anchors matching these patterns; `None` links every anchor
- `exclude` (sequence of `str`, optional) – leave anchors matching these patterns alone (removed from `anchor_names`, or from all anchors when that is `None`)
- `all_masters` (`bool`) – also auto-link every compatible master, each on its own geometry (this is not a propagate)

*Returns:*

- `ItalifyResult` – `.count` is how many anchors were linked

```python
# Auto-link every top/bottom attachment anchor on the selected layers,
# leaving the cursive entry/exit anchors and any *_alt anchor alone.
import italify
for layer in Glyphs.font.selectedLayers:
    italify.auto_link_anchors(layer, anchor_names=["*top*", "*bottom*"], exclude=["*_alt"])
```

**`resolve_corrupted(layer, all_masters=False)`**

[Repair or strip](handbook/diagonals#corruption) corrupted diagonals.

*Parameters:*

- `layer` (`GSLayer`)
- `all_masters` (`bool`) – also act on every compatible master

*Returns:*

- `ItalifyResult` – `.count` is how many diagonals were acted on

**`clear_diagonals(layer, all_masters=False)`**

Remove every diagonal.

*Parameters:*

- `layer` (`GSLayer`)
- `all_masters` (`bool`) – also clear every compatible master

*Returns:*

- `ItalifyResult` – `.count` is how many layers were touched

**`clear_tags(layer, all_masters=False)`**

Remove every per-node tag.

*Parameters:*

- `layer` (`GSLayer`)
- `all_masters` (`bool`) – also clear every compatible master

*Returns:*

- `ItalifyResult` – `.count` is how many layers were touched

**`clear_anchor_links(layer, all_masters=False)`**

Remove every anchor link.

*Parameters:*

- `layer` (`GSLayer`)
- `all_masters` (`bool`) – also clear every compatible master

*Returns:*

- `ItalifyResult` – `.count` is how many layers were touched

**`clear(layer, diagonals=True, tags=True, anchor_links=True, all_masters=False)`**

Clear a chosen mix of kinds in one undo group.

*Parameters:*

- `layer` (`GSLayer`)
- `diagonals` (`bool`) – remove diagonals
- `tags` (`bool`) – remove per-node tags
- `anchor_links` (`bool`) – remove anchor links
- `all_masters` (`bool`) – also clear every compatible master

*Returns:*

- `ItalifyResult` – `.count` is how many layers were touched

**`propagate_diagonals(layer, diagonal_ids=None)`**

Mirror diagonals to compatible masters.

*Parameters:*

- `layer` (`GSLayer`)
- `diagonal_ids` (sequence of `str`, optional) – the diagonal UUIDs to mirror; `None` mirrors all

*Returns:*

- `ItalifyResult` – `.count` is how many diagonals were mirrored

**`propagate_tags(layer, nodes=None)`**

Mirror per-node tags to compatible masters.

*Parameters:*

- `layer` (`GSLayer`)
- `nodes` (sequence of `GSNode`, optional) – the nodes whose tags to mirror, additively; `None` mirrors all

*Returns:*

- `ItalifyResult` – `.count` is how many tags were mirrored

**`propagate_anchor_links(layer, anchor_names=None)`**

Mirror anchor links to compatible masters.

*Parameters:*

- `layer` (`GSLayer`)
- `anchor_names` (sequence of `str`, optional) – the anchor names to mirror; `None` mirrors all

*Returns:*

- `ItalifyResult` – `.count` is how many links were mirrored

**`propagate(layer, diagonals=True, tags=True, anchor_links=True)`**

Mirror a chosen mix of kinds in one undo group.

*Parameters:*

- `layer` (`GSLayer`)
- `diagonals` (`bool`) – mirror diagonals
- `tags` (`bool`) – mirror per-node tags
- `anchor_links` (`bool`) – mirror anchor links

*Returns:*

- `ItalifyResult` – `.count` is the total mirrored

## Transfer between fonts {#transfer}

`propagate_*` only reaches compatible masters of the *same* glyph. To copy metadata **between two fonts**, use `transfer` – it takes an explicit target layer, so source and target may belong to different fonts.

**`transfer(source_layer, target_layer, diagonals=True, tags=True, anchor_links=True, replace=True)`**

Copy a chosen mix of kinds from one layer onto another, in one undo group.

The two layers must *index-map* – the same path and node counts, and the same on-/off-curve at every index (the same structural match `propagate_*` requires of compatible masters). The copy maps purely by `(path, node)` index, so diagonal ids, corner roles, anchored edges, hinges, the flip state, per-node tags and anchor links all carry over verbatim.

*Parameters:*

- `source_layer` (`GSLayer`) – the layer to read from
- `target_layer` (`GSLayer`) – the layer to write to (may be in another font)
- `diagonals` (`bool`) – copy diagonals
- `tags` (`bool`) – copy per-node tags
- `anchor_links` (`bool`) – copy anchor links
- `replace` (`bool`) – `True` mirrors the source exactly (clears whatever the source doesn’t carry); `False` is additive (the target keeps marks the source lacks)

*Returns:*

- `ItalifyResult` – `.count` is how many kinds were applied; refuses with [`noCompatibleMasters`](#refusals) when the layers don’t index-map

```python
import italify

src, dst = Glyphs.fonts[0], Glyphs.fonts[1]
sid, did = src.masters[0].id, dst.masters[0].id

for g in src.glyphs:
    target = dst.glyphs[g.name]
    if target:
        italify.transfer(g.layers[sid], target.layers[did])
```

## Correction {#correction}

Everything above authors metadata. `correct` is the one verb that moves geometry: it runs the filter’s actual correction pass – the same code the dialog’s Apply button and instance export run – on an **upright** layer, with the parameters given explicitly. Its companion `resolved_parameters` reads the parameters saved for a layer, so the two together correct a layer the way the filter would.

**`correct(layer, angle, curve_correction=1.0, diagonal_correction=1.0, stem_compensation=0.0, keep_terminal_angle=0.0, keep_terminal_position=1.0, tagged_diagonals_only=True)`**

Shear-aware outline correction driven by the layer’s diagonal tags, then the slant itself. The whole pass is one undo step.

*Parameters:*

- `layer` (`GSLayer`) – the **upright** layer to correct and slant
- `angle` (`float`) – the italic angle in degrees
- `curve_correction` (`float`, 0.0–1.0) – curve correction strength
- `diagonal_correction` (`float`, 0.0–1.0) – diagonal correction strength
- `stem_compensation` (`float`, 0.0–1.0) – stem compensation strength
- `keep_terminal_angle` (`float`, 0.0–1.0) – [Keep terminals → Angle](handbook/filter#parameters): how much of a terminal’s upright cut angle survives
- `keep_terminal_position` (`float`, 0.0–1.0) – Keep terminals → Position: `1.0` (the default) keeps the cut where a plain slant puts it, `0.0` lets it ride along its adjoining curves with the curve correction. (The single `keep_terminals` argument of earlier versions is gone: it was the angle, so pass its value as `keep_terminal_angle`.) It applies to terminals cut at an angle: a horizontal or vertical cut takes Angle 0 and Position 1 instead. A terminal with [its own angle or position](#tags) ignores the respective amount
- `tagged_diagonals_only` (`bool`) – restrict diagonal correction to tagged diagonals

The remaining [advanced settings](handbook/filter#hidden-settings) – among them *Auto-detect terminals* – are not parameters: `correct` follows the app’s settings, like the dialogue does.

*Returns:*

- `ItalifyResult` – refuses with [`masterNotActivated`](#refusals) when the layer’s master hasn’t been activated with a credit or no time pass is active.

```python
import italify

for layer in Glyphs.font.selectedLayers:
    italify.correct(layer, angle=10, curve_correction=0.6,
                    diagonal_correction=0.85, stem_compensation=0)
```

**`resolved_parameters(layer, fallback=None)`**

The filter parameters in effect for a layer. Each parameter resolves independently through the scopes the filter dialog’s *Save for:* popup writes – layer → glyph → group → master → font – exactly as the filter itself resolves it. A read: it writes nothing and is never refused.

*Parameters:*

- `layer` (`GSLayer`) – the layer to resolve for
- `fallback` (`dict`, optional) – values for the parameters no scope sets, keyed like the result; any parameter missing from it falls back to the filter dialog’s current app-wide value

*Returns:*

- `dict` – `curve_correction`, `diagonal_correction`, `stem_compensation`, `keep_terminal_angle` and `keep_terminal_position` (each a `float`, 0.0–1.0) – the same names `correct` takes as keyword arguments. A scope saved before Keep terminals was split resolves its single value as the angle

The result splats straight into `correct`, which runs each layer with the parameters saved for it:

```python
import italify

for layer in Glyphs.font.selectedLayers:
    italify.correct(layer, angle=layer.italicAngle,
                    **italify.resolved_parameters(layer))
```

## Refusal reasons {#refusals}

When a write is refused, `result.reason` is one of these machine codes (`result.message` carries the matching sentence):

| Code | Meaning |
|---|---|
| `tooFewNodes` | Select at least 4 on-curve nodes. |
| `incoherentShape` | The selection isn’t a coherent diagonal shape (one of the four corner regions is empty). |
| `outsideBlack` | The diagonal area must be inside the filled outline. |
| `extraExclusivity` | Extras belong to one diagonal only; a target is already part of another diagonal. |
| `cornerOverlap` | Two diagonals can share at most two nodes; this would overlap an existing diagonal. |
| `noCompatibleMasters` | No compatible layers with matching nodes were found. |
| `notLineAdjacent` | The two nodes must be corners joined by one line or curve segment (anchored edge). |
| `cornersNotDiagonal` | The two corners must be diagonally opposed (hinge). |
| `lockedHandle` | Those handles stay extras while both ends of their curve belong to the diagonal. |
| `handleWithoutOncurve` | Handles can only become extras when the on-curve node they belong to is part of the diagonal – select that node too. |
| `notFound` | No matching diagonal, anchor, or node was found on the layer. |
| `masterNotActivated` | The layer’s master hasn’t been activated with a licence credit. |
| `notCurveSegment` | The two nodes must be on-curve endpoints of the same curve segment, with at least one off-curve between them. |
| `notInktrapSegment` | The two nodes must be directly-connected, unsmooth on-curve endpoints of a straight segment. |
| `notTerminalSegment` | The two nodes must be the on-curve endpoints of a directly-connected straight segment. |
| `notFixPointNode` | Fix Point needs an on-curve node beside a curve – a corner, or a smooth node where a curve meets a straight line, but not a smooth node between two curves. |
