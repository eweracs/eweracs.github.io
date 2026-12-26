# Tipps {#tips}

@lede Sieht ein Ergebnis falsch aus, liegt es meist an einem dieser Punkte.

## Gute Pfade zeichnen {#good-paths}

```tiles
## Punkte auf Extremen | path-extremes
Überall, wo eine Kurve eines hat.
## Ausgewogene Anfasser | path-handles
Zu lange Anfasser verursachen ungewollte Wendepunkte.
## Verbundene Pfade | path-connected
Eine glatt ansetzende Schulter sollte mit ihrem Stamm einen Pfad bilden.
## Keine Punkte an Wendestellen | path-inflection
Ein *s* gelingt meist besser ohne Punkte in seinem Rückgrat.
```

```facts
Zu lange Anfasser finden: *mekkablue → Paths → Path Problem Finder* oder das Plugin *Show Angled Handles*
Anfasser ausgleichen: *mekkablue → Paths → Tunnify*
Gespiegelte Komponenten finden: *mekkablue → Components → Component Problem Finder*. Komponenten möglichst nicht skalieren, spiegeln oder neigen, und die automatische Ausrichtung verwenden.
```

## Zuerst die Diagonalen markieren {#tag-first}

Nicht markierte Diagonalen werden nur geneigt. *Diagonalen automatisch markieren* ausführen, bevor die Parameter beurteilt werden.

## Die Schulter als eigener Pfad {#separate-shoulder}

Setzt eine Schulter glatt an ihrem Stamm an, ist aber ein eigener Pfad, bricht die Verbindung auf. Dagegen helfen zwei Wege:

```figure smooth-shoulder
```

1. **Ein Pfad** – die Schulter mit dem Stamm verbinden. Das ist der sicherste Weg.
2. **Als [Strichende](tags#terminal) markieren** – den Fuß der Schulter im Inneren des Stamms markieren. Seinen Winkel auf 100 % und seine Position auf 0 % setzen.
