# Das Menü Glyphen → Italify {#glyph-menu}

@lede Der Tagger arbeitet auf einer Ebene. Dieses Menü wirkt auf alle ausgewählten Glyphen zugleich, in der Schriftansicht wie in der Bearbeitungsansicht.

```tiles
## [Erstellen aus…](filter#generate-from) | generate-from
Legt den Master fest, aus dem die ausgewählten Ebenen erstellt werden.
## Auto → Diagonalen markieren | diagonal
Findet und markiert Diagonalen. Vorhandene bleiben unverändert.
## Auto → Anker verknüpfen | anchor-link
Verknüpft Anker, die noch keine Verknüpfung haben: *Alle* oder die unter *Festlegen…* angekreuzten.
## Auf alle Master übertragen | propagate
Kopiert die Daten der ausgewählten Ebenen auf die anderen Master.
## Entfernen | clear | ⌥
Entfernt die Daten von den ausgewählten Ebenen. Mit gedrückter Taste in allen Mastern.
## Importieren | copy-paste
Übernimmt die Daten aus einem anderen Master oder einer anderen Schrift. **Ersetzt**, was die Glyphen haben.
## [Master verknüpfen…](sync-masters#linked-masters) | link-masters
Lässt Master die Daten einer Quelle gemeinsam nutzen. Gilt für die ganze Schrift.
## [Einstellungen und Lizenzen…](settings) | settings
Lizenzen, Tastenkombinationen, erweiterte Optionen und Neuheiten.
## [Forum](https://italify.discourse.group/) | forum
Fragen stellen, Fehler melden, Arbeiten zeigen.
```

```facts
Welche Daten: *Auf alle Master übertragen* und *Entfernen* bieten *Diagonalen*, *Tags*, *Ankerverknüpfungen* oder *Alle* an; bei *Importieren* lassen sie sich ankreuzen.
Inkompatible Konturen: *Auf alle Master übertragen* und *Importieren* überspringen diese Glyphen.
Verknüpfte Master: *Auto*, *Auf alle Master übertragen* und *Entfernen* überspringen Ebenen, die ihre Daten aus einer Quelle lesen. *Importieren* gibt ihnen eigene Daten.
Welche Punkte: *Anker verknüpfen* richtet sich nach *Anker automatisch verknüpfen mit* in den [erweiterten Einstellungen](settings#advanced).
```
