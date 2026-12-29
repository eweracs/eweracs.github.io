# Typischer Arbeitsablauf {#workflow}

@lede Italify lässt sich in jeder Phase eines Projekts einsetzen, und kaum etwas muss doppelt gemacht werden.

## 1. Mit einer fertigen Aufrechten beginnen {#upright}

Saubere Pfade liefern die besten Ergebnisse: Punkte auf den Extremen, ausgewogene Anfasser, verbundene Pfade. Mehr dazu in den [Tipps](tips).

```figure flow-upright
alt: Ein Punkt rückt auf sein Extrem, ungleiche Anfasser werden ausgeglichen, und eine Schulter wird mit ihrem Stamm zu einem Pfad mit offener Ecke verbunden.
```

## 2. Die Diagonalen markieren {#bulk-tag}

Alle Glyphen **eines Masters** auswählen, am besten eines leichten, und *Glyphen → Italify → Auto → [Diagonalen markieren](glyph-menu)* wählen. Die anderen Master folgen in Schritt 8.

```figure flow-diagonals
alt: Die Diagonalen dreier ausgewählter Glyphen werden über das Menü „Glyphen“ markiert.
```

## 3. Die Anker verknüpfen {#anchors}

*Glyphen → Italify → Auto → [Anker verknüpfen](anchor-links)* wählen, damit die Akzente der Korrektur folgen.

```figure flow-anchors
alt: Die Anker dreier ausgewählter Glyphen werden über das Menü „Glyphen“ verknüpft.
```

## 4. Diagonalen und Ankerverknüpfungen prüfen {#review}

Alle Glyphen mit dem [Tagger](tagger) durchgehen und wo nötig nachbessern:

```showcase
## [Fehlende Diagonale](diagonals#creating-diagonals) | add-diagonal | D
Die Punkte auswählen und die Diagonale hinzufügen.
## [Verankerte Kante](diagonals#anchor-edges) | anchor-edge | A
Eine Kante muss an ihrem Platz bleiben, etwa die Außenseite eines *V*.
## [Scharnierecken](diagonals#hinge-corners) | set-hinge | H
Zwei Ecken müssen an ihrem Platz bleiben, etwa bei einem *Z*.
## [Zusatzpunkte](diagonals#extras) | add-extras | E
Zur Diagonale gehören mehr Punkte als die vier Ecken.
## [Unerwünschte Verknüpfung](anchor-links#linking) | remove-link | ⌫
Den Anker auswählen und seine Verknüpfungen entfernen.
## [Verknüpfungsrichtung](anchor-links#linking) | link-direction | icon:button-direction
Die Bewegungsrichtung von Ankern ändern, die mit Kurvenüberschneidungen verknüpft sind.
```

## 5. Die Ausnahmen markieren {#node-tags}

Ausnahmen mit den passenden [Tags](tags) anpassen:

```showcase
## [Fixpunkt](tags#fix-point) | use-fix-point | F
Festlegen, wie weit sich ein bestimmter Punkt bewegt.
## [Kurvenfluss](tags#curve-flow) | use-curve-flow
Anpassen, wie kurze Kurvensegmente umgeformt werden.
## [Rückgrat](tags#spine) | use-spine
Steuern, wie Kurven mit Wendepunkt behandelt werden.
## [Inktrap](tags#inktrap) | use-inktrap | I
Die Länge von Inktraps beibehalten.
## [Strichende](tags#terminal) | use-terminal | C
Die Form der Strichenden steuern.
```

## 6. Die Parameter einstellen {#tune}

*Filter → Italify* öffnen, einen Winkel festlegen und die [Regler](filter#parameters) anhand der Vorschau beurteilen. Im Tagger [[Leertaste]] und [[⇧]] gedrückt halten, um schnell eine Vorschau zu sehen.

```figure flow-parameters
alt: Der Italify-Filter öffnet sich neben den Buchstaben n, o, v und a. Der Winkel wird auf 12 Grad gesetzt, dann werden die Regler für Kurven, Strichenden und Diagonalen nacheinander von 0 hochgezogen. Bei den Strichenden ist der obere Teil des a vergrößert, bei den Diagonalen das v.
```

## 7. Die Parameter speichern {#scope}

Die Werte für die Schrift [speichern](filter#saving-parameters) und, wo nötig, andere für einen Master, eine Glyphe oder eine [Gruppe](groups) wie die runden Buchstaben.

```figure save-parameters
alt: Ein Regler wird bewegt, unter „Für:“ wird die Ebene gewählt, und die Werte werden gespeichert.
```

## 8. Auf die anderen Master bringen {#propagate}

Sobald Diagonalen, Ankerverknüpfungen und Tags geprüft sind, die Daten mit den anderen Mastern [verknüpfen oder auf sie übertragen](sync-masters#masters). Verknüpft bleibt alles synchron (bei kompatiblen Glyphen); für einzelne Ebenen lässt sich die Verknüpfung aufheben, um die Daten dort zu bearbeiten. Beim Übertragen werden die Daten einmal kopiert und lassen sich danach in den anderen Mastern bearbeiten.

```gestures
flow-link: **[Master verknüpfen](sync-masters#linked-masters).** Alle Master lesen dieselbe Quelle.
flow-propagate: **Übertragen.** Jeder Master erhält eine Kopie. Wo nötig, in den anderen Mastern nachbessern.
```

## 9. Die Master duplizieren {#duplicate}

**Wichtig:** Ein duplizierter Master ist nicht aktiviert. Wer für seine Master Credits verwendet hat, macht die **aktivierten Originale** zu den Kursiven und behält die neuen Duplikate als Aufrechte.

Den Kursivwinkel der neuen kursiven Master festlegen. Mit [*Erstellen aus*](filter#generate-from) lassen sie sich aktualisieren, wann immer sich die Aufrechte ändert.

```figure flow-duplicate
alt: Ein aktivierter Master wird dupliziert. Die beiden tauschen die Plätze, dann wird das Original zur Kursiven, und die Kopie bleibt als Aufrechte.
```

## 10. Anwenden oder beim Export ausführen {#apply}

```gestures
flow-apply: **[Anwenden](filter).** Den Italify-Filter in den Mastern verwenden und bei Bedarf von Hand nachbessern.
flow-export: **[Beim Export ausführen](filter#export).** Statt die Master zu duplizieren, Italify erst beim Export ausführen. So lässt sich schnell testen, solange an der Aufrechten noch gearbeitet wird.
```
