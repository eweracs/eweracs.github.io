# Der Filter {#filter}

@lede *Filter → Italify* neigt die ausgewählten Glyphen und korrigiert sie. Die Vorschau zeigt, was *Anwenden* ergibt.

## Das Fenster {#dialogue}

```explore filter-window
hint: Auf einen Teil des Fensters zeigen, um zu sehen, was er tut. | Auf einen Teil des Fensters tippen, um zu sehen, was er tut.
## Winkel | angle
Wie stark geneigt wird, in Grad. [[↺]] übernimmt den Kursivwinkel des Masters. Bei geschlossenem Schloss gilt immer der Winkel der aktuellen Ebene.
[→ Winkel](#angle)
## Erstellen aus | generate-from
Baut die Ebene bei jedem Ausführen des Filters aus einem anderen Master neu auf. Die Aufrechte ändern, den Filter erneut ausführen, und die Kursive ist aktuell.
[→ Eine Ebene aus einem anderen Master erstellen](#generate-from)
## Für | save-for
Speichert die Werte der Regler für die Schrift, einen Master, eine Glyphe, eine Ebene oder eine Gruppe. Die Zeile darüber sagt, welche Werte gelten; über das Menü **⋯** lassen sie sich entfernen.
[→ Parameter speichern](#saving-parameters)
## Kurvenkorrektur | curve-correction
Beim Neigen verzerren sich Strichstärke und Form der Kurven. Das wird hier korrigiert. Je nach Winkel und Entwurf passt meist ein Wert zwischen 40 und 70 %.
[→ Kurvenkorrektur](#curve-correction)
## Strichenden beibehalten | keep-terminals
Was mit dem Schnitt am Ende eines Strichs geschieht, wenn die Kurven daneben korrigiert werden: wie viel von seinem Winkel er behält und ob er an seinem Platz bleibt oder der Kurvenkorrektur folgt.
[→ Strichenden beibehalten](#keep-terminals)
## Diagonalkorrektur | diagonal-correction
Beim Neigen werden manche Diagonalen fetter und andere magerer. Hiermit behalten sie ihre Stärke. Wirkt nur auf markierte Diagonalen.
[→ Diagonalkorrektur](#diagonal-correction)
## Stammkompensation | stem-compensation
Ein geneigter Stamm ist etwas dünner als ein aufrechter. Zum Ausgleich wird die ganze Glyphe verbreitert.
[→ Stammkompensation](#stem-compensation)
## Extrempunkte beibehalten | keep-extremes
Setzt Punkte wieder auf die Extreme der Kurven, wo immer das möglich ist.
[→ Extrempunkte beibehalten](#keep-extremes)
## Menü | menu
Enthält *PreFilter-Parameter kopieren* für den Export und das Fenster [*Einstellungen und Lizenzen…*](settings).
[→ Italify beim Export](#export)
```

## Parameter {#parameters}

#### Winkel {#angle} | Grad | Standard 0°

[[↺]] übernimmt den Kursivwinkel des Masters. Bei geschlossenem Schloss gilt immer der Winkel der aktuellen Ebene.

#### Kurvenkorrektur {#curve-correction} | 0–100 % | Standard 100 %

Je nach Winkel und Entwurf passt meist ein Wert zwischen 40 und 70 %. Bei steilen Winkeln ist weniger Korrektur besser.

```figure curve-correction
caption: Gestrichelt: nur geneigt.
```

#### Strichenden beibehalten {#keep-terminals} | Standard Winkel 0 % | Standard Position 100 %

Legt fest, was mit dem Schnitt am Ende eines Segments geschieht, nachdem die angrenzenden Kurven korrigiert wurden.

```figure keep-terminals
caption: Gestrichelt: Winkel 0 %, Position 100 %.
```

```facts
Winkel: Bei 0 % wird der Schnitt geneigt. Bei 100 % behält er den Winkel, den er in der Aufrechten zu seinem Strich hat.
Position: Bei 0 % wandert der Schnitt mit den korrigierten Kurven mit. Bei 100 % bleibt er dort, wo die Neigung ihn hinsetzt.
Wirkt auf: Schräge Schnitte. Horizontale und vertikale bleiben immer bei den Standardwerten.
Ausnahmen: Einem Strichende [eigene Werte](tags#terminal-settings) geben oder eines [markieren](tags#terminal), das Italify nicht erkannt hat.
```

#### Diagonalkorrektur {#diagonal-correction} | 0–100 % | Standard 100 %

Steuert die Korrektur der Strichstärke geneigter Diagonalen. Wirkt nur auf [markierte Diagonalen](diagonals).

```figure diagonal-correction
caption: Die Zahlen geben die Dicke der Schenkel an. Gestrichelt: nur geneigt.
```

#### Stammkompensation {#stem-compensation} | 0–100 % | Standard 0 %

Ein geneigter Stamm ist etwas dünner als ein aufrechter. Zum Ausgleich wird die ganze Glyphe samt ihrer Breite verbreitert.

Nützlich, um den Strichkontrast exakt zu erhalten, wenn danach mit den RMX Tools weitergearbeitet wird.

```figure stem-compensation
caption: Dicke des Stamms und Breite der Glyphe. Gestrichelt: bei 0 %.
```

#### Extrempunkte beibehalten {#keep-extremes} | an / aus | Standard aus

Setzt Punkte wieder auf die Extreme der Kurven, wo immer das möglich ist. Die Toleranz lässt sich in den erweiterten Einstellungen anpassen.

```figure keep-extremes
caption: Wo sich die Kontur um mehr als die [Toleranz](#hidden-settings) verschieben würde, bleibt der Punkt, wo er ist.
```

## Eine Ebene aus einem anderen Master erstellen {#generate-from}

*Erstellen aus* ankreuzen, um eine Ebene bei jedem Ausführen des Filters aus einem anderen Master neu aufzubauen. Hat sich die Aufrechte geändert, den Filter erneut ausführen, und die Kursive ist aktuell.

```facts
Tags: Diagonalen, Tags und Ankerverknüpfungen werden aus der **Quelle** gelesen.
Parameter: Es gelten die [gespeicherten Parameter](#saving-parameters) der erstellten Ebene.
Achtung: Was auf der erstellten Ebene gezeichnet wird, wird beim nächsten Mal ersetzt. *Erstellen aus* abwählen, bevor sie nachbearbeitet wird.
Viele Glyphen: Alle auswählen oder [*Glyphen → Italify → Erstellen aus…*](glyph-menu) verwenden
Beim Export: Spielt keine Rolle
```

## Parameter speichern {#saving-parameters}

Die Regler einstellen, unter **Für:** wählen, wofür die Werte gelten, und auf *Speichern* klicken. Treffen auf eine Glyphe mehrere zu, gelten die spezifischsten:

```chain
Ebene | Glyphe | [Gruppe](groups) | Master | Schrift | Global
caption: *Global* gilt, solange nichts gespeichert ist, und merkt sich die letzten Reglerstellungen.
```

```figure save-parameters
caption: Die Zeile über *Für* sagt, welche Werte gelten.
```

```facts
Entfernen: Im Menü **⋯** über *Parameter entfernen für…*
Mehrere Glyphen: *Unterschiedliche Parameter* bedeutet, dass ihre Werte voneinander abweichen.
Beim Export: Gespeicherte Werte haben Vorrang vor denen im Parameter der Instanz.
```

## Italify beim Export {#export}

Die Quellen aufrecht lassen und Italify die Instanzen neigen lassen. Dazu einer Instanz unter *Schrift-Info → Exportieren* einen `PreFilter`-Parameter hinzufügen. Am einfachsten: im Fenster die Regler einstellen, im Menü unten links *PreFilter-Parameter kopieren* wählen und ihn dort einfügen.

```
Italify;angle:9.5;curveCorrection:0.8;keepTerminalAngle:1
```

**Wichtig:** `PreFilter` verwenden, nicht `Filter`. Ein `Filter` läuft erst, nachdem Überlappungen entfernt wurden, und das kann die Tags zerstören.

```more Alle Argumente
Was weggelassen wird, erhält den Wert in Klammern.

- `angle` – in Grad (0)
- `curveCorrection`, `diagonalCorrection` – 0 bis 1 (1)
- `stemCompensation` – 0 bis 1 (0)
- `keepTerminalAngle` – 0 bis 1 (0)
- `keepTerminalPosition` – 0 bis 1 (1)
- `keepExtremes` – 1 oder 0 (0)
- `taggedDiagonalsOnly` – 1 oder 0 (1), siehe [erweiterte Einstellungen](#hidden-settings)
- `autoDetectTerminals` – 1 oder 0 (1), siehe [erweiterte Einstellungen](#hidden-settings)
- `include` oder `exclude` – Glyphennamen, durch Kommas getrennt, mit `*` als Platzhalter: `exclude:A,B,*-ar`. Ist beides angegeben, gilt `include`.
```

```more Instanzen zwischen Mastern
- Gespeicherte Parameter werden interpoliert: Auf halbem Weg zwischen einem Master mit 40 % und einem mit 100 % erhält eine Instanz 70 %. Jenseits des äußersten Masters bleiben dessen Werte unverändert.
- Das gilt auch für die Werte eines [Fixpunkts](tags#fix-point), eines [Rückgrats](tags#spine), eines [Kurvenflusses](tags#curve-flow) (sofern jeder Master einen hat) und die [Einstellungen eines Strichendes](tags#terminal-settings).
- Diagonalen und alle anderen Tags stammen vom ersten Master, aus dem die Instanz entsteht.
- Bei Master-Credits muss jeder Master, aus dem die Instanz entsteht, [aktiviert](settings#licences) sein. Ein Pass deckt alle Instanzen ab.
```

## Erweiterte Einstellungen {#hidden-settings}

Diese stehen unter [*Einstellungen und Lizenzen… → Erweitert*](settings#advanced) und gelten für alle Schriften.

```facts
Überschneidungen bereinigen: An. Wo die Korrektur an einer engen Verbindung eine Kontur über eine kurze Linie hinausschieben würde, werden stattdessen beide Punkte auf dieselbe Stelle gesetzt. Die Master bleiben kompatibel.
Nur markierte Diagonalen korrigieren: An. Ausgeschaltet werden alle geraden diagonalen Segmente korrigiert, mit unvorhersehbaren Ergebnissen.
Strichenden automatisch erkennen: An. Ausgeschaltet werden nur markierte [Strichenden](tags#terminal) beibehalten.
Anker automatisch verknüpfen mit: Alles außer Eckpunkten. Womit [*Anker automatisch verknüpfen*](anchor-links#auto-link) verknüpfen darf.
Extrempunkte beibehalten – Toleranz: 1 Einheit. Wie weit sich die Kontur verschieben darf, damit ein Punkt auf sein Extrem kommt.
```

```more Einstellungen per Skript
Die Schlüssel heißen `flattenIntersections`, `taggedDiagonalsOnly`, `autoDetectTerminals`, `autoLinkSmoothNodes`, `autoLinkCornerNodes`, `autoLinkPathIntersections`, `autoLinkCurveIntersections` und `keepExtremesTolerance`, jeweils mit `com.eweracs.italify.` davor: `Glyphs.defaults["com.eweracs.italify.flattenIntersections"] = False`
```
