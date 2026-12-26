# Diagonales {#diagonal-marks}

@lede Para que las diagonales conserven su peso, incluso inclinadas.

## Qué es una diagonal {#diagonals}

Cuatro **esquinas** que enmarcan un trazo, más los nodos que haya a lo largo de él. El filtro los corrige juntos.

```figure diagonal
```

```facts
Verde: Las esquinas
Azul: Todo lo demás que pertenece a la diagonal, con su eje en el centro
Rosa: Un [borde anclado](#anchor-edges) o [esquinas de bisagra](#hinge-corners)
Naranja: La diagonal está seleccionada. Haga clic en la zona coloreada para seleccionar una, o con [[⇧]] para seleccionar varias.
Rojo: La diagonal está [corrupta](#corruption)
```

## Crear y eliminar diagonales {#creating-diagonals}

```facts
Una: Seleccione sus nodos (al menos cuatro) y presione [[D]]. Italify elige las esquinas y el resto pasa a ser [extras](#extras).
Todas a la vez: Haga clic derecho y elija *Etiquetar diagonales automáticamente*, o use el [menú Glifo → Italify](glyph-menu) para muchos glifos. Las diagonales existentes no cambian.
Todos los másteres: Mantenga presionada [[⌥]]
Eliminar: Seleccione la diagonal y presione [[⌫]]. *Borrar todas las diagonales*, en el menú contextual, elimina todas las diagonales de la capa.
```

```more Cuando no se puede añadir una diagonal
- Su centro tiene que estar dentro de la zona negra.
- Dos diagonales pueden compartir dos nodos como máximo.
- Un extra pertenece a una sola diagonal.
```

## Bordes anclados {#anchor-edges}

Una diagonal se corrige en torno a su centro, así que ambos bordes se mueven un poco. Un borde anclado se queda en su sitio y el otro asume toda la corrección.

```figure anchored-edge
caption: Línea discontinua: corregida en torno al centro.
```

```facts
Definir: Haga clic en un borde y presione [[A]]. Para anclar varios, haga clic antes con [[⇧]] en los bordes de otras diagonales.
Marca: Borde rosa
Automático: Una diagonal nueva situada en el exterior del glifo recibe un borde exterior anclado.
Límite: Uno por diagonal, y no junto con esquinas de bisagra
```

## Esquinas de bisagra {#hinge-corners}

Dos esquinas opuestas se quedan en su sitio y lo que cambia es el ángulo del trazo. Así, por ejemplo, la diagonal de una *z* sigue unida a sus barras.

```figure hinge-corners
caption: Línea discontinua: sin esquinas de bisagra.
```

```facts
Definir: Seleccione una esquina, o dos opuestas, y presione [[H]]. Funciona con varias diagonales a la vez.
Marca: Anillos rosas, unidos por una línea discontinua
```

## Extras {#extras}

Nodos a lo largo del trazo que no son esquinas. Como extras, se mueven con la diagonal.

```figure extras
caption: Línea discontinua: sin extras, la corrección no llega a las piernas.
```

```facts
Añadir: Seleccione la diagonal y los nodos, y presione [[E]]
Quitar: Seleccione los extras y presione [[E]]
Manejadores: También pueden ser extras, si su nodo pertenece a la diagonal. En ese caso, su curva queda fuera de la corrección de curvas.
```

## Invertir el eje {#flip-axis}

El eje indica en qué dirección va el trazo. Los trazos muy gruesos pueden ser más anchos que largos, y puede que Italify elija la dirección equivocada. Seleccione la diagonal y haga clic en [[icon:button-flip]], en su centro.

```figure flip-axis
caption: El número es el grosor del trazo, que en la redonda es de 281. Línea discontinua: con el eje equivocado.
```

## Corregir esquinas {#corner-swap}

```gestures
swap-corner: **¿Esquina equivocada?** Arrastre su halo hasta el nodo correcto. La esquina antigua pasa a ser un extra.
rebuild-corner: **¿Falta una esquina?** Señale un borde rojo y arrastre el punto hasta el nodo que debe sustituirla.
```

### Diagonales corruptas {#corruption}

Una diagonal se vuelve roja cuando ya no tiene cuatro esquinas, por ejemplo después de *Eliminar superposición* o de borrar un nodo.

```facts
Reparar todas: *Resolver diagonales corruptas*, en el menú contextual, reconstruye lo que puede y elimina el resto.
Eliminar una esquina: Haga clic en ella y presione [[⌫]]
```
