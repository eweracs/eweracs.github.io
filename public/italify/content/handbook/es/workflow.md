# Un flujo de trabajo típico {#workflow}

@lede Italify sirve en cualquier fase de su proyecto y le evita hacer el mismo trabajo dos veces.

## 1. Partir de una redonda terminada {#upright}

Los trazados limpios dan los mejores resultados: nodos en los extremos, manejadores equilibrados, trazados conectados. Consulte los [consejos](tips).

```figure flow-upright
alt: Un nodo pasa a su extremo, unos manejadores desiguales se equilibran y un hombro se une con su asta en un solo trazado, con una esquina abierta.
```

## 2. Etiquetar las diagonales {#bulk-tag}

Seleccione todos los glifos de **un solo máster**, a ser posible uno fino, y elija *Glifo → Italify → Auto → [Etiquetar diagonales](glyph-menu)*. Los demás másteres vienen en el paso 8.

```figure flow-diagonals
alt: Las diagonales de tres glifos seleccionados se etiquetan desde el menú Glifo.
```

## 3. Vincular las anclas {#anchors}

Elija *Glifo → Italify → Auto → [Vincular anclas](anchor-links)* para que los acentos sigan la corrección.

```figure flow-anchors
alt: Las anclas de tres glifos seleccionados se vinculan desde el menú Glifo.
```

## 4. Revisar las diagonales y los vínculos de anclas {#review}

Recorra todos los glifos con el [Tagger](tagger) y retoque lo que haga falta:

```showcase
## [Falta una diagonal](diagonals#creating-diagonals) | add-diagonal | D
Seleccione los nodos y añádala.
## [Borde anclado](diagonals#anchor-edges) | anchor-edge | A
Un borde debe quedarse en su sitio, como en el exterior de una *V*.
## [Esquinas de bisagra](diagonals#hinge-corners) | set-hinge | H
Dos esquinas deben quedarse en su sitio, como en una *Z*.
## [Extras](diagonals#extras) | add-extras | E
La diagonal tiene más nodos que las cuatro esquinas.
## [Vínculo no deseado](anchor-links#linking) | remove-link | ⌫
Seleccione el ancla y quite sus vínculos.
## [Dirección del vínculo](anchor-links#linking) | link-direction | icon:button-direction
Cambie la dirección en que se mueven las anclas vinculadas a intersecciones con una curva.
```

## 5. Etiquetar las excepciones {#node-tags}

Use las [etiquetas](tags) adecuadas para ajustar las excepciones:

```showcase
## [Punto fijo](tags#fix-point) | use-fix-point | F
Controle cuánto se mueve un nodo concreto.
## [Flujo de curva](tags#curve-flow) | use-curve-flow
Ajuste la transformación de los segmentos de curva cortos.
## [Espina](tags#spine) | use-spine
Controle cómo se transforman las curvas con inflexión.
## [Trampa de tinta](tags#inktrap) | use-inktrap | I
Conserve la longitud de las trampas de tinta.
## [Terminación](tags#terminal) | use-terminal | C
Controle la forma de las terminaciones de sus letras.
```

## 6. Ajustar los parámetros {#tune}

Abra *Filtros → Italify*, defina un ángulo y juzgue los [controles deslizantes](filter#parameters) con la vista previa. En el Tagger, mantenga presionadas [[Espacio]] y [[⇧]] para ver una vista previa rápida.

```figure flow-parameters
alt: El filtro Italify se abre junto a las letras n, o, v y a. El ángulo se fija en 12 grados; después, los controles de curvas, terminaciones y diagonales suben desde 0 uno tras otro, con un primer plano de la parte superior de la a para las terminaciones y de la v para las diagonales.
```

## 7. Guardar los parámetros {#scope}

[Guárdelos](filter#saving-parameters) para la fuente, y otros valores donde hagan falta: para un máster, un glifo o un [grupo](groups), como las letras redondas.

```figure save-parameters
alt: Se mueve un control deslizante, se elige la capa en «Para» y se guardan los valores.
```

## 8. Llevarlo a los demás másteres {#propagate}

Cuando haya comprobado sus diagonales, vínculos de anclas y etiquetas, [vincule los datos con los demás másteres o propáguelos](sync-masters#masters). Al vincularlos, todo se mantiene sincronizado (en los glifos compatibles); si hace falta, puede desvincular una capa concreta y editar ahí los datos. Al propagarlos, los datos se copian una sola vez y después puede editarlos en los demás másteres.

```gestures
flow-link: **[Vincular másteres](sync-masters#linked-masters).** Todos los másteres leen el mismo origen.
flow-propagate: **Propagar.** Cada máster recibe una copia. Haga ajustes en los demás másteres donde sea necesario.
```

## 9. Duplicar los másteres {#duplicate}

**Importante:** un máster duplicado no está activado. Si ha usado créditos en sus másteres, convierta los **originales activados** en las cursivas y conserve los duplicados nuevos como redondas.

Defina el ángulo de cursiva de los nuevos másteres cursivos. Con [*Generar desde*](filter#generate-from) puede actualizarlos cada vez que cambie la redonda.

```figure flow-duplicate
alt: Se duplica un máster activado. Los dos intercambian sus lugares; después, el original se convierte en la cursiva y la copia se queda como redonda.
```

## 10. Aplicar, o ejecutar al exportar {#apply}

```gestures
flow-apply: **[Aplicar](filter).** Use el filtro Italify en sus másteres, donde puede retocar a mano si hace falta.
flow-export: **[Ejecutar al exportar](filter#export).** En lugar de duplicar sus másteres, ejecute Italify al exportar. Así puede hacer pruebas rápidas mientras las redondas aún están en desarrollo.
```
