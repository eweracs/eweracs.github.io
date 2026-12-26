# The Glyph → Italify menu {#glyph-menu}

@lede The tagger works on one layer. This menu works on all selected glyphs at once, in Font View or Edit View.

```tiles
## [Generate from…](filter#generate-from) | generate-from
Sets the master the selected layers are generated from.
## Auto → Tag Diagonals | diagonal
Finds and tags diagonals. Existing ones stay as they are.
## Auto → Link Anchors | anchor-link
Links anchors that have no link: *All*, or those you tick under *Define…*
## Propagate to all Masters | propagate
Copies the data of the selected layers to the other masters.
## Clear | clear | ⌥
Removes it from the selected layers. Hold the key for all masters.
## Import | copy-paste
Takes the data from another master or font. **Replaces** what the glyphs have.
## [Link Masters…](sync-masters#linked-masters) | link-masters
Lets masters share the data of one source. Applies to the whole font.
## [Settings and Licences…](settings) | settings
Licences, shortcuts, advanced options and release notes.
## [Forum](https://italify.discourse.group/) | forum
Ask questions, report bugs, share your work.
```

```facts
Which data: *Propagate* and *Clear* offer *Diagonals*, *Tags*, *Anchor Links* or *All*; *Import* lets you tick them.
Incompatible outlines: *Propagate* and *Import* skip these glyphs.
Linked masters: *Auto*, *Propagate* and *Clear* skip layers that read the data from a source. *Import* gives them data of their own.
Which points: *Link Anchors* follows *Auto-link anchors to* in the [advanced settings](settings#advanced).
```
