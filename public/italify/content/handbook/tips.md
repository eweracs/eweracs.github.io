# Tips {#tips}

@lede If a result looks wrong, it is usually down to one of these.

## Draw good paths {#good-paths}

```tiles
## Nodes on extremes | path-extremes
Wherever a curve has one.
## Balanced handles | path-handles
Handles that overshoot cause inflections you don’t want.
## Connected paths | path-connected
A smooth shoulder should be one path with its stem.
## No inflection nodes | path-inflection
An *s* usually comes out better without nodes in its spine.
```

```facts
Find overshooting handles: *mekkablue → Paths → Path Problem Finder*, or the plugin *Show Angled Handles*
Balance handles: *mekkablue → Paths → Tunnify*
Find flipped components: *mekkablue → Components → Component Problem Finder*. Avoid scaling, flipping and slanting components, and use automatic alignment.
```

## Tag diagonals first {#tag-first}

Untagged diagonals are only slanted. Run *Auto-Tag Diagonals* before you judge the parameters.

## The disconnected shoulder case {#separate-shoulder}

If a shoulder joins its stem smoothly but is a separate path, the join breaks. There are two ways around it:

```figure smooth-shoulder
```

1. **One path** – connect the shoulder with the stem. This is the safest way.
2. **[Terminal](tags#terminal) tag** – tag the foot of the shoulder inside the stem. Set its angle to 100 % and its position to 0 %.
