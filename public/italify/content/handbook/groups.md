# Glyph groups {#groups}

@lede Different parameters for the round letters, the diagonals or the Arabic: put the glyphs in a group and save values for it.

## The groups palette {#groups-palette}

Select some glyphs and choose a **Group** in the *Italify Groups* palette in the sidebar. Click a group to see its values and edit its glyphs.

```figure group-window
caption: A group with its values and glyphs. Grey values are taken from the row *Font*.
```

```facts
Wildcards: `*-ar` in the list adds every glyph whose name ends in `-ar`, including future ones.
Two groups: A glyph assigned by name stays in that group, even if a wildcard of another one matches.
```

## Editing group parameters {#group-parameters}

Values are set in the [filter dialogue](filter#saving-parameters), under **Save for:**

```facts
*Name* (font): For the group in all masters
*Name* (master): For the group in the current master only. Takes precedence.
```
