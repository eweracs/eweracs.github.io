# Tags {#node-flags}

@lede Einzelne Stellen genauer steuern.

```tiles
## [Fixpunkt](#fix-point) | fix-point | F
Hält einen Punkt an seinem Platz.
## [Kurvenfluss](#curve-flow) | curve-flow
Ändert, wie Italify eine kurze Kurve weiterdenkt.
## [Rückgrat](#spine) | spine
Steuert, wie Kurven mit Wendepunkt umgeformt werden.
## [Keine Kurvenkorrektur](#no-curve-correction) | no-curve-correction | N
Eine Kurve nur neigen.
## [Inktrap](#inktrap) | inktrap | I
Behält die Größe eines Inktraps bei.
## [Strichende](#terminal) | terminal | C
Behandelt ein gerades Segment als Ende eines Strichs.
```

Die Punkte im [Tagger](tagger) auswählen und die Taste drücken oder per Rechtsklick den Abschnitt *Tags* öffnen. Dieselbe Taste entfernt den Tag wieder. Mit gedrückter [[⌥]]-Taste wirkt beides auf alle kompatiblen Master. Tags lassen sich auch [kopieren und einfügen](sync-masters).

## Fixpunkt {#fix-point}

Ein Fixpunkt hält einen Punkt zwischen einer Kurve und einer Geraden an seinem Platz. Über seinen Prozentwert lässt sich einstellen, wie viel Korrektur er erhält.

```figure fix-point
caption: Gestrichelt: dieselbe Kurve ohne Fixpunkt.
```

```facts
Geeignet für: Einen Eckpunkt an einer Kurve oder einen glatten Punkt zwischen einer Kurve und einer Geraden. Nicht für einen glatten Punkt zwischen zwei Kurven.
Kennzeichen: Türkises Quadrat
Teilweise halten: Den Punkt auswählen und den Griff neben der Kurve ziehen. Oder auf den Griff klicken und [[↑]] [[↓]] für 1 % drücken, mit [[⇧]] für 10 %. Sind mehrere Punkte ausgewählt, stellt ein Griff alle ein.
Entfernen: [[F]] oder [[⌫]]
```

```more Doppelte Punkte, Master und Export
- Ein doppelter Punkt verhält sich wie ein einzelner: auf einen der beiden klicken.
- Jeder Master behält seinen eigenen Wert. [Beim Export](filter#export) erhält eine Instanz zwischen Mastern einen Wert dazwischen; ein Master ohne Fixpunkt zählt als 0 %.
```

## Kurvenfluss {#curve-flow}

Italify korrigiert eine Kurve anhand ihrer Extreme. Endet eine Kurve, bevor sie eines erreicht, leitet Italify her, wie sie weiterverlaufen würde: die gestrichelte Linie bis zu ihrem Extrem (der Raute). Sieht das Ergebnis nicht richtig aus, lässt sich diese Annahme anpassen.

```figure curve-flow
caption: Wird der Griff gedreht, bewegt sich das angenommene Extrem und mit ihm die korrigierte Kurve. Rechts gestrichelt: die Kurve ohne Kurvenfluss.
```

```facts
Geeignet für: Eine Ecke, an der eine Kurve vor ihrem Extrem endet. Strichenden zwischen zwei Kurven haben [eine eigene Steuerung](#terminal-curve-flow).
Anpassen: Die Ecke auswählen und den runden Griff oder die Linie des Extrems ziehen. Oder auf eines von beiden klicken und [[↑]] [[↓]] für 0,5° drücken, mit [[⇧]] für 5°. Sind mehrere Ecken ausgewählt, dreht ein Griff alle.
Kennzeichen: Türkise Raute, sobald angepasst
Entfernen: [[⌫]] oder *Kurvenfluss zurücksetzen*
```

## Rückgrat {#spine}

Kurven mit einem Wendepunkt werden manchmal anders korrigiert als erwartet. Mit dem Tag *Rückgrat* lassen sie sich genauer steuern.

```figure spine
caption: Über die Linie lässt sich das Rückgrat steuern. Rechts gestrichelt: das Rückgrat bei 100 %.
```

```facts
Geeignet für: Eine Kurve, die sich erst in die eine, dann in die andere Richtung biegt, mit oder ohne Punkte dazwischen. Nicht für quadratische Kurven.
Anpassen: Einen Punkt oder Anfasser des Rückgrats auswählen und eines der beiden Enden der Linie ziehen. Oder auf ein Ende klicken und [[↑]] [[↓]] für 1 % drücken, mit [[⇧]] für 10 %. Sind beide Seiten des Rückgrats ausgewählt, dreht eine Linie beide.
Standard: 100 %. In der Nähe rastet die Linie dort ein.
Kennzeichen: Türkise Raute, sobald angepasst
Entfernen: [[⌫]] oder *Rückgrat zurücksetzen*
```

```more Master und Export
- Jeder Master behält seinen eigenen Wert. [Beim Export](filter#export) erhält eine Instanz zwischen Mastern einen Wert dazwischen; ein Master ohne eigenen Wert zählt als 100 %.
```

## Keine Kurvenkorrektur {#no-curve-correction}

Die Kurve wird geneigt und bleibt sonst genau so, wie sie gezeichnet ist.

```figure no-curve-correction
caption: Gestrichelt: dieselbe Kurve, korrigiert.
```

```facts
Geeignet für: Beide Endpunkte eines Kurvensegments
Kennzeichen: Gelbe Linie entlang der Kurve
Hat Vorrang vor: [Fixpunkt](#fix-point), [Kurvenfluss](#curve-flow) und [Rückgrat](#spine) auf dieser Kurve
```

## Inktrap {#inktrap}

Ein kurzes gerades Segment behält Länge und Richtung. Es wandert so mit, dass es weiterhin zwischen seinen korrigierten Nachbarn sitzt.

```figure inktrap
caption: Die Länge des Inktraps in Einheiten. Gestrichelt: ohne den Tag.
```

```facts
Geeignet für: Beide Endpunkte eines geraden Segments, beides Eckpunkte
Kennzeichen: Violettes Leuchten. Irgendwo hineinklicken, um den Inktrap auszuwählen.
Entfernen: [[I]] oder [[⌫]]
```

## Strichende {#terminal}

Ein Strichende ist der gerade Schnitt, mit dem ein Strich endet. Was mit seinem Winkel und seiner Position geschieht, steuern die Regler unter [*Strichenden beibehalten*](filter#parameters). Jedes Strichende, das der Filter erkennt, ist grün eingezeichnet.

```tiles
## Von Italify erkannt | terminal
Ein gerader Schnitt zwischen zwei Kurven, die in dieselbe Richtung laufen. Ein Tag ist nicht nötig.
## Von Hand markiert | terminal-tagged | C
Jedes andere gerade Segment zwischen zwei Ecken.
## Ausgenommen | terminal-off | C
Die Taste auf einem erkannten Strichende drücken, und es wird zu einem gewöhnlichen Segment.
```

```more Offene Ecken, doppelte Punkte und automatische Erkennung
- Offene Ecken und doppelte Punkte sind kein Problem: Italify sieht über sie hinweg auf den sichtbaren Schnitt.
- *Alle Tags entfernen* überlässt die Strichenden der Ebene wieder der automatischen Erkennung. Ganz ausschalten lässt sich die Erkennung in den [erweiterten Einstellungen](filter#hidden-settings).
- Ein [Anker](anchor-links), der mit einem Punkt eines Strichendes verknüpft ist, folgt diesem vollständig, seitwärts ebenso wie auf und ab.
```

### Eigener Winkel und eigene Position {#terminal-settings}

Auf ein Strichende zeigen und auf [[icon:button-settings]] klicken, um ihm eigene Werte zu geben, die statt derer des Filters gelten.

```figure terminal-settings
caption: Gestrichelt: Winkel 0 %, Position 100 %.
```

```facts
Winkel: Bei 0 % der Winkel, der sich aus der Korrektur ergibt. Bei 100 % behält der Schnitt den Winkel, den er in der Aufrechten zu seinem Strich hat.
Position: Bei 0 % wandert der Schnitt mit den korrigierten Kurven mit. Bei 100 % bleibt er dort, wo eine reine Neigung ihn hinsetzt.
Grauer Wert: Stammt vom Filter. Sobald er geändert wird, gehört er dem Strichende selbst; [[↺]] setzt ihn zurück.
Mehrere: Vorher auswählen oder bei geöffneten Einstellungen mit [[⇧]] weitere anklicken. *Gemischt* bedeutet, dass ihre Werte voneinander abweichen.
Kennzeichen: Der Knopf bleibt gefüllt: [[icon:button-settings-own]]
Entfernen: [[↺]] oben in den Einstellungen setzt Winkel und Position zurück. Ist das Strichende ausgewählt, setzen [[⌫]] oder *Eigene Einstellungen für Strichenden entfernen* diese und seinen Kurvenfluss zurück.
```

```more Horizontale und vertikale Schnitte, Master und Export
- Ein horizontaler oder vertikaler Schnitt ignoriert die Regler des Filters und bleibt bei Winkel 0 %, Position 100 %, bis er eigene Werte erhält.
- [[⌥]] gedrückt halten, um die Werte in allen kompatiblen Mastern festzulegen oder zu entfernen.
- [Beim Export](filter#export) werden die Werte zwischen den Mastern interpoliert. Hat das Strichende in einem Master keine eigenen, zählen dort die des Filters.
```

### Der Kurvenfluss eines Strichendes {#terminal-curve-flow}

Zwischen zwei Kurven legt Italify den [Kurvenfluss](#curve-flow) selbst fest: Die beiden Extremlinien liegen so weit auseinander, wie der Strich dick ist. Um das zu ändern, auf das Strichende zeigen und auf [[icon:button-curve-flow]] klicken.

```figure terminal-curve-flow
caption: Rechts gestrichelt: beide Seiten auf Auto.
```

1. **Raute oder Linie** – bewegt eine Seite. In der Nähe von Auto rastet sie dort wieder ein. Mit [[⇧]] bewegt sich die andere Seite genauso weit in die Gegenrichtung.
2. **Schattierte Fläche** – bewegt beide Seiten gemeinsam, bei gleichem Abstand.
3. **Auto** – leuchtet, solange keine Seite angepasst ist. Ein Klick setzt beide zurück.

```facts
Prozentwert: Der Abstand zwischen den Linien im Verhältnis zur Dicke des Strichs. Er folgt der Kontur, wenn sie bearbeitet wird.
Mehrere: Vorher auswählen oder mit [[⇧]] weitere anklicken, solange die Steuerung geöffnet ist. Eines zu ziehen stellt alle ein.
Alle Master: Beim Loslassen [[⌥]] gedrückt halten
Schließen: Noch einmal auf den Knopf oder irgendwo anders klicken oder [[Esc]] drücken
```
