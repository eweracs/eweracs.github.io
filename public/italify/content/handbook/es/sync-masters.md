# Trabajar con varios másteres {#masters}

@lede Mantenga su trabajo sincronizado entre varios másteres.

Vincule los másteres para que su trabajo esté siempre sincronizado con el máster principal.

También puede mantener presionada [[⌥]] con casi cualquier comando para ejecutarlo en todos los másteres compatibles, incluidas las capas de llave { } y de corchete [ ].

Las capas con un contorno incompatible se omiten.

```tiles
## [Vincular másteres](#linked-masters) | link-masters
Los másteres **leen** los datos de un solo origen. Cámbielos ahí y cambiarán en todas partes.
## [Propagar](#copying) | propagate | ⌥
Da a cada máster una **copia**. Después, cada una se puede cambiar por separado.
```

```facts
Muchos glifos: Use *Propagar a todos los másteres* en el [menú Glifo → Italify](glyph-menu).
```

## Vincular másteres {#linked-masters}

Configure los vínculos de toda la fuente en *Glifo → Italify → Vincular másteres…*

```facts
Origen: De dónde toman sus datos los másteres seleccionados. *Datos propios* significa que no hay vínculo.
Vincular: *Todo*, o solo *Diagonales*, *Etiquetas* o *Vínculos de anclas*
Vincular todos a: Vincula todos los demás másteres a un mismo origen.
Datos existentes: Al vincular se eliminan los datos propios de los másteres; Italify pregunta antes. Al desvincular, conservan una copia.
```

En un máster vinculado, todo lo que procede del origen aparece en gris y no se puede editar. Si un glifo necesita datos propios, haga clic derecho y elija el tipo de datos en **Origen** para desvincularlo en esa capa. Haga clic de nuevo para volver al origen.

```figure flow-unlink
alt: Una capa del máster Bold lee sus diagonales de Regular; aparecen en gris. En el menú contextual se hace clic en «Diagonales» bajo «Origen: Regular» y se responde a la pregunta con «Desvincular». Las diagonales recuperan sus colores y se ancla un borde. Regular se queda como está.
```

```more Los vínculos en detalle
- Los vínculos funcionan igual en la vista de edición y al exportar.
- Un origen siempre tiene datos propios. Si elige como origen un máster vinculado, se elimina su propio vínculo, y los másteres que estaban vinculados a él lo siguen.
- Una capa cuyo contorno no coincide con el origen conserva sus propios datos. El menú contextual lo indica.
```

## Copiar, pegar y propagar {#copying}

Si prefiere copiar sus datos, con [[⌥]] el comando *Copiar* se convierte en *Propagar a todos los másteres*. Así se copian una sola vez los datos correspondientes a todos los másteres. No se mantendrán sincronizados cuando haga cambios más adelante.

```tiles
## Copiar la selección | copy-paste | ⌘C
Exactamente lo que está seleccionado: diagonales, nodos etiquetados, anclas o una mezcla.
## Cortar la selección | cut | ⌘X
La quita de esta capa.
## Copiar todo | copy-all
*Copiar todas las diagonales*, *todas las etiquetas* o *todos los vínculos de anclas*, en el menú contextual, toma toda la capa.
## Pegar | paste | ⌘V
Se añade a lo que ya hay. No se elimina nada.
```

```facts
A todos los másteres: Mantenga presionada [[⌥]], y *Copiar…* se convierte en *Propagar … a todos los másteres*.
Etiquetas en otros nodos: Seleccione tantos nodos como haya copiado y pegue. También funciona en otro glifo.
Una diagonal en otro trazo: Copie una sola diagonal, seleccione nodos con la misma estructura y pegue. Las esquinas, los extras, el eje y el borde anclado acaban en los lugares correspondientes.
```
