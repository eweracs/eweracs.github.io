# El menú Glifo → Italify {#glyph-menu}

@lede El Tagger actúa sobre una capa. Este menú actúa sobre todos los glifos seleccionados a la vez, en la vista de la fuente o en la vista de edición.

```tiles
## [Generar desde…](filter#generate-from) | generate-from
Define el máster desde el que se generan las capas seleccionadas.
## Auto → Etiquetar diagonales | diagonal
Encuentra y etiqueta diagonales. Las existentes no cambian.
## Auto → Vincular anclas | anchor-link
Vincula las anclas que no tienen vínculo: *Todas*, o las que marque en *Definir…*
## Propagar a todos los másteres | propagate
Copia los datos de las capas seleccionadas a los demás másteres.
## Eliminar | clear | ⌥
Quita los datos de las capas seleccionadas. Mantenga presionada la tecla para todos los másteres.
## Importar | copy-paste
Toma los datos de otro máster o de otra fuente. **Reemplaza** lo que tienen los glifos.
## [Vincular másteres…](sync-masters#linked-masters) | link-masters
Permite que los másteres compartan los datos de un solo origen. Se aplica a toda la fuente.
## [Ajustes y licencias…](settings) | settings
Licencias, atajos, opciones avanzadas y novedades.
## [Foro](https://italify.discourse.group/) | forum
Pregunte, informe de errores, comparta su trabajo.
```

```facts
Qué datos: *Propagar* y *Eliminar* ofrecen *Diagonales*, *Etiquetas*, *Vínculos de anclas* o *Todo*; en *Importar* puede marcarlos.
Contornos incompatibles: *Propagar* e *Importar* omiten estos glifos.
Másteres vinculados: *Auto*, *Propagar* y *Eliminar* omiten las capas que leen sus datos de un origen. *Importar* les da datos propios.
Qué puntos: *Vincular anclas* sigue lo indicado en *Vincular anclas automáticamente a*, en los [ajustes avanzados](settings#advanced).
```
