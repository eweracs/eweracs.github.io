# Anchor links {#anchor-links}

@lede The correction moves curves sideways, but not the anchors on them. Link an anchor to the outline, and it moves along.

```figure anchor-link
caption: Dashed: the accent on an anchor without a link.
```

## Linking anchors {#linking}

```gestures
link-anchor: **Link.** Drag from the anchor to a node. An anchor can have any number of links.
unlink-anchor: **Remove.** Drag the link off its node – or onto another one to move it.
link-direction: **Direction.** An anchor linked to a point on a curve moves left and right or up and down. Click the arrow to switch.
```

```facts
Marker: The anchor turns from blue to purple, with a dotted line to each node.
Remove all: Select the anchor and press [[⌫]]
All masters: Hold [[⌥]]
```

## How a linked anchor moves {#anchor-movement}

Linked to a node on a curve, an anchor moves half as far as the node, which keeps accents optically centred. Linked to anything else, it moves just as far. With several links, it takes the average.

## Auto-linking {#auto-link}

*Auto-Link Anchors* in the context menu links every anchor that has no link yet, or just the selected ones. For many glyphs, use [*Glyph → Italify → Auto → Link Anchors*](glyph-menu).

```facts
On an intersection: Links to the intersection
On a curve: Links to that point of the curve
Anywhere else: Links to the nearest smooth node, at most 220 units away
Options: *Auto-link anchors to* in the [advanced settings](settings#advanced) limits or extends the choice. An anchor that finds nothing suitable stays unlinked.
Precision: Up to 4 units off still counts as *on*. Both distances are for a font with 1000 UPM.
Other masters: Check one master first, then [propagate](copy-paste) the links.
```

From a script, [`auto_link_anchors`](../python-api#bulk) picks anchors by name.
