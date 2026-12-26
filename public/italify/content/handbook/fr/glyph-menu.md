# Le menu Glyphe → Italify {#glyph-menu}

@lede Le Tagger agit sur un seul calque. Ce menu agit sur tous les glyphes sélectionnés à la fois, dans l’affichage police comme dans l’affichage édition.

```tiles
## [Générer depuis…](filter#generate-from) | generate-from
Définit le master depuis lequel les calques sélectionnés sont générés.
## Auto → Baliser les diagonales | diagonal
Trouve et balise les diagonales. Celles qui existent restent inchangées.
## Auto → Lier les ancres | anchor-link
Lie les ancres qui n’ont pas de lien : *Toutes*, ou celles que vous cochez sous *Définir…*
## Propager à tous les masters | propagate
Copie les données des calques sélectionnés dans les autres masters.
## Supprimer | clear | ⌥
Retire les données des calques sélectionnés. Maintenez la touche pour tous les masters.
## Importer | copy-paste
Prend les données d’un autre master ou d’une autre police. **Remplace** ce que contiennent les glyphes.
## [Lier les masters…](sync-masters#linked-masters) | link-masters
Permet aux masters de partager les données d’une seule source. S’applique à toute la police.
## [Réglages et licences…](settings) | settings
Licences, raccourcis, options avancées et nouveautés.
## [Forum](https://italify.discourse.group/) | forum
Posez vos questions, signalez des bogues, montrez votre travail.
```

```facts
Quelles données: *Propager* et *Supprimer* proposent *Diagonales*, *Balises*, *Liens d’ancres* ou *Tout* ; *Importer* vous laisse les cocher.
Contours incompatibles: *Propager* et *Importer* ignorent ces glyphes.
Masters liés: *Auto*, *Propager* et *Supprimer* ignorent les calques qui lisent leurs données dans une source. *Importer* leur donne des données propres.
Quels points: *Lier les ancres* suit *Lier les ancres automatiquement à*, dans les [réglages avancés](settings#advanced).
```
