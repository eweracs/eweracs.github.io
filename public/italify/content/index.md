```italify-hero
wordmark: images/italify.svg
title: A jump start for your italics
lede: Italify is a purely geometry-based approach for *really good* synthetic obliques. No AI, no funny stuff.
caption: Font in use: [MNKY Wilson](https://mnkytype.com/wilson).
[Get Italify](buy) primary
```

## Full speed, full control {#overview}

A Glyphs plugin that allows for rapid development of obliques, while leaving you in full control. Keep your obliques in sync with your upright masters and generate updated obliques in an instant.

Questions? Ask on the forum or get in touch: hello<span class="email-italify"></span>

```buttons
[Join the forum](https://italify.discourse.group) primary
[Read the handbook](handbook/)
```

```screenshot wide
img: images/italifyFilter.png
alt: Italify applied to a whole Latin alphabet.
caption: Italify can make  a corrected oblique in an instant.
```

## From upright to italic in three steps {#how-it-works}

```steps
## Prepare outlines | step-prepare
Get your curves into a good shape.
## Set up instructions | step-instructions
Automatically or by hand.
## Apply Italify | step-apply
Run the filter, also available as an export parameter.
```

## Tested on real fonts {#capabilities}

Italify handles all sorts of cases and designs.

```demos
## Overlap-agnostic | overlap
The algorithm works even when overlap is removed and curve intentions would seem more difficult to guess.
## Diagonal correction | diagonal
Italify can also correct diagonals, otherwise too thick or thin after a pure slant. Overlap-agnostic as usual.
## Extra nodes | sweep
Curves with multiple intermediate points between extremes are transformed without a problem – useful where a pure extreme-to-extreme construction doesn’t allow for the desired curve shape. The result is exactly the same as if the extra nodes were omitted.
## Inflections | inflect
Italify handles inflecting curves, without the need to insert explicit inflection points. This way, your outlines stay as smooth as possible.
## Any script | sinhala
The geometry of Italify works for any outline and any script, no extra setup required.
## Retalics | retal
Whatever name you choose for your backslanted style, Italify has got you covered. Font in use: [Mae Soft](https://lettermin.com/fonts/mae-soft) (made with Italify).
## High-contrast designs | contrast
Theoretically, any curve can be treated with Italify. Whether it actually makes sense for your design is your decision.
## Implicit extremes | implicit
If you want to leave off your horizontal or vertical extreme nodes for curve segments, no problem.
## Vertical extremes | extremes
Keep your vertical extremes, if you prefer.
## Quadratic outlines | quadratic
You can even use Italify on quadratic curves.
```

## Why not one of the existing approaches? {#prior-art}

So far, the most popular approaches, limited to curve correction, have been:

1. Slanting and adjusting curves by hand. Very tedious and manual, with inconsistent results and no formalisable algorithm.
2. A complex half-slant/rotate mix strategy (proposed by [Karow/Briem](https://help.fontlab.com/fontlab/8/tutorials/briem/4-3-italic/briem-4-34-curves)). This process requires a lot of manual intervention.
3. A custom slant/rotate mix, for example published in the [legacy Italify plugin](https://github.com/eweracs/italify). Relatively limited, and doesn’t keep nodes on horizontal extremes.
4. Stem-based transformation (e.g. Glyphs’ Cursivy algorithm). Some of the worst examples include [Inter](https://fonts.google.com/specimen/Inter)’s italics.
5. Another stem-based [algorithm](https://github.com/googlefonts/roboto-2/blob/main/scripts/lib/fontbuild/italics.py) used to generate [Roboto](https://fonts.google.com/specimen/Roboto)’s obliques. The resulting obliques have the same problems as Inter.
6. Various other combinations (as demonstrated by [Jeremy Tribby](https://vimeo.com/1059825184)).

Italify, in stark contrast, actually produces usable results. It is a stem-agnostic, purely geometrical algorithm. It guarantees master compatibility, as it doesn’t add or remove any nodes, and all horizontal extremes stay perfectly on their height coordinates. Notably, Italify also corrects diagonals, not only curves.

## What designers say {#voices}

```quotes
## Henning Skibbe | Character Type | https://charactertype.com
Italify not only saved me a great amount of time, but also guaranteed systematic results whose quality speaks for itself. Adding italics to a major project was a breeze. I am a changed man.
## René Bieder | Studio René Bieder | https://www.renebieder.com/
Italify almost feels like an unfair advantage – I’d rather keep it to myself. But the results are simply too good: optically precise, thoughtfully executed, and a huge relief in the process.
## Ermin Međedović | Lettermin | https://lettermin.com/
Having worked with Sebastian for years, Italify’s results were no surprise to me. An efficient and reliable tool, it produces obliques that feel designed, not mechanic, while significantly reducing both time and friction.
## Jakob Runge | TypeMates | https://www.typemates.com/
We used Italify on a custom project – with striking results. In general, it creates obliques remarkably close to what I’d draw by hand, and handles geometric designs in a way that fits my workflow.
```

## Get Italify {#get-italify}

Italify can be licensed per master or per time period.

**Are you a student or working on a minority script?** Get in touch directly for free masters credits covering your complete project.

hello<span class="email-italify"></span>

```buttons
[Buy Italify](buy) primary
[Try free for 1 week](trial)
```

<small>Italify wordmark by [Morgane Vantorre](https://instagram.com/gagane_). Italify requires Glyphs 3.2 or later.</small>
