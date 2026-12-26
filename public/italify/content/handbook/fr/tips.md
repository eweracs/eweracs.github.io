# Conseils {#tips}

@lede Si un résultat ne semble pas bon, la cause est généralement l’une de celles-ci.

## Dessiner de bons tracés {#good-paths}

```tiles
## Des nœuds aux extrêmes | path-extremes
Partout où une courbe en a un.
## Des poignées équilibrées | path-handles
Des poignées trop longues créent des inflexions indésirables.
## Des tracés reliés | path-connected
Une épaule lisse doit former un seul tracé avec son fût.
## Pas de nœuds d’inflexion | path-inflection
Un *s* est généralement plus réussi sans nœuds dans sa courbe centrale.
```

```facts
Trouver les poignées trop longues: *mekkablue → Paths → Path Problem Finder*, ou l’extension *Show Angled Handles*
Équilibrer les poignées: *mekkablue → Paths → Tunnify*
Trouver les composantes retournées: *mekkablue → Components → Component Problem Finder*. Évitez de mettre à l’échelle, de retourner et d’incliner les composantes, et utilisez l’alignement automatique.
```

## Baliser d’abord les diagonales {#tag-first}

Les diagonales non balisées sont seulement inclinées. Exécutez *Baliser les diagonales automatiquement* avant de juger les paramètres.

## Le cas de l’épaule séparée {#separate-shoulder}

Si une épaule rejoint son fût en douceur mais constitue un tracé séparé, la jonction se rompt. Il y a deux solutions :

```figure smooth-shoulder
```

1. **Un seul tracé** – reliez l’épaule au fût. C’est la solution la plus sûre.
2. **Une balise [Terminaison](tags#terminal)** – balisez le pied de l’épaule à l’intérieur du fût. Réglez son angle sur 100 % et sa position sur 0 %.
