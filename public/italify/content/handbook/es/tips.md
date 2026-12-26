# Consejos {#tips}

@lede Si un resultado no se ve bien, suele deberse a alguna de estas causas.

## Dibujar buenos trazados {#good-paths}

```tiles
## Nodos en los extremos | path-extremes
Allí donde una curva tenga uno.
## Manejadores equilibrados | path-handles
Los manejadores demasiado largos causan inflexiones no deseadas.
## Trazados conectados | path-connected
Un hombro suave debe formar un solo trazado con su asta.
## Sin nodos de inflexión | path-inflection
Una *s* suele quedar mejor sin nodos en su espina.
```

```facts
Encontrar manejadores demasiado largos: *mekkablue → Paths → Path Problem Finder*, o el plugin *Show Angled Handles*
Equilibrar manejadores: *mekkablue → Paths → Tunnify*
Encontrar componentes volteados: *mekkablue → Components → Component Problem Finder*. Evite escalar, voltear e inclinar componentes, y use la alineación automática.
```

## Etiquetar primero las diagonales {#tag-first}

Las diagonales sin etiquetar solo se inclinan. Ejecute *Etiquetar diagonales automáticamente* antes de juzgar los parámetros.

## El caso del hombro separado {#separate-shoulder}

Si un hombro se une suavemente a su asta pero es un trazado aparte, la unión se rompe. Hay dos soluciones:

```figure smooth-shoulder
```

1. **Un solo trazado** – conecte el hombro con el asta. Es la opción más segura.
2. **Etiqueta [Terminación](tags#terminal)** – etiquete el pie del hombro dentro del asta. Ponga su ángulo en 100 % y su posición en 0 %.
