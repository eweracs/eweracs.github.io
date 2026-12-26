# Diagonalen {#diagonal-marks}

@lede Damit Diagonalen auch geneigt ihre Stärke behalten.

## Was eine Diagonale ist {#diagonals}

Vier **Ecken**, die einen Strich einfassen, und alle Punkte, die auf ihm liegen. Der Filter korrigiert sie gemeinsam.

```figure diagonal
```

```facts
Grün: Ecken
Blau: Alles andere, was zur Diagonale gehört, mit ihrer Achse in der Mitte
Rosa: Eine [verankerte Kante](#anchor-edges) oder [Scharnierecken](#hinge-corners)
Orange: Die Diagonale ist ausgewählt. Zum Auswählen auf die farbige Fläche klicken, für mehrere mit [[⇧]].
Rot: Die Diagonale ist [beschädigt](#corruption)
```

## Diagonalen erstellen und löschen {#creating-diagonals}

```facts
Eine: Ihre Punkte auswählen – mindestens vier – und [[D]] drücken. Italify bestimmt die Ecken, der Rest wird zu [Zusatzpunkten](#extras).
Alle auf einmal: Rechtsklick und *Diagonalen automatisch markieren* oder, für viele Glyphen, das [Menü Glyphen → Italify](glyph-menu). Vorhandene Diagonalen bleiben unverändert.
Alle Master: [[⌥]] gedrückt halten
Löschen: Die Diagonale auswählen und [[⌫]] drücken. *Alle Diagonalen entfernen* im Kontextmenü entfernt alle Diagonalen der Ebene.
```

```more Wenn sich eine Diagonale nicht hinzufügen lässt
- Ihre Mitte muss im Schwarzen liegen.
- Zwei Diagonalen können höchstens zwei Punkte gemeinsam haben.
- Ein Zusatzpunkt gehört nur zu einer Diagonale.
```

## Verankerte Kanten {#anchor-edges}

Eine Diagonale wird um ihre Mitte korrigiert, beide Kanten bewegen sich also ein wenig. Eine verankerte Kante bleibt an ihrem Platz, und die andere übernimmt die ganze Korrektur.

```figure anchored-edge
caption: Gestrichelt: um die Mitte korrigiert.
```

```facts
Festlegen: Auf eine Kante klicken und [[A]] drücken. Um mehrere zu verankern, vorher die Kanten anderer Diagonalen mit [[⇧]] dazuklicken.
Kennzeichen: Rosa Kante
Automatisch: Bei einer neuen Diagonale am Rand der Glyphe wird die äußere Kante verankert.
Grenze: Eine pro Diagonale und nicht zusammen mit Scharnierecken
```

## Scharnierecken {#hinge-corners}

Zwei gegenüberliegende Ecken bleiben an ihrem Platz, stattdessen ändert der Strich seinen Winkel. So bleibt zum Beispiel die Diagonale eines *z* mit ihren Querstrichen verbunden.

```figure hinge-corners
caption: Gestrichelt: ohne Scharnierecken.
```

```facts
Festlegen: Eine Ecke oder zwei gegenüberliegende auswählen und [[H]] drücken. Geht auch bei mehreren Diagonalen auf einmal.
Kennzeichen: Rosa Ringe, durch eine gestrichelte Linie verbunden
```

## Zusatzpunkte {#extras}

Punkte entlang des Strichs, die keine Ecken sind. Als Zusatzpunkte bewegen sie sich mit der Diagonale mit.

```figure extras
caption: Gestrichelt: Ohne Zusatzpunkte erreicht die Korrektur die Schenkel nicht.
```

```facts
Hinzufügen: Die Diagonale und die Punkte auswählen, dann [[E]] drücken
Entfernen: Die Zusatzpunkte auswählen und [[E]] drücken
Anfasser: Können ebenfalls Zusatzpunkte sein, wenn ihr Punkt zur Diagonale gehört. Ihre Kurve bleibt dann von der Kurvenkorrektur ausgenommen.
```

## Die Achse wechseln {#flip-axis}

Die Achse zeigt, in welche Richtung der Strich verläuft. Sehr fette Striche können breiter als lang sein, und Italify wählt dann womöglich die falsche Richtung. In diesem Fall die Diagonale auswählen und in ihrer Mitte auf [[icon:button-flip]] klicken.

```figure flip-axis
caption: Die Zahl ist die Dicke des Strichs; in der Aufrechten beträgt sie 281. Gestrichelt: mit der falschen Achse.
```

## Ecken korrigieren {#corner-swap}

```gestures
swap-corner: **Falsche Ecke?** Den Ring um sie auf den richtigen Punkt ziehen. Die alte Ecke wird zum Zusatzpunkt.
rebuild-corner: **Ecke fehlt?** Auf eine rote Kante zeigen und den kleinen Kreis auf den Punkt ziehen, der sie ersetzen soll.
```

### Beschädigte Diagonalen {#corruption}

Eine Diagonale wird rot, wenn sie keine vier Ecken mehr hat, etwa nach *Überlappung entfernen* oder wenn ein Punkt gelöscht wurde.

```facts
Alle reparieren: *Beschädigte Diagonalen bereinigen* im Kontextmenü stellt wieder her, was möglich ist, und entfernt den Rest.
Eine Ecke entfernen: Auf sie klicken und [[⌫]] drücken
```
