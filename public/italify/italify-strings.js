/* Italify docs – the words of the handbook that aren’t in its Markdown: the
   site’s header and footer, the chapter list, and the labels in the figures.
   Loaded by the handbook’s pages only.

   One line per text, looked up by its English (main.js, `localized`); the
   translations stand in the order of `languages`. What Glyphs or Italify
   itself shows is worded as there: Glyphs’ own menus, and
   Italify/Localizable.xcstrings. “Glyph (menu)” and
   “Glyphs (of a group)” say which “Glyph” or “Glyphs” is meant: the app’s
   name stays as it is. A text without a line stays English.
   Spaces before : ; ! ? and inside « » in French are no-break spaces. */

window.ITALIFY_STRINGS = {
	languages: ["de", "fr", "es"],
	texts: {
		/* ---- The page ---- */
		"Overview": ["Übersicht", "Présentation", "Presentación"],
		"Buy": ["Kaufen", "Acheter", "Comprar"],
		"Handbook": ["Handbuch", "Manuel", "Manual"],
		"Python API": ["Python-API", "API Python", "API de Python"],
		"Forum": ["Forum", "Forum", "Foro"],
		"Italify – a plugin for": ["Italify – ein Plugin für", "Italify – un plugin pour", "Italify – un plugin para"],
		"Menu": ["Menü", "Menu", "Menú"],
		"Language": ["Sprache", "Langue", "Idioma"],
		"Switch to dark mode": ["Zum dunklen Modus wechseln", "Passer au mode sombre", "Cambiar al modo oscuro"],
		"Switch to light mode": ["Zum hellen Modus wechseln", "Passer au mode clair", "Cambiar al modo claro"],
		"Contents": ["Inhalt", "Sommaire", "Contenido"],
		"All chapters": ["Alle Kapitel", "Tous les chapitres", "Todos los capítulos"],
		"Handbook contents": ["Inhalt des Handbuchs", "Sommaire du manuel", "Contenido del manual"],
		"Chapter navigation": ["Kapitelnavigation", "Navigation entre les chapitres", "Navegación entre capítulos"],
		"← Previous": ["← Zurück", "← Précédent", "← Anterior"],
		"Next →": ["Weiter →", "Suivant →", "Siguiente →"],
		"Close": ["Schließen", "Fermer", "Cerrar"],

		/* ---- The chapters ---- */
		"Italify Handbook": ["Italify-Handbuch", "Manuel d’Italify", "Manual de Italify"],
		"Installation": ["Installation", "Installation", "Instalación"],
		"A typical workflow": ["Typischer Arbeitsablauf", "Exemple de flux de travail", "Un flujo de trabajo típico"],
		"The filter": ["Der Filter", "Le filtre", "El filtro"],
		"The tagger": ["Der Tagger", "Le Tagger", "El Tagger"],
		"Diagonals": ["Diagonalen", "Diagonales", "Diagonales"], // also in the figures
		"Tags": ["Tags", "Balises", "Etiquetas"],
		"Anchor links": ["Ankerverknüpfungen", "Liens d’ancres", "Vínculos de anclas"],
		"Glyph groups": ["Glyphengruppen", "Groupes de glyphes", "Grupos de glifos"],
		"Working across masters": ["Mit mehreren Mastern arbeiten", "Travailler sur plusieurs masters", "Trabajar con varios másteres"],
		"The Glyph → Italify menu": ["Das Menü Glyphen → Italify", "Le menu Glyphe → Italify", "El menú Glifo → Italify"],
		"Settings and licences": ["Einstellungen und Lizenzen", "Réglages et licences", "Ajustes y licencias"],
		"Tips": ["Tipps", "Conseils", "Consejos"],
		"Keyboard reference": ["Tastaturübersicht", "Raccourcis clavier", "Atajos de teclado"],

		/* ---- Figures: around the drawing ---- */
		"In the tagger": ["Im Tagger", "Dans le Tagger", "En el Tagger"],
		"After Italify": ["Nach Italify", "Après Italify", "Después de Italify"],
		"Upright": ["Aufrecht", "Romain", "Redonda"],
		"Italic": ["Kursiv", "Italique", "Cursiva"],
		"Two paths": ["Zwei Pfade", "Deux tracés", "Dos trazados"],
		"One path": ["Ein Pfad", "Un seul tracé", "Un solo trazado"],
		"Tagged": ["Markiert", "Balisé", "Etiquetado"],
		"Space": ["Leertaste", "Espace", "Espacio"],
		"Play": ["Abspielen", "Lecture", "Reproducir"],
		"Pause": ["Pause", "Pause", "Pausa"],
		"Fix Point": ["Fixpunkt", "Point fixe", "Punto fijo"],
		"Curve Flow": ["Kurvenfluss", "Flux de courbe", "Flujo de curva"],
		"Spine": ["Rückgrat", "Courbe centrale", "Espina"],
		"No Curve Correction": ["Keine Kurvenkorrektur", "Courbe non corrigée", "Sin corrección de curva"],
		"Inktrap": ["Inktrap", "Piège à encre", "Trampa de tinta"],
		"Outer line": ["Äußere Linie", "Ligne extérieure", "Línea exterior"],
		"Inner line": ["Innere Linie", "Ligne intérieure", "Línea interior"],
		"Anchored edges": ["Verankerte Kanten", "Côtés ancrés", "Bordes anclados"],
		"Hinge corners": ["Scharnierecken", "Coins charnières", "Esquinas de bisagra"],
		"Crossbar nodes as extras": ["Punkte am Querstrich als Zusatzpunkte", "Nœuds de la barre en extras", "Nodos de la barra como extras"],
		"Flip the axis": ["Achse wechseln", "Inverser l’axe", "Invertir el eje"],
		"Anchor linked": ["Anker verknüpft", "Ancre liée", "Ancla vinculada"],

		/* ---- Figures: the filter’s window ---- */
		"Angle": ["Winkel", "Angle", "Ángulo"],
		"Position": ["Position", "Position", "Posición"],
		"Generate from": ["Erstellen aus", "Générer depuis", "Generar desde"],
		"Save for:": ["Für:", "Pour :", "Para:"],
		"Save": ["Speichern", "Enregistrer", "Guardar"],
		"Using <tspan>Font</tspan> parameters.": ["<tspan>Schrift</tspan>-Parameter aktiv.", "Paramètres utilisés : <tspan>Police</tspan>.", "<tspan>Fuente</tspan>: parámetros en uso."],
		"Using <tspan>Layer</tspan> parameters.": ["<tspan>Ebenen</tspan>-Parameter aktiv.", "Paramètres utilisés : <tspan>Calque</tspan>.", "<tspan>Capa</tspan>: parámetros en uso."],
		"<tspan>Font</tspan> parameters modified.": ["<tspan>Schrift</tspan>-Werte geändert.", "Valeurs modifiées : <tspan>Police</tspan>.", "<tspan>Fuente</tspan>: valores modificados."],
		"Font": ["Schrift", "Police", "Fuente"],
		"Master": ["Master", "Master", "Máster"],
		"Glyph": ["Glyphe", "Glyphe", "Glifo"],
		"Layer": ["Ebene", "Calque", "Capa"],
		"Group (font)": ["Gruppe (Schrift)", "Groupe (police)", "Grupo (fuente)"],
		"Group (master)": ["Gruppe (Master)", "Groupe (master)", "Grupo (máster)"],
		"Curve correction": ["Kurvenkorrektur", "Correction des courbes", "Corrección de curvas"],
		"Keep terminals": ["Strichenden beibehalten", "Conserver les terminaisons", "Mantener terminaciones"],
		"Diagonal correction": ["Diagonalkorrektur", "Correction des diagonales", "Corrección de diagonales"],
		"Stem compensation": ["Stammkompensation", "Compensation des fûts", "Compensación de astas"],
		"Keep nodes on extremes": ["Extrempunkte beibehalten", "Conserver les extrêmes", "Mantener nodos en extremos"],
		"Cancel": ["Abbrechen", "Annuler", "Cancelar"],
		"Apply": ["Anwenden", "Appliquer", "Aplicar"],

		/* ---- Figures: Glyphs, its menus and the Plugin Manager ---- */
		"File": ["Datei", "Fichier", "Archivo"],
		"Edit": ["Bearbeiten", "Édition", "Editar"],
		"Glyph (menu)": ["Glyphen", "Glyphe", "Glifo"],
		"Path": ["Pfade", "Tracé", "Trazados"],
		"Tag Diagonals": ["Diagonalen markieren", "Baliser les diagonales", "Etiquetar diagonales"],
		"Link Anchors": ["Anker verknüpfen", "Lier les ancres", "Vincular anclas"],
		"Plugin Manager": ["Plugin-Manager", "Gestionnaire d’extensions", "Gestor de plugins"],
		"Search": ["Suchen", "Rechercher", "Buscar"],
		"Install": ["Installieren", "Installer", "Instalar"],
		"Remove": ["Löschen", "Supprimer", "Eliminar"],
		"Italify is your solution to optically corrected obliques.": ["Italify ist die Lösung für optisch korrigierte Kursive.", "Italify est votre solution pour des obliques optiquement corrigées.", "Italify es su solución para oblicuas con corrección óptica."],

		/* ---- Figures: the Groups palette ---- */
		"Italify Groups": ["Italify-Gruppen", "Groupes Italify", "Grupos de Italify"],
		"8 glyphs selected": ["8 Glyphen ausgewählt", "8 glyphes sélectionnés", "8 glifos seleccionados"],
		"Group:": ["Gruppe:", "Groupe :", "Grupo:"],
		"None": ["Keine", "Aucun", "Ninguno"],
		"New Group…": ["Neue Gruppe…", "Nouveau groupe…", "Nuevo grupo…"],
		"Arabic": ["Arabisch", "Arabe", "Árabe"],
		"Round": ["Rund", "Rondes", "Redondas"],
		"Curve": ["Kurve", "Courbe", "Curva"],
		"Term. ∠": ["Ende ∠", "Term. ∠", "Term. ∠"],
		"Term. ↔": ["Ende ↔", "Term. ↔", "Term. ↔"],
		"Diagonal": ["Diagonale", "Diagonale", "Diagonal"],
		"Stem": ["Stamm", "Fût", "Asta"],
		"Glyphs (of a group)": ["Glyphen", "Glyphes", "Glifos"],
		"Open in new Tab": ["In neuem Tab öffnen", "Ouvrir dans un nouvel onglet", "Abrir en pestaña nueva"],
		"Rename…": ["Umbenennen…", "Renommer…", "Renombrar…"],
		"Delete…": ["Löschen…", "Supprimer…", "Eliminar…"],

		/* ---- Figures: masters ---- */
		"Source: Regular": ["Quelle: Regular", "Source : Regular", "Origen: Regular"],
		"Unlink the diagonals from Regular?": ["Verknüpfung der Diagonalen mit Regular aufheben?", "Délier les diagonales de Regular ?", "¿Desvincular las diagonales de Regular?"],
		"Changes in Regular will no longer be applied in this layer.": ["Änderungen in Regular werden auf dieser Ebene nicht mehr übernommen.", "Les modifications de Regular ne seront plus appliquées à ce calque.", "Los cambios en Regular ya no se aplicarán en esta capa."],
		"Unlink": ["Verknüpfung aufheben", "Délier", "Desvincular"],
		"Activated": ["Aktiviert", "Activé", "Activado"],
		"Not activated": ["Nicht aktiviert", "Non activé", "No activado"],
		"Regular copy": ["Regular Kopie", "Regular copie", "Regular copia"],
	},
};
