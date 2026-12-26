# Vínculos de anclas {#anchor-links}

@lede Para que las anclas se corrijan igual que sus curvas.

```figure anchor-link
caption: Línea discontinua: el acento en un ancla sin vínculo.
```

## Vincular anclas {#linking}

```gestures
link-anchor: **Vincular.** Arrastre desde el ancla hasta un nodo. Un ancla puede tener cualquier número de vínculos.
unlink-anchor: **Quitar.** Arrastre el vínculo fuera de su nodo, o hasta otro para moverlo.
link-direction: **Dirección.** Un ancla vinculada a un punto de una curva se mueve en horizontal o en vertical. Haga clic en la flecha para cambiar.
```

```facts
Marca: El ancla pasa de azul a violeta, con una línea de puntos hasta cada nodo.
Quitar todos: Seleccione el ancla y presione [[⌫]]
Todos los másteres: Mantenga presionada [[⌥]]
```

## Cómo se mueve un ancla vinculada {#anchor-movement}

Vinculada a un nodo de una curva, un ancla se mueve la mitad que el nodo, lo que mantiene los acentos ópticamente centrados. Vinculada a cualquier otra cosa, se mueve lo mismo. Con varios vínculos, toma el promedio.

## Vincular automáticamente {#auto-link}

*Vincular anclas automáticamente*, en el menú contextual, vincula todas las anclas que aún no tienen vínculo, o solo las seleccionadas. Para muchos glifos, use [*Glifo → Italify → Auto → Vincular anclas*](glyph-menu).

```facts
En una intersección: Se vincula a la intersección
En una curva: Se vincula a ese punto de la curva
En cualquier otro lugar: Se vincula al nodo suave más cercano, a 220 unidades como máximo (con 1000 UPM)
Opciones: *Vincular anclas automáticamente a*, en los [ajustes avanzados](settings#advanced), limita o amplía la elección. Un ancla que no encuentra nada adecuado se queda sin vínculo.
Precisión: Hasta 4 unidades de distancia (con 1000 UPM) se sigue considerando *en*.
Otros másteres: Compruebe antes un máster y después [propague](sync-masters#copying) los vínculos.
```

Desde un script, [`auto_link_anchors`](../python-api#bulk) elige las anclas por su nombre.
