# Mit mehreren Mastern arbeiten {#masters}

@lede Bei mehreren Mastern alles synchron halten.

Sind die Master verknüpft, ist die Arbeit immer auf dem Stand des Haupt-Masters.

Alternativ bei fast jedem Befehl [[⌥]] gedrückt halten, um ihn in allen kompatiblen Mastern auszuführen, einschließlich Brace- und Bracket-Ebenen.

Ebenen mit inkompatibler Kontur werden übersprungen.

```tiles
## [Master verknüpfen](#linked-masters) | link-masters
Die Master **lesen** die Daten einer Quelle. Eine Änderung dort wirkt überall.
## [Übertragen](#copying) | propagate | ⌥
Gibt jedem Master eine **Kopie**. Danach lässt sich jede für sich ändern.
```

```facts
Viele Glyphen: *Auf alle Master übertragen* im [Menü Glyphen → Italify](glyph-menu) verwenden.
```

## Master verknüpfen {#linked-masters}

Verknüpfungen für die ganze Schrift unter *Glyphen → Italify → Master verknüpfen…* einrichten.

```facts
Quelle: Woher die ausgewählten Master ihre Daten beziehen. *Eigene Daten* bedeutet: keine Verknüpfung.
Verknüpfen: *Alle* oder nur *Diagonalen*, *Tags* oder *Ankerverknüpfungen*
Alle verknüpfen mit: Verknüpft alle anderen Master mit einer Quelle.
Vorhandene Daten: Beim Verknüpfen werden die eigenen Daten der Master entfernt; Italify fragt vorher nach. Wird die Verknüpfung aufgehoben, behalten sie eine Kopie.
```

Auf einem verknüpften Master ist alles, was aus der Quelle stammt, grau und lässt sich nicht bearbeiten. Braucht eine Glyphe eigene Daten, per Rechtsklick unter **Quelle** auf die Datenart klicken, um die Verknüpfung auf dieser Ebene aufzuheben. Ein erneuter Klick kehrt zur Quelle zurück.

```figure flow-unlink
alt: Eine Ebene des Masters Bold liest ihre Diagonalen aus Regular; sie sind grau. Im Kontextmenü wird unter „Quelle: Regular“ auf „Diagonalen“ geklickt und die Rückfrage mit „Verknüpfung aufheben“ beantwortet. Die Diagonalen erhalten ihre Farben, und eine Kante wird verankert. Regular bleibt, wie es ist.
```

```more Verknüpfungen im Detail
- Verknüpfungen funktionieren in der Bearbeitungsansicht und beim Export gleich.
- Eine Quelle hat immer eigene Daten. Wird ein verknüpfter Master als Quelle gewählt, entfällt seine eigene Verknüpfung, und die mit ihm verknüpften Master folgen ihm.
- Eine Ebene, deren Kontur nicht zur Quelle passt, behält ihre eigenen Daten. Das Kontextmenü weist darauf hin.
```

## Kopieren, einfügen und übertragen {#copying}

Wer die Daten lieber kopiert, macht mit [[⌥]] aus *Kopieren* den Befehl *Auf alle Master übertragen*. Damit werden die jeweiligen Daten einmalig auf alle Master kopiert. Spätere Änderungen werden nicht synchronisiert.

```tiles
## Auswahl kopieren | copy-paste | ⌘C
Genau das, was ausgewählt ist: Diagonalen, markierte Punkte, Anker oder alles gemischt.
## Auswahl ausschneiden | cut | ⌘X
Nimmt sie von dieser Ebene weg.
## Alles kopieren | copy-all
*Alle Diagonalen*, *Alle Tags* oder *Alle Ankerverknüpfungen kopieren* im Kontextmenü erfasst die ganze Ebene.
## Einfügen | paste | ⌘V
Ergänzt, was schon da ist. Entfernt wird nichts.
```

```facts
Auf alle Master: [[⌥]] gedrückt halten, und aus *Alle … kopieren* wird *… auf alle Master übertragen*.
Tags auf andere Punkte: So viele Punkte auswählen, wie kopiert wurden, dann einfügen. Das geht auch in einer anderen Glyphe.
Eine Diagonale auf einen anderen Strich: Eine einzelne Diagonale kopieren, Punkte mit demselben Aufbau auswählen und einfügen. Ecken, Zusatzpunkte, Achse und verankerte Kante landen an den entsprechenden Stellen.
```
