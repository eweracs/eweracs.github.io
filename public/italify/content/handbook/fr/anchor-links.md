# Liens d’ancres {#anchor-links}

@lede Des ancres corrigées de la même façon que vos courbes.

```figure anchor-link
caption: En pointillé : l’accent sur une ancre sans lien.
```

## Lier des ancres {#linking}

```gestures
link-anchor: **Lier.** Faites glisser de l’ancre vers un nœud. Une ancre peut avoir autant de liens que vous voulez.
unlink-anchor: **Supprimer.** Faites glisser le lien hors de son nœud – ou vers un autre pour le déplacer.
link-direction: **Direction.** Une ancre liée à un point d’une courbe se déplace horizontalement ou verticalement. Cliquez sur la flèche pour changer.
```

```facts
Repère: L’ancre passe du bleu au violet, avec une ligne pointillée vers chaque nœud.
Tout supprimer: Sélectionnez l’ancre et appuyez sur [[⌫]]
Tous les masters: Maintenez [[⌥]]
```

## Comment se déplace une ancre liée {#anchor-movement}

Liée à un nœud situé sur une courbe, une ancre se déplace deux fois moins que lui, ce qui garde les accents optiquement centrés. Liée à autre chose, elle se déplace d’autant. Avec plusieurs liens, elle prend la moyenne.

## Lier automatiquement {#auto-link}

*Lier les ancres automatiquement*, dans le menu contextuel, lie toutes les ancres qui n’ont pas encore de lien, ou seulement celles qui sont sélectionnées. Pour de nombreux glyphes, utilisez [*Glyphe → Italify → Auto → Lier les ancres*](glyph-menu).

```facts
Sur une intersection: Liée à l’intersection
Sur une courbe: Liée à ce point de la courbe
Partout ailleurs: Liée au nœud lisse le plus proche, à 220 unités au maximum (à 1000 UPM)
Options: *Lier les ancres automatiquement à*, dans les [réglages avancés](settings#advanced), restreint ou élargit le choix. Une ancre qui ne trouve rien de convenable reste sans lien.
Précision: Jusqu’à 4 unités d’écart (à 1000 UPM), l’ancre est encore considérée comme étant *sur* l’élément.
Autres masters: Vérifiez d’abord un master, puis [propagez](sync-masters#copying) les liens.
```

Dans un script, [`auto_link_anchors`](../python-api#bulk) choisit les ancres par leur nom.
