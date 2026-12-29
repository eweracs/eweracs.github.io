# Etiquetas {#node-flags}

@lede Controle aspectos concretos con más precisión.

```tiles
## [Punto fijo](#fix-point) | fix-point | F
Mantiene un nodo en su sitio.
## [Flujo de curva](#curve-flow) | curve-flow
Cambia cómo prolonga Italify una curva corta.
## [Espina](#spine) | spine
Controla cómo se transforman las curvas con inflexión.
## [Sin corrección de curva](#no-curve-correction) | no-curve-correction | N
Solo inclina una curva.
## [Trampa de tinta](#inktrap) | inktrap | I
Conserva el tamaño de una trampa de tinta.
## [Terminación](#terminal) | terminal | C
Trata un segmento recto como el final de un trazo.
```

Seleccione los nodos en el [Tagger](tagger) y presione la tecla, o haga clic derecho para ver la sección *Etiquetas*. La misma tecla quita la etiqueta. Mantenga presionada [[⌥]] para hacer cualquiera de las dos cosas en todos los másteres compatibles a la vez. Las etiquetas también se pueden [copiar y pegar](sync-masters).

## Punto fijo {#fix-point}

El punto fijo mantiene en su sitio un nodo situado entre una curva y una recta. Ajuste su porcentaje para aplicarle una cantidad de corrección a medida.

```figure fix-point
caption: Línea discontinua: la misma curva sin punto fijo.
```

```facts
Se coloca en: Un nodo angular de una curva, o un nodo suave entre una curva y una recta. No en un nodo suave entre dos curvas.
Marca: Cuadrado turquesa
Sujeción parcial: Seleccione el nodo y arrastre el tirador que hay junto a la curva. O haga clic en el tirador y presione [[↑]] [[↓]] para 1 %, con [[⇧]] para 10 %. Con varios nodos seleccionados, un solo tirador los ajusta todos.
Quitar: [[F]] o [[⌫]]
```

```more Nodos dobles, másteres y exportación
- Un nodo doble se comporta como uno sencillo: haga clic en cualquiera de los dos.
- Cada máster conserva su propio valor. [Al exportar](filter#export), una instancia entre másteres recibe un valor intermedio; un máster sin punto fijo cuenta como 0 %.
```

## Flujo de curva {#curve-flow}

Italify corrige una curva a partir de sus extremos. Cuando una curva termina antes de llegar a uno, Italify deduce cómo continuaría: es la línea discontinua, hasta su extremo (el rombo). Si el resultado no convence, ajuste esa suposición.

```figure curve-flow
caption: Al girar el tirador se mueve el extremo supuesto y, con él, la curva corregida. Línea discontinua a la derecha: la curva sin flujo de curva.
```

```facts
Se coloca en: Una esquina donde una curva termina antes de su extremo. Las terminaciones entre dos curvas tienen [un control propio](#terminal-curve-flow).
Ajustar: Seleccione la esquina y arrastre el tirador redondo o la línea del extremo. O haga clic en cualquiera de los dos y presione [[↑]] [[↓]] para 0,5°, con [[⇧]] para 5°. Con varias esquinas seleccionadas, un solo tirador las gira todas.
Marca: Rombo turquesa, una vez ajustado
Quitar: [[⌫]] o *Restablecer flujo de curva*
```

## Espina {#spine}

Las curvas con una inflexión pueden corregirse de forma inesperada. La etiqueta *Espina* le da un control adicional.

```figure spine
caption: Ajuste la línea para controlar la espina. Línea discontinua a la derecha: la espina al 100 %.
```

```facts
Se coloca en: Una curva que gira primero hacia un lado y luego hacia el otro, con o sin nodos intermedios. No en curvas cuadráticas.
Ajustar: Seleccione un nodo o un manejador de la espina y arrastre cualquiera de los extremos de la línea. O haga clic en uno y presione [[↑]] [[↓]] para 1 %, con [[⇧]] para 10 %. Con los dos lados de la espina seleccionados, una sola línea gira ambos.
Por defecto: 100 %. La línea se ajusta ahí al acercarse.
Marca: Rombo turquesa, una vez ajustada
Quitar: [[⌫]] o *Restablecer espina*
```

```more Másteres y exportación
- Cada máster conserva su propio valor. [Al exportar](filter#export), una instancia entre másteres recibe un valor intermedio; un máster sin valor propio cuenta como 100 %.
```

## Sin corrección de curva {#no-curve-correction}

La curva se inclina y, por lo demás, se queda exactamente como está dibujada.

```figure no-curve-correction
caption: Línea discontinua: la misma curva, corregida.
```

```facts
Se coloca en: Los dos nodos finales de un segmento de curva
Marca: Línea amarilla a lo largo de la curva
Prevalece sobre: El [punto fijo](#fix-point), el [flujo de curva](#curve-flow) y la [espina](#spine) de esa curva
```

## Trampa de tinta {#inktrap}

Un segmento recto y corto conserva su longitud y su dirección. Se desplaza para seguir encajando entre sus vecinos corregidos.

```figure inktrap
caption: La longitud de la trampa en unidades. Línea discontinua: sin la etiqueta.
```

```facts
Se coloca en: Los dos nodos finales de un segmento recto, ambos angulares
Marca: Resplandor violeta. Haga clic en cualquier punto de su interior para seleccionar la trampa.
Quitar: [[I]] o [[⌫]]
```

## Terminación {#terminal}

Una terminación es el corte recto al final de un trazo. Use los controles de [*Mantener terminaciones*](filter#parameters) para decidir qué ocurre con su ángulo y su posición. Todas las terminaciones que reconoce el filtro se dibujan en verde.

```tiles
## Encontrada por Italify | terminal
Un corte recto entre dos curvas que van en la misma dirección. No hace falta etiqueta.
## Etiquetada por usted | terminal-tagged | C
Cualquier otro segmento recto entre dos esquinas.
## Excluida | terminal-off | C
Presione la tecla sobre una terminación encontrada por Italify y pasará a ser un segmento normal.
```

```more Esquinas abiertas, nodos dobles y detección automática
- Las esquinas abiertas y los nodos dobles no son un problema: Italify mira más allá, hasta el corte visible.
- *Borrar todas las etiquetas* devuelve las terminaciones de la capa a la detección automática. Para desactivar la detección por completo, use los [ajustes avanzados](filter#hidden-settings).
- Un [ancla](anchor-links) vinculada a un nodo de una terminación la sigue por completo, tanto en horizontal como en vertical.
```

### Ángulo y posición propios de una terminación {#terminal-settings}

Sitúe el puntero sobre una terminación y haga clic en [[icon:button-settings]] para usar valores propios, que sustituyen a los del filtro.

```figure terminal-settings
caption: Línea discontinua: Ángulo 0 %, Posición 100 %.
```

```facts
Ángulo: Con 0 %, el ángulo al que lleva la corrección. Con 100 %, el corte conserva el ángulo que tiene respecto a su trazo en la redonda.
Posición: Con 0 %, el corte se mueve con las curvas corregidas. Con 100 %, se queda donde lo pone una simple inclinación.
Valor gris: Procede del filtro. En cuanto lo cambie, será propio de la terminación, y [[↺]] lo restablece.
Varias: Selecciónelas antes, o haga clic con [[⇧]] en otras mientras los ajustes están abiertos. *Mixto* significa que sus valores son distintos.
Marca: El botón se queda relleno: [[icon:button-settings-own]]
Quitar: [[↺]], en la parte superior de los ajustes, restablece el ángulo y la posición. Con la terminación seleccionada, [[⌫]] o *Quitar ajustes personalizados de terminación* los restablece junto con su flujo de curva.
```

```more Cortes horizontales y verticales, másteres y exportación
- Un corte horizontal o vertical ignora los controles del filtro y se queda en Ángulo 0 %, Posición 100 %, hasta que le dé valores propios.
- Mantenga presionada [[⌥]] para definir o quitar los valores en todos los másteres compatibles.
- [Al exportar](filter#export), los valores se interpolan entre los másteres. Un máster donde la terminación no tiene valores propios aporta los del filtro.
```

### El flujo de curva de una terminación {#terminal-curve-flow}

Entre dos curvas, Italify define por sí mismo el [flujo de curva](#curve-flow): las dos líneas de extremo distan entre sí lo mismo que mide el grosor del trazo. Para cambiarlo, sitúe el puntero sobre la terminación y haga clic en [[icon:button-curve-flow]].

```figure terminal-curve-flow
caption: Línea discontinua a la derecha: ambos lados en Auto.
```

1. **Rombo o línea** – mueve un lado. Vuelve a encajar en Auto cuando se acerca. Con [[⇧]], el otro lado se mueve lo mismo en sentido contrario.
2. **Zona sombreada** – mueve ambos lados a la vez, manteniendo la distancia.
3. **Auto** – iluminado mientras ningún lado esté ajustado. Haga clic para devolver ambos a Auto.

```facts
Porcentaje: La distancia entre las líneas en relación con el grosor del trazo. Sigue al contorno cuando lo edita.
Varias: Selecciónelas antes, o haga clic con [[⇧]] en otras mientras está abierto. Al arrastrar una se ajustan todas.
Todos los másteres: Mantenga presionada [[⌥]] al soltar
Cerrar: Haga clic de nuevo en el botón o en cualquier otro lugar, o presione [[Esc]]
```
