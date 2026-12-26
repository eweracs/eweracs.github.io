# Ankerverknüpfungen {#anchor-links}

@lede Damit Anker genauso korrigiert werden wie die Kurven.

```figure anchor-link
caption: Gestrichelt: der Akzent an einem Anker ohne Verknüpfung.
```

## Anker verknüpfen {#linking}

```gestures
link-anchor: **Verknüpfen.** Vom Anker auf einen Punkt ziehen. Ein Anker kann beliebig viele Verknüpfungen haben.
unlink-anchor: **Entfernen.** Die Verknüpfung von ihrem Punkt wegziehen – oder auf einen anderen, um sie zu verschieben.
link-direction: **Richtung.** Ein Anker, der mit einer Stelle auf einer Kurve verknüpft ist, bewegt sich nach links und rechts oder auf und ab. Zum Wechseln auf den Pfeil klicken.
```

```facts
Kennzeichen: Der Anker wechselt von Blau zu Violett, mit einer gepunkteten Linie zu jedem Punkt.
Alle entfernen: Den Anker auswählen und [[⌫]] drücken
Alle Master: [[⌥]] gedrückt halten
```

## Wie sich ein verknüpfter Anker bewegt {#anchor-movement}

Ist er mit einem Punkt auf einer Kurve verknüpft, bewegt sich ein Anker halb so weit wie der Punkt. So bleiben Akzente optisch zentriert. Mit allem anderen verknüpft, bewegt er sich genauso weit. Bei mehreren Verknüpfungen gilt der Durchschnitt.

## Automatisch verknüpfen {#auto-link}

*Anker automatisch verknüpfen* im Kontextmenü verknüpft alle Anker, die noch keine Verknüpfung haben, oder nur die ausgewählten. Für viele Glyphen [*Glyphen → Italify → Auto → Anker verknüpfen*](glyph-menu) verwenden.

```facts
Auf einer Überschneidung: Wird mit der Überschneidung verknüpft
Auf einer Kurve: Wird mit dieser Stelle der Kurve verknüpft
Überall sonst: Wird mit dem nächsten glatten Punkt verknüpft, der höchstens 220 Einheiten entfernt ist (bei 1000 UPM)
Optionen: *Anker automatisch verknüpfen mit* in den [erweiterten Einstellungen](settings#advanced) schränkt die Auswahl ein oder erweitert sie. Ein Anker, der nichts Passendes findet, bleibt unverknüpft.
Genauigkeit: Bis zu 4 Einheiten Abstand (bei 1000 UPM) zählen noch als *auf*.
Andere Master: Zuerst einen Master prüfen, dann die Verknüpfungen [übertragen](sync-masters#copying).
```

In Skripten wählt [`auto_link_anchors`](../python-api#bulk) die Anker nach Namen aus.
