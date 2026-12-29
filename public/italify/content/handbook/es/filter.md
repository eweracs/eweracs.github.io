# El filtro {#filter}

@lede *Filtros → Italify* inclina los glifos seleccionados y los corrige. La vista previa muestra lo que obtendrá con *Aplicar*.

## La ventana {#dialogue}

```explore filter-window
hint: Señale una parte de la ventana para ver qué hace. | Toque una parte de la ventana para ver qué hace.
## Ángulo | angle
Cuánto se inclina, en grados. [[↺]] toma el ángulo de cursiva del máster. Con el candado cerrado se usa siempre el ángulo de la capa actual.
[→ Ángulo](#angle)
## Generar desde | generate-from
Reconstruye la capa a partir de otro máster cada vez que se ejecuta el filtro. Cambie la redonda, vuelva a ejecutar el filtro y la cursiva estará al día.
[→ Generar una capa desde otro máster](#generate-from)
## Para | save-for
Guarda los valores de los controles para la fuente, un máster, un glifo, una capa o un grupo. La línea de arriba indica qué valores están en uso, y el menú **⋯** los elimina.
[→ Guardar parámetros](#saving-parameters)
## Corrección de curvas | curve-correction
Al inclinar, se distorsionan el peso y la forma de las curvas. Esto los corrige. Según el ángulo y el diseño, lo que mejor suele funcionar es un valor entre 40 y 70 %.
[→ Corrección de curvas](#curve-correction)
## Mantener terminaciones | keep-terminals
Qué ocurre con el corte al final de un trazo cuando se corrigen las curvas contiguas: cuánto conserva de su ángulo, y si se queda en su sitio o se mueve con la corrección de curvas.
[→ Mantener terminaciones](#keep-terminals)
## Corrección de diagonales | diagonal-correction
Al inclinar, unas diagonales engordan y otras adelgazan. Esto conserva su peso. Solo actúa sobre las diagonales etiquetadas.
[→ Corrección de diagonales](#diagonal-correction)
## Compensación de astas | stem-compensation
Un asta inclinada es algo más fina que una vertical. Esto ensancha todo el glifo para compensarlo.
[→ Compensación de astas](#stem-compensation)
## Mantener nodos en extremos | keep-extremes
Vuelve a colocar los nodos en los extremos de las curvas, siempre que sea posible.
[→ Mantener nodos en extremos](#keep-extremes)
## Menú | menu
Contiene *Copiar parámetro PreFilter*, que puede usar al exportar, y la ventana [*Ajustes y licencias…*](settings).
[→ Usar Italify al exportar](#export)
```

## Parámetros {#parameters}

#### Ángulo {#angle} | grados | predeterminado 0°

[[↺]] toma el ángulo de cursiva del máster. Cierre el candado para usar siempre el ángulo de la capa actual.

#### Corrección de curvas {#curve-correction} | 0–100 % | predeterminado 100 %

Según el ángulo y el diseño, lo que mejor suele funcionar es un valor entre 40 y 70 %. Con ángulos pronunciados conviene corregir menos.

```figure curve-correction
caption: Línea discontinua: solo inclinado.
```

#### Mantener terminaciones {#keep-terminals} | predeterminado Ángulo 0 % | predeterminado Posición 100 %

Controla cómo se trata el corte al final de un segmento una vez corregidas las curvas adyacentes.

```figure keep-terminals
caption: Línea discontinua: Ángulo 0 %, Posición 100 %.
```

```facts
Ángulo: Con 0 %, el corte se inclina. Con 100 %, conserva el ángulo que tiene respecto a su trazo en la redonda.
Posición: Con 0 %, el corte se mueve con las curvas corregidas. Con 100 %, se queda donde lo pone la inclinación.
Se aplica a: Los cortes oblicuos. Los horizontales y verticales mantienen siempre los valores predeterminados.
Excepciones: Dé a una terminación [valores propios](tags#terminal-settings), o [etiquete](tags#terminal) una que Italify no haya encontrado.
```

#### Corrección de diagonales {#diagonal-correction} | 0–100 % | predeterminado 100 %

Controla la corrección del peso de las diagonales inclinadas. Solo actúa sobre las [diagonales etiquetadas](diagonals).

```figure diagonal-correction
caption: Los números son el grosor de cada pierna. Línea discontinua: solo inclinado.
```

#### Compensación de astas {#stem-compensation} | 0–100 % | predeterminado 0 %

Un asta inclinada es algo más fina que una vertical. Esto ensancha todo el glifo para compensarlo, junto con su ancho.

Útil para conservar con exactitud el contraste, de cara a ajustes posteriores con las RMX Tools.

```figure stem-compensation
caption: Grosor del asta y ancho del glifo. Línea discontinua: con 0 %.
```

#### Mantener nodos en extremos {#keep-extremes} | activado / desactivado | predeterminado desactivado

Vuelve a colocar los nodos en los extremos de las curvas, siempre que sea posible. Puede ajustar la tolerancia en los ajustes avanzados.

```figure keep-extremes
caption: Donde el contorno se movería más que la [tolerancia](#hidden-settings), el nodo se queda donde está.
```

## Generar una capa desde otro máster {#generate-from}

Marque *Generar desde* para reconstruir una capa a partir de otro máster cada vez que se ejecute el filtro. Cuando cambie la redonda, vuelva a ejecutar el filtro y la cursiva estará al día.

```facts
Etiquetas: Las diagonales, las etiquetas y los vínculos de anclas se leen del **origen**.
Parámetros: Se aplican los [parámetros guardados](#saving-parameters) de la capa generada.
Atención: Todo lo que dibuje en la capa generada se reemplaza la próxima vez. Desmarque *Generar desde* antes de retocarla.
Muchos glifos: Selecciónelos todos, o use [*Glifo → Italify → Generar desde…*](glyph-menu)
Al exportar: No interviene
```

## Guardar parámetros {#saving-parameters}

Ajuste los controles deslizantes, elija en **Para:** a qué se aplican y haga clic en *Guardar*. Si a un glifo le corresponden varios, prevalecen los más específicos:

```chain
Capa | Glifo | [Grupo](groups) | Máster | Fuente | Global
caption: *Global* se aplica mientras no haya nada guardado, y conserva las últimas posiciones de los controles.
```

```figure save-parameters
caption: La línea situada sobre *Para* indica qué valores están en uso.
```

```facts
Eliminar: En el menú **⋯**, *Eliminar parámetros de…*
Varios glifos: *Varios parámetros definidos* significa que sus valores son distintos.
Al exportar: Los valores guardados tienen prioridad sobre los del parámetro de la instancia.
```

## Usar Italify al exportar {#export}

Mantenga sus archivos en redonda y deje que Italify incline las instancias. Añada un parámetro `PreFilter` a una instancia en *Información de la fuente → Exportaciones*. Lo más fácil: ajuste los controles en la ventana del filtro, elija *Copiar parámetro PreFilter* en el menú de la parte inferior izquierda y péguelo ahí.

```
Italify;angle:9.5;curveCorrection:0.8;keepTerminalAngle:1
```

**Importante:** use `PreFilter`, no `Filter`. Un `Filter` se ejecuta después de eliminar las superposiciones, lo que puede estropear sus etiquetas.

```more Todos los argumentos
Lo que omita toma el valor entre paréntesis.

- `angle` – en grados (0)
- `curveCorrection`, `diagonalCorrection` – de 0 a 1 (1)
- `stemCompensation` – de 0 a 1 (0)
- `keepTerminalAngle` – de 0 a 1 (0)
- `keepTerminalPosition` – de 0 a 1 (1)
- `keepExtremes` – 1 o 0 (0)
- `taggedDiagonalsOnly` – 1 o 0 (1), véanse los [ajustes avanzados](#hidden-settings)
- `autoDetectTerminals` – 1 o 0 (1), véanse los [ajustes avanzados](#hidden-settings)
- `include` o `exclude` – nombres de glifos separados por comas, con `*` como comodín: `exclude:A,B,*-ar`. Si se indican ambos, se usa `include`.
```

```more Instancias entre másteres
- Los parámetros guardados se interpolan: a medio camino entre un máster con 40 % y otro con 100 %, una instancia recibe 70 %. Más allá del último máster, sus valores se mantienen.
- Lo mismo ocurre con los valores de un [punto fijo](tags#fix-point), una [espina](tags#spine), un [flujo de curva](tags#curve-flow) (cuando todos los másteres tienen uno) y los [ajustes de una terminación](tags#terminal-settings).
- Las diagonales y todas las demás etiquetas proceden del primer máster del que se genera la instancia.
- Con créditos de máster, todos los másteres de los que se genera la instancia tienen que estar [activados](settings#licences). Un pase cubre todas las instancias.
```

## Ajustes avanzados {#hidden-settings}

Se encuentran en [*Ajustes y licencias… → Avanzado*](settings#advanced) y se aplican a todas las fuentes.

```facts
Aplanar intersecciones: Activado. Donde, en una unión estrecha, la corrección empujaría un contorno más allá de una línea corta, ambos nodos se colocan en el mismo punto. Los másteres siguen siendo compatibles.
Corregir solo diagonales etiquetadas: Activado. Si se desactiva, se corrigen todos los segmentos diagonales rectos, con resultados imprevisibles.
Detectar terminaciones automáticamente: Activado. Si se desactiva, solo se mantienen las [terminaciones](tags#terminal) que etiquete.
Vincular anclas automáticamente a: Todo menos los nodos angulares. A qué puede vincular [*Vincular anclas automáticamente*](anchor-links#auto-link).
Mantener nodos en extremos – tolerancia: 1 unidad. Cuánto puede moverse el contorno para que un nodo llegue a su extremo.
```

```more Definirlos desde un script
Las claves son `flattenIntersections`, `taggedDiagonalsOnly`, `autoDetectTerminals`, `autoLinkSmoothNodes`, `autoLinkCornerNodes`, `autoLinkPathIntersections`, `autoLinkCurveIntersections` y `keepExtremesTolerance`, todas precedidas de `com.eweracs.italify.`: `Glyphs.defaults["com.eweracs.italify.flattenIntersections"] = False`
```
