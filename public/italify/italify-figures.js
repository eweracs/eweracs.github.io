/* Italify docs – the handbook’s live figures and pictograms.

   A figure shows two panes: the glyph in the Italify Tagger, and what the
   filter makes of it. Its outlines are not drawn for the occasion – they
   are the filter’s own output, computed from tagged glyphs by
   Scripts/HandbookFigures and stored in figures/*.json. This script only
   blends between them and draws the tagger’s marks (same shapes, sizes and
   colours as on the Glyphs canvas).

   Below the panes sit the figure’s controls: a keycap that sets the tag,
   sliders for its amounts. A figure plays through them by itself while it
   is on screen, until the reader touches one or presses pause; with
   prefers-reduced-motion it doesn’t play at all.

   Markup (from main.js): <figure class="fig" data-figure="<id>"> with an
   empty .fig-panes and .fig-controls; <span data-icon="<name>"> for a
   pictogram. Boots on the `italify:rendered` event. */

(function () {
	"use strict";

	var BASE = document.currentScript.src.replace(/[^/]*$/, "") + "figures/";
	var reducedMotion = window.matchMedia &&
		window.matchMedia("(prefers-reduced-motion: reduce)").matches;

	/* ---- Text -----------------------------------------------------------
	   The words in the figures are written in English here and looked up in
	   italify-strings.js, where a handbook page is read in another language
	   (main.js). Translations are longer or shorter: what is drawn around a
	   text takes at least the size it has in English, and grows with
	   widthOf(). */

	var localized = window.italifyLocalized || function (text) { return text; };
	var ruler = document.createElement("canvas").getContext("2d");
	// Measuring needs the font. Without it, it is the fallback’s width, for
	// the fallback’s letters.
	var measurable = Promise.all(["400 13px Fizz", "600 13px Fizz"].map(function (font) { return document.fonts.load(font); })).catch(function () {});
	function widthOf(content, size, strong) {
		ruler.font = (strong ? "600 " : "400 ") + (size || 13) + "px Fizz, sans-serif";
		return ruler.measureText(localized(content)).width;
	}
	// The text in lines of at most this width.
	function wrapped(content, width, size, strong) {
		return localized(content).split(" ").reduce(function (lines, word) {
			var longer = lines.length ? lines[lines.length - 1] + " " + word : word;
			if (lines.length && widthOf(longer, size, strong) <= width) lines[lines.length - 1] = longer;
			else lines.push(word);
			return lines;
		}, []);
	}
	// The text, cut short where it is wider than that.
	function clipped(content, width, size, strong) {
		var whole = localized(content), length = whole.length;
		if (widthOf(whole, size, strong) <= width) return whole;
		while (length > 1 && widthOf(whole.slice(0, length).trim() + "…", size, strong) > width) length--;
		return whole.slice(0, length).trim() + "…";
	}

	/* ---- Pictograms ----------------------------------------------------
	   On a 48 × 48 field; the canvas buttons on 22 × 22, traced from the
	   tagger’s drawing code. Coloured by the .m-… classes in styles.css.
	   A third value moves the drawing to the left by as much, so that all
	   icons line up with the titles below them. */

	// A tagged stroke in miniature: what is copied, pasted, passed on.
	function slab(x, y, size, cls) {
		return '<path class="' + (cls || "m-blue-slab") + '" d="M' + [[-5.5, -6.5], [-0.5, -6.5], [5.5, 6.5], [0.5, 6.5]].map(function (p) {
			return n(x + p[0] * size) + " " + n(y + p[1] * size);
		}).join("L") + 'Z"/>';
	}
	// Italify’s “a”, from ItalifyInterface/ToolbarIconTemplate.pdf.
	function letter(x, y, size) {
		return '<path class="m-blue" transform="translate(' + x + " " + y + ") scale(" + size + ')" d="M7.04 11.74C7.64 11.74 7.96 11.4 8.14 10.58L8.28 9.98L7.54 9.98C6.83 9.98 6.44 10.21 6.3 10.71C6.15 11.27 6.49 11.74 7.04 11.74M3.94 15.79C1.52 15.79 0.23 14.11 0.84 11.74C1.5 9.14 3.99 7.88 10.33 7.01L8.62 8.61C9.27 5.98 5.46 5.98 3.1 7.06L4.15 2.86C5.57 2.17 7.3 1.8 8.96 1.8C12.75 1.8 15.93 3.56 14.74 8.3L14.24 10.27C14.01 11.13 14.51 11.32 15.11 11.24L14.14 15.13C13.72 15.42 12.75 15.79 11.48 15.79C9.36 15.79 8.09 14.95 7.93 13.63L7.75 13.63C6.96 14.92 5.36 15.79 3.94 15.79Z"/>';
	}
	function sparkle(x, y, size, cls) {
		return '<path class="' + cls + '" d="M' + [[0, -1], [0.14, -0.4, 0.4, -0.14, 1, 0], [0.4, 0.14, 0.14, 0.4, 0, 1], [-0.14, 0.4, -0.4, 0.14, -1, 0], [-0.4, -0.14, -0.14, -0.4, 0, -1]].map(function (c) {
			return c.map(function (v, i) { return n((i % 2 ? y : x) + v * size); }).join(" ");
		}).join("C") + 'Z"/>';
	}
	// One master’s work reaching three others, along lines of this class.
	function masters(line) {
		return '<path class="' + line + '" d="M19 24H33M19 20.5C27 18 24 9 33 7.5M19 27.5C27 30 24 39 33 40.5"/>' +
			box(2, 15.5, 17, 17, 4.5, "b-face p-line") + slab(10.5, 24, 0.75) + [7.5, 24, 40.5].map(function (y) { return box(33, y - 6.5, 13, 13, 4, "b-face p-line") + slab(39.5, y, 0.55); }).join("");
	}
	/* The icons share one look: rounded shapes in outline, a soft grey for
	   bodies and surfaces, grey bars for text, and one colour for what the
	   icon is about – that of the mark in the tagger, else blue. */
	var ICONS = {
		// Tags, on a piece of a glyph
		"fix-point": [48,
			'<path class="p-soft" d="M5 44V10Q5 5 10 5H40V9C25 9 16 16 16 29V44Z"/><path class="p-line" d="M16 44V29C16 16 25 9 40 9"/>' +
			box(9.5, 22.5, 13, 13, 3, "m-teal-line") + dot([16, 29], 2.4, "p-node"), 4],
		"curve-flow": [48,
			'<path class="p-soft" d="M4 9C18 9 27 14 32 24L22.5 29C19 22 13 19 4 19Z"/><path class="p-line" d="M4 9C18 9 27 14 32 24"/>' +
			'<path class="m-teal-dash" d="M32 24C35 29 37 34 37 40"/><path class="m-teal" d="M37 35.5l4.5 4.5-4.5 4.5-4.5-4.5z"/>' + dot([32, 24], 2.4, "p-node"), 3],
		"spine": [48,
			'<path class="p-soft" d="M5 5C5 24 34 16 34 37V43H44V37C44 11 15 21 15 5Z"/><path class="p-line" d="M15 5C15 21 44 11 44 37"/>' +
			'<path class="m-teal-line" d="M17 18.5L42 16"/>' + dot([17, 18.5], 3.4, "m-teal") + dot([42, 16], 3.4, "m-teal"), 4],
		"no-curve-correction": [48,
			'<path class="p-soft" d="M8 40C8 20 20 9 40 9V20C27 20 19 27 19 40Z"/>' +
			'<path class="m-yellow-glow" d="M8 40C8 20 20 9 40 9"/><path class="m-yellow-line" d="M8 40C8 20 20 9 40 9"/>' + dot([8, 40], 2.4, "p-node") + dot([40, 9], 2.4, "p-node"), 4.6],
		"inktrap": [48,
			'<path class="p-soft" d="M7 5H18V33H28C30 18 36 10 45 8V44H7Z"/><path class="p-line" d="M18 5V33M28 33C30 18 36 10 45 8"/>' +
			'<path class="m-purple-glow" d="M18 33H28"/><path class="m-purple-line" d="M18 33H28"/>' + dot([18, 33], 2.4, "p-node") + dot([28, 33], 2.4, "p-node"), 6],
		"terminal": [48,
			'<path class="p-soft" d="M5 8C24 8 40 16 42 34L26 37C24 28 16 24 5 24Z"/><path class="p-line" d="M5 8C24 8 40 16 42 34M5 24C16 24 24 28 26 37"/>' +
			'<path class="m-green-glow" d="M42 34L26 37"/><path class="m-green-line" d="M42 34L26 37"/>' + dot([42, 34], 2.4, "p-node") + dot([26, 37], 2.4, "p-node"), 4],
		"terminal-tagged": [48,
			'<path class="p-soft" d="M14 44V16L34 10V44Z"/><path class="p-line" d="M14 44V16M34 44V10"/>' +
			'<path class="m-green-glow" d="M14 16L34 10"/><path class="m-green-line" d="M14 16L34 10"/>' + dot([14, 16], 2.4, "p-node") + dot([34, 10], 2.4, "p-node"), 10.6],
		"terminal-off": [48,
			'<path class="p-line p-soft" d="M5 8C24 8 40 16 42 34L26 37C24 28 16 24 5 24"/>' + dot([42, 34], 2.4, "p-node") + dot([26, 37], 2.4, "p-node"), 4],
		"diagonal": [48,
			'<path class="m-blue-area" d="M5 8H19L39 40H25Z"/><path class="m-blue-line" d="M5 8L25 40M19 8L39 40"/><path class="m-blue-thin" d="M12 8L32 40"/>' +
			[[5, 8], [19, 8], [25, 40], [39, 40]].map(function (p) { return dot(p, 4.5, "m-green-halo") + dot(p, 1.8, "m-blue"); }).join("")],
		"anchored-edge": [48,
			'<path class="m-blue-area" d="M7 8H21L41 40H27Z"/><path class="m-blue-line" d="M21 8L41 40"/><path class="m-pink-glow" d="M7 8L27 40"/><path class="m-pink-line" d="M7 8L27 40"/>' +
			[[7, 8], [21, 8], [27, 40], [41, 40]].map(function (p) { return dot(p, 2.4, "p-node"); }).join(""), 3.6],
		"hinge-corners": [48,
			'<path class="m-blue-area" d="M5 38L30 10H43L18 38Z"/><path class="m-blue-line" d="M5 38L30 10M43 10L18 38"/><path class="m-pink-dash" d="M5 38L43 10"/>' +
			dot([5, 38], 4, "m-pink-ring") + dot([43, 10], 4, "m-pink-ring")],
		"extras": [48,
			'<path class="p-soft" d="M29 24H46V31H33.4Z"/><path class="m-blue-area" d="M5 8H19L39 40H25Z"/><path class="m-blue-line" d="M5 8L25 40M19 8L29 24M33.4 31L39 40"/><path class="p-line" d="M29 24H46M33.4 31H46"/>' +
			[[29, 24], [33.4, 31]].map(function (p) { return dot(p, 3.8, "m-blue-halo") + dot(p, 1.7, "m-blue"); }).join(""), 4],
		"anchor-link": [48,
			'<path class="p-soft" d="M4 40C5 26 13 19 24 19C35 19 43 26 44 40H33C32 33 29 29 24 29C19 29 16 33 15 40Z"/><path class="p-line" d="M4 40C5 26 13 19 24 19C35 19 43 26 44 40"/>' +
			'<path class="m-link-dash" d="M35 7L24 19"/>' + dot([24, 19], 5.5, "m-link-halo") + '<path class="m-anchor-linked" d="M35 2L40 7L35 12L30 7Z"/>' + dot([24, 19], 2.4, "p-node"), 3],

		// Drawing tips
		"path-extremes": [48,
			'<path class="p-soft" d="M6 41C6 20 19 8 42 8V19C26 19 17 27 17 41Z"/><path class="p-line" d="M6 41C6 20 19 8 42 8"/><path class="p-handle" d="M6 41V24M42 8H26"/>' +
			dot([6, 41], 2.4, "p-node") + dot([42, 8], 2.4, "p-node") + dot([6, 24], 2, "p-off") + dot([26, 8], 2, "p-off"), 2.6],
		"path-handles": [48,
			'<path class="p-soft" d="M4 40C12 22 28 13 44 13V24C31 24 21 30 16 40Z"/><path class="p-line" d="M4 40C12 22 28 13 44 13"/><path class="m-red-line" d="M4 40L18 7.5"/><path class="p-handle" d="M44 13H32"/>' +
			dot([4, 40], 2.4, "p-node") + dot([44, 13], 2.4, "p-node") + dot([18.5, 6], 2.4, "m-red") + dot([32, 13], 2, "p-off"), 0.6],
		"path-connected": [48,
			'<path class="p-soft" d="M8 4H20V14C24 7 30 4 37 4H46V15C43 13 40 12 36 12C26 12 20 18 20 28V44H8Z"/><path class="p-line" d="M8 4V44M20 44V28C20 18 26 12 36 12C40 12 43 13 46 15M20 4V14C24 7 30 4 37 4"/>' +
			dot([20, 28], 5.5, "m-green-halo") + dot([20, 28], 2.4, "p-node") + dot([20, 14], 2.4, "p-node"), 7],
		"path-inflection": [48,
			'<path class="p-line" d="M5 38.4C9 42.3 14.7 44.7 20.1 44.7C26.8 44.7 32 41.1 32 34.2C32 19.1 7.2 27.7 7.2 13.4C7.2 7.2 12.4 3.3 19 3.3C23.9 3.3 29.4 5.3 32.3 8.3"/>' + [[20.1, 44.7], [32, 34.2], [7.2, 13.4], [19, 3.3]].map(function (p) { return dot(p, 2.4, "p-node"); }).join("") +
			dot([19.6, 23.5], 6.7, "b-face") + '<path class="m-red-line" d="M17.4 21.3l4.4 4.4m0 -4.4l-4.4 4.4"/>', 4],

		// Getting started, and the parts of the plugin
		"installation": [48,
			// A corner piece of a puzzle; its hole is cut out of the “a”
			letter(11.42, 17.19, 1.4) + '<path class="b-face" d="M38 24.4C38 25.5 37.2 26.1 36.3 26.1C34.7 26.1 34.1 24.1 31.9 24.1C29.5 24.1 27.9 26.5 27.9 29.5C27.9 32.5 29.5 34.9 31.9 34.9C34.1 34.9 34.7 32.9 36.3 32.9C37.2 32.9 38 33.5 38 34.6Z"/>' +
			'<path class="p-line" d="M7 41.5V17.5Q7 14 10.5 14H17.4C18.5 14 19.1 13.2 19.1 12.3C19.1 10.7 17.1 10.1 17.1 7.9C17.1 5.5 19.5 3.9 22.5 3.9C25.5 3.9 27.9 5.5 27.9 7.9C27.9 10.1 25.9 10.7 25.9 12.3C25.9 13.2 26.5 14 27.6 14H34.5Q38 14 38 17.5V24.4' +
			'C38 25.5 37.2 26.1 36.3 26.1C34.7 26.1 34.1 24.1 31.9 24.1C29.5 24.1 27.9 26.5 27.9 29.5C27.9 32.5 29.5 34.9 31.9 34.9C34.1 34.9 34.7 32.9 36.3 32.9C37.2 32.9 38 33.5 38 34.6V41.5Q38 45 34.5 45H10.5Q7 45 7 41.5Z"/>', 6],
		"workflow": [48,
			'<path class="p-grey" d="M10 17V18.5M10 30V31.5"/>' + dot([10, 10.5], 5, "m-blue") + dot([10, 24], 5, "m-blue") + dot([10, 37.5], 4.5, "p-line") +
			'<path class="w-line-lit" d="M7.7 10.7L9.4 12.4L12.4 8.8M7.7 24.2L9.4 25.9L12.4 22.3"/>' + box(21, 8.5, 22, 4, 2, "w-bar") + box(21, 22, 17, 4, 2, "w-bar") + box(21, 35.5, 20, 4, 2, "w-bar"), 4],
		"filter": [48,
			// The dialog: the angle, the sliders, Cancel and Apply
			box(8, 3, 32, 42, 5, "b-face p-line") + box(13, 9, 11, 3, 1.5, "w-bar") + box(28.5, 8.5, 6.5, 4, 1.5, "w-bar") +
			[[19.5, 28], [28, 21]].map(function (row) {
				return '<path class="p-grey" d="M14 ' + row[0] + 'H34"/><path class="m-blue-line" d="M14 ' + row[0] + "H" + row[1] + '"/>' + dot([row[1], row[0]], 2.9, "b-face p-line");
			}).join("") + box(14.5, 35, 9, 5.5, 2, "w-bar") + box(26, 35, 9, 5.5, 2, "m-blue"), 7],
		"toolbar": [48,
			// The tool as it looks when selected
			'<path class="p-line" d="M2 7H46M2 41H46"/><path class="m-gone" d="M2 17.5V30L4.9 27.2L9.4 27Z"/>' + dot([42.5, 24], 3.6, "p-grey") + box(11.5, 11.5, 25, 25, 5, "w-bar") +
			letter(14, 13, 1.25), 1],
		"menu": [48,
			// Pulled down from the menu bar, with the pointer on an item that opens another
			box(2, 4, 44, 9, 3, "p-soft") + box(8, 4, 15, 9, 3, "w-bar") + box(8, 15, 32, 29, 5, "b-face p-line") + box(13.5, 20.5, 14, 3, 1.5, "w-bar") +
			box(11, 27, 26, 7, 2.5, "m-blue") + '<path class="w-line-lit" d="M14.5 30.5H23M31.5 28.7L33.3 30.5L31.5 32.3"/>' + box(13.5, 37, 10, 3, 1.5, "w-bar"), 1],
		"palette": [48,
			// The window with its sidebar, and the palette in it
			'<path class="p-soft" d="M27 7H39Q44 7 44 12V36Q44 41 39 41H27Z"/>' + box(4, 7, 40, 34, 5, "p-line") + '<path class="p-line" d="M27 7V41"/>' + dot([15.5, 24], 6.5, "p-grey") +
			box(30.5, 11.5, 10, 3, 1.5, "w-bar") + box(30, 18, 11, 12, 2.5, "m-blue") + '<path class="w-line-lit" d="M32.5 22H38.5M32.5 26H36.5"/>' + box(30.5, 33.5, 10, 3, 1.5, "w-bar"), 3],
		"groups": [48,
			// The diagonals of a font, among its round letters
			[[5, 5], [27, 27]].map(function (p) { return box(p[0], p[1], 16, 16, 4.5, "p-line") + slab(p[0] + 8, p[1] + 8, 0.72); }).join("") +
			[[27, 5], [5, 27]].map(function (p) { return box(p[0], p[1], 16, 16, 4.5, "p-soft") + dot([p[0] + 8, p[1] + 8], 4, "p-grey"); }).join(""), 4],
		"settings": [48,
			// Three options, the last one switched off
			[[10.5, 20, true], [24, 15, true], [37.5, 18, false]].map(function (row) {
				var y = row[0], on = row[2];
				return box(5, y - 2, row[1], 4, 2, "w-bar") + tag("rect", { x: 29, y: y - 4.5, width: 15, height: 9, rx: 4.5, "class": on ? "m-blue" : "w-bar", style: on ? "" : "fill-opacity: 0.4" }) + dot([on ? 39.5 : 33.5, y], 2.8, "b-face");
			}).join(""), 4],
		"licence": [48,
			// A licence key being entered; wider than the others, to be legible
			box(1, 13, 58, 22, 6, "p-line") + words([7.5, 28.3], "ITFY-", "w-strong", "start", 12.5) +
			[40, 44.3, 48.6, 52.9].map(function (x) { return dot([x, 24], 1.5, "m-blue"); }).join("")],
		"keyboard": [48,
			// The left end of a keyboard, its rows cut off on the right
			[[1, 7, 16], [19, 7, 10], [31, 7, 10], [1, 19, 19], [34, 19, 10], [1, 31, 25], [28, 31, 10]].map(function (key) { return box(key[0], key[1], key[2], 10, 2.5, "w-bar"); }).join("") +
			'<path class="w-bar" d="M47 7H45.5Q43 7 43 9.5V14.5Q43 17 45.5 17H47ZM47 31H42.5Q40 31 40 33.5V38.5Q40 41 42.5 41H47Z"/>' + box(22, 19, 10, 10, 2.5, "m-blue")],
		"changelog": [48,
			// A page with the versions on it, the latest one in blue
			'<path class="p-line" d="M12.5 4H35Q39.5 4 39.5 8.5V35.7L30.8 44H12.5Q8 44 8 39.5V8.5Q8 4 12.5 4ZM30.8 44V38.2Q30.8 35.7 33.3 35.7H39.5"/>' +
			'<path class="p-grey" d="M25.8 23.8a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0M14.4 26a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0M20.6 35.4a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0M25.8 24.3L19.4 25.5M18.3 28.1L21.7 33.3"/>' +
			'<path class="m-blue-line" style="stroke-linecap: butt" d="M30.5 12.6L28.9 20.7"/>' + dot([30.5, 12.6], 3.2, "m-blue"), 7],
		"forum": [48,
			'<path class="p-line" d="M31.2 38A17.5 17.5 0 1 1 38.9 29.9C38.2 33.8 38.9 37.3 41 40.5C37.3 40.9 34 40 31.2 38Z"/>' +
			[15.5, 23, 30.5].map(function (x) { return dot([x, 22.5], 2.3, "m-blue"); }).join(""), 4.5],
		"tips": [48,
			sparkle(18, 26, 13, "m-blue-area") + sparkle(18, 26, 13, "m-blue-line") + sparkle(34, 12.5, 5.5, "p-line") + sparkle(34.5, 36, 3.8, "p-line"), 4],

		// Copying, and other masters
		"copy-paste": [48,
			box(6, 6, 25, 25, 6, "p-line p-soft") + box(17, 17, 25, 25, 6, "b-face p-line") + slab(29.5, 29.5, 1), 5],
		"import": [48,
			// The box of one font on its way to another; the edges are drawn
			// from their middle, for the dashes to match at top and bottom
			box(1, 15, 18, 18, 4.5, "p-line") + slab(10, 24, 0.77, "p-grey-slab") + box(39, 15, 18, 18, 4.5, "p-line") + slab(48, 24, 0.77) +
			[[25.8, 0.5], [32.6, 0.8]].map(function (edge) {
				return '<path class="p-line" style="stroke-dasharray: 3 3.4; stroke-dashoffset: 1.5; stroke-opacity: ' + edge[1] + '" d="M' + edge[0] + " 24v-4.5q0 -4.5 -4.5 -4.5M" + edge[0] + ' 24v4.5q0 4.5 -4.5 4.5"/>';
			}).join("")],
		"copy-all": [48,
			box(4, 4, 28, 28, 6, "p-line p-soft") + box(13, 13, 31, 31, 6, "b-face p-line") + slab(23.5, 30.5, 1.05) + box(31.5, 19, 7, 7, 2, "m-teal-line") + '<path class="m-anchor-linked" d="M35 31.5L39 35.5L35 39.5L31 35.5Z"/>', 3],
		"cut": [48,
			['M42.3 8.6L20.6 30.3C19.3 31.6 18.3 33.2 18.5 35A7.1 7.1 0 1 1 12.3 28.9C14.3 29.1 16.1 28.7 17.2 27.6L18.7 25.8C19.6 24.8 19.6 23.2 18.7 22.2L32.2 8.6C34.7 6 39.3 5.7 42.3 8.6Z', 'M42.3 39.4L20.6 17.7C19.3 16.4 18.3 14.8 18.5 13A7.1 7.1 0 1 0 12.3 19.1C14.3 18.9 16.1 19.3 17.2 20.4L18.7 22.2C19.6 23.2 19.6 24.8 18.7 25.8L32.2 39.4C34.7 42 39.3 42.3 42.3 39.4Z'].map(function (half) {
				return '<path class="b-face" d="' + half + '"/><path class="p-line p-soft" d="' + half + '"/>';
			}).join("") + dot([11.5, 12.1], 2.7, "b-face p-line") + dot([11.5, 35.9], 2.7, "b-face p-line") + '<path class="m-blue-line" d="M3.6 24H7.1M10.7 24H14.3M32.3 24H35.9M39.4 24H42.9"/>', 2],
		"paste": [48,
			box(8, 8, 32, 36, 6, "p-line") + box(16.5, 4, 15, 8.5, 3.5, "b-face") + box(16.5, 4, 15, 8.5, 3.5, "p-line p-soft") + slab(24, 28, 1.15), 7],
		"clear": [48,
			// What the tagger leaves on a glyph – a diagonal, a Fix Point, an
			// anchor link, a terminal – and an X in front of it
			slab(12, 12.5, 1.2) + box(27.5, 6.5, 13, 13, 3.2, "m-teal-line") + '<path class="m-anchor-linked" d="M12.5 28L20 35.5L12.5 43L5 35.5Z"/><path class="m-green-glow" d="M29 37.9L41 33.1"/><path class="m-green-line" d="M29 37.9L41 33.1"/>' +
			'<path class="p-knockout" style="stroke-width: 7; stroke-linecap: round" d="M15.5 15.5L32.5 32.5M32.5 15.5L15.5 32.5"/><path class="m-red-line" style="stroke-width: 2.8" d="M15.5 15.5L32.5 32.5M32.5 15.5L15.5 32.5"/>', 4],
		"propagate": [48, masters("m-link-line"), 1],
		"link-masters": [48, masters("m-link-dash"), 1],
		"generate-from": [48,
			// The n of the figures, and what the filter makes of it at 12° and
			// 70 % curve correction (docs/figures/nova.json), in font units, the
			// corners rounded. The band’s lines are clipped to lie inside it.
			'<g transform="translate(-1.1 37.2) scale(0.052)"><clipPath id="generate-from-band"><path d="M450 0V-327C450 -430 396 -490 308 -497H766L660 0Z"/></clipPath>' +
			'<g clip-path="url(#generate-from-band)"><path class="m-blue-area" d="M300 -500H780V0H300Z"/><path class="m-blue-line" style="stroke-width: 4" d="M300 -497H780M440 0H670"/></g>' +
			'<path class="p-solid" d="M160 -14L160 -290C160 -377 210 -431 280 -431C338 -431 370 -396 370 -323L370 -14Q370 0 384 0L456 0Q470 0 470 -14L470 -327C470 -440 408 -506 308 -506C238 -506 189 -474 160 -417L160 -483Q160 -497 146 -497L74 -497Q60 -497 60 -483L60 -14Q60 0 74 0L146 0Q160 0 160 -14Z"/>' +
			'<path class="m-blue" transform="translate(640 0)" d="M109.9 -13.7L173 -311C189 -385 242 -431 306 -431C372 -431 400 -391 382 -307L319.9 -13.7Q317 0 331 0L403 0Q417 0 419.9 -13.7L481 -301C509 -430 454 -506 339 -506C281 -506 234 -480 200 -435L210.1 -483.3Q213 -497 199 -497L127 -497Q113 -497 110.1 -483.3L9.9 -13.7Q7 0 21 0L93 0Q107 0 109.9 -13.7Z"/></g>', 1.6],

		// Buttons on the canvas, as in the plugin
		"button-flip": [22,
			'<path class="m-amber-line" d="M3 11H19M7 7L3 11L7 15M15 7L19 11L15 15"/>'],
		"button-direction": [22,
			'<path class="m-link-line" d="M3 11H19M7 7L3 11L7 15M15 7L19 11L15 15"/>'],
		"button-settings": [22,
			'<circle class="b-face m-green-ink" cx="11" cy="11" r="9.5"/>' +
			'<path class="m-green-ink" d="M8.3 6V16M13.7 6V16"/>' +
			'<circle class="b-face m-green-ink" cx="8.3" cy="9.5" r="1.8"/><circle class="b-face m-green-ink" cx="13.7" cy="13" r="1.8"/>'],
		"button-settings-own": [22,
			'<circle class="m-green-lit" cx="11" cy="11" r="9.5"/>' +
			'<path class="b-ink" d="M8.3 6V16M13.7 6V16"/>' +
			'<circle class="m-green-lit b-ink" cx="8.3" cy="9.5" r="1.8"/><circle class="m-green-lit b-ink" cx="13.7" cy="13" r="1.8"/>'],
		"button-curve-flow": [22,
			'<circle class="b-face m-teal-ink" cx="11" cy="11" r="9.5"/>' +
			'<path class="m-teal-ink" d="M6.6 16.6C6.6 11.93 8.84 7.54 12.62 4.79"/>' +
			'<path class="m-teal-ink" stroke-linecap="butt" stroke-dasharray="2.244 1.346" d="M10 16.6C10 13.29 12.69 10.6 16 10.6"/>'],
	};

	function icon(name) {
		var def = ICONS[name];
		if (!def) { console.warn("italify-figures: no icon " + name); return ""; }
		return '<svg class="icon" viewBox="' + (def[2] || 0) + " 0 " + def[0] + " " + def[0] + '" aria-hidden="true">' + def[1] + "</svg>";
	}

	/* ---- Outlines ------------------------------------------------------
	   `commands` is one string for all of a glyph’s paths (M L C Z), the
	   coordinates a flat array beside it. Quadratic paths have Q, an
	   off-curve point and a node, and O, an off-curve point followed by
	   another one: the node halfway between the two is implied, so it is
	   neither stored nor shown. */

	function n(v) { return Math.round(v * 100) / 100; }

	function pathData(commands, c) {
		var d = "", k = 0;
		for (var i = 0; i < commands.length; i++) {
			var count = { M: 2, L: 2, C: 6, O: 2, Q: 4, Z: 0 }[commands[i]], implied = commands[i] === "O";
			d += implied ? "Q" : commands[i];
			for (var j = 0; j < count; j++) d += (j ? " " : "") + n(c[k++]);
			if (implied) d += " " + n((c[k - 2] + c[k]) / 2) + " " + n((c[k - 1] + c[k + 1]) / 2);
		}
		return d;
	}

	// The glyph’s points: on-curve nodes in path order (as the exporter
	// numbers them), off-curve points, and the handles as lines – from a node
	// to its off-curve point; on quadratic paths from point to point.
	function points(commands, c) {
		var on = [], off = [], handles = [], k = 0, cur, start;
		function arrive(end) {
			if (end[0] !== start[0] || end[1] !== start[1]) on.push(end);
			cur = end;
		}
		for (var i = 0; i < commands.length; i++) {
			var type = commands[i];
			if (type === "M" || type === "L") {
				cur = [c[k], c[k + 1]];
				on.push(cur);
				if (type === "M") start = cur;
				k += 2;
			} else if (type === "C") {
				var end = [c[k + 4], c[k + 5]], out = [c[k], c[k + 1]], into = [c[k + 2], c[k + 3]];
				off.push(out, into);
				handles.push([cur, out], [end, into]);
				arrive(end);
				k += 6;
			} else if (type === "O" || type === "Q") {
				var point = [c[k], c[k + 1]];
				off.push(point);
				handles.push([cur, point]);
				cur = point;
				k += 2;
				if (type === "O") continue;
				handles.push([point, [c[k], c[k + 1]]]);
				arrive([c[k], c[k + 1]]);
				k += 2;
			}
		}
		return { on: on, off: off, handles: handles };
	}

	function mix(a, b, t) {
		if (typeof a === "number") return a + (b - a) * t;
		return a.map(function (v, i) { return mix(v, b[i], t); });
	}

	// The value at position `x` of a row of frames, blended between the two
	// it falls between.
	function at(frames, x) {
		var i = Math.max(0, Math.min(frames.length - 2, Math.floor(x)));
		return mix(frames[i], frames[i + 1], x - i);
	}

	// The same for rows of objects: every key blended.
	function atKeys(frames, x) {
		var i = Math.max(0, Math.min(frames.length - 2, Math.floor(x)));
		var out = {};
		Object.keys(frames[i]).forEach(function (key) {
			out[key] = mix(frames[i][key], frames[i + 1][key], x - i);
		});
		return out;
	}

	/* ---- Drawing -------------------------------------------------------
	   Everything is in font units, y down. `px` is one screen pixel in
	   them, so marks keep their size whatever the pane’s – as on the
	   canvas. */

	function tag(name, attrs) {
		var out = "<" + name;
		Object.keys(attrs).forEach(function (key) {
			var v = attrs[key];
			out += " " + key + '="' + (typeof v === "number" ? n(v) : v) + '"';
		});
		return out + "/>";
	}
	function line(a, b, cls) {
		return tag("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], "class": cls });
	}
	function dot(p, r, cls) { return tag("circle", { cx: p[0], cy: p[1], r: r, "class": cls }); }
	function diamond(p, r, cls) {
		return tag("path", { d: "M" + n(p[0]) + " " + n(p[1] - r) + "l" + n(r) + " " + n(r) + "l" + n(-r) + " " + n(r) + "l" + n(-r) + " " + n(-r) + "z", "class": cls });
	}
	function cubic(c) { return "M" + c.slice(0, 2).map(n).join(" ") + "C" + c.slice(2).map(n).join(" "); }
	function text(p, content, px, cls, anchor) {
		return '<text x="' + n(p[0]) + '" y="' + n(p[1]) + '" font-size="' + n(12 * px) + '" text-anchor="' + (anchor || "start") + '" class="' + (cls || "") + '">' + content + "</text>";
	}
	// A numbered callout, for the list in the text.
	function callout(p, number, px) {
		return dot(p, 9 * px, "f-callout") +
			'<text x="' + n(p[0]) + '" y="' + n(p[1] + 4.2 * px) + '" font-size="' + n(12 * px) + '" text-anchor="middle" class="f-callout-text">' + number + "</text>";
	}
	function band(a, b, colour) { return line(a, b, "m-" + colour + "-glow") + line(a, b, "m-" + colour + "-line"); }

	// The upright as the tagger shows it: outline, nodes, handles – the
	// latter two from other coordinates, if there are any.
	function canvas(data, px, coords) {
		var p = points(data.commands, coords || data.upright);
		return tag("path", { d: pathData(data.commands, data.upright), "class": "f-canvas" }) +
			p.handles.map(function (h) { return line(h[0], h[1], "f-handle"); }).join("") +
			p.off.map(function (q) { return dot(q, 2 * px, "f-offcurve"); }).join("") +
			p.on.map(function (q) { return dot(q, 2.6 * px, "f-node"); }).join("");
	}

	// The filter’s output, with a dashed one to compare it with – under the
	// outline, so that only the difference shows.
	function result(data, coords, compare) {
		var d = pathData(data.commands, coords);
		return tag("path", { d: d, "class": "f-result-fill" }) +
			tag("path", { d: pathData(data.commands, compare), "class": "f-compare" }) +
			tag("path", { d: d, "class": "f-result" });
	}

	/* ---- The figures ---------------------------------------------------
	   data      figures/<data>.json; a list of them comes as a list
	   labels    the two panes’ titles, where they aren’t the usual ones
	   panes     instead of the two: { kind, label }, `kind` being the
	             function that draws it
	   controls  what the reader can set; `at` is where it starts, `corner`
	             puts it into the pane. A list, or a function that makes it
	             from the data
	   tour      the settings the figure plays through, in turn
	   views     what each pane shows: centre x, centre y, width – and a
	             height, where all of it has to fit. Also a list or a function
	   still     where a gesture stands without motion
	   slim      the view on a phone, where the drawing is laid out anew: it
	             gets a fourth argument then
	   canvas / result   the drawing, from the settings and `px` */

	function percent(v) { return Math.round(v) + " %"; }

	var FIGURES = {
		"fix-point": {
			data: "fixPoint",
			controls: [{ id: "amount", key: "F", label: "Fix Point", min: 0, max: 100, step: 1, at: 100, format: percent }],
			tour: [{ amount: 0 }, { amount: 100 }],
			views: [[265, -335, 460], [288, -335, 460]],
			canvas: function (data, s, px) {
				var on = points(data.commands, data.upright).on;
				if (s.amount < 0.5) return canvas(data, px);
				return canvas(data, px) + data.knobs.map(function (knob) {
					var node = on[knob.node];
					function track(along) { return [0, 1].map(function (i) { return node[i] + (knob.side[i] * 16 + knob.along[i] * along) * px; }); }
					return tag("rect", { x: node[0] - 9 * px, y: node[1] - 9 * px, width: 18 * px, height: 18 * px, "class": "m-teal-line" }) +
						line(track(16), track(76), "m-teal-dash") + dot(track(16 + 60 * s.amount / 100), 5 * px, "m-teal f-rim");
				}).join("");
			},
			result: function (data, s, px) {
				var coords = at(data.italics, s.amount / 10);
				var on = points(data.commands, coords).on, free = points(data.commands, data.italics[0]).on;
				return result(data, coords, data.italics[0]) + data.knobs.map(function (knob) {
					return dot(free[knob.node], 3 * px, "f-compare-node") + dot(on[knob.node], 4 * px, "m-teal f-rim");
				}).join("");
			},
		},

		"curve-flow": {
			data: "curveFlow",
			controls: [{ id: "offset", label: "Curve Flow", min: -4, max: 24, step: 1, at: 0, format: function (v) { v = Math.round(v); return (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v) + "°"; } }],
			tour: [{ offset: 16 }, { offset: -4 }, { offset: 0 }],
			views: [[265, -335, 460], [288, -335, 460]],
			canvas: function (data, s, px) {
				var step = this.step(data, s.offset);
				var corner = points(data.commands, data.upright).on[data.tagged[0]];
				var length = Math.hypot(step.tangent[0], step.tangent[1]);
				var handle = [corner[0] + step.tangent[0] / length * 50 * px, corner[1] + step.tangent[1] / length * 50 * px];
				var e = step.extreme;
				return canvas(data, px) +
					line([e[0], step.centre[1]], [e[0], e[1] + 20 * px], "m-teal-thin") +
					tag("path", { d: cubic(step.assumed), "class": "m-teal-dash" }) +
					line(corner, handle, "m-teal-thin") +
					diamond(e, 7 * px, "m-teal f-rim") + dot(handle, 6 * px, "m-teal f-rim");
			},
			result: function (data, s, px) {
				var coords = this.step(data, s.offset).italic;
				var plain = this.step(data, 0).italic;
				var i = data.tagged[0];
				return result(data, coords, plain) +
					dot(points(data.commands, plain).on[i], 3 * px, "f-compare-node") +
					dot(points(data.commands, coords).on[i], 4 * px, "m-teal f-rim");
			},
			step: function (data, offset) {
				return atKeys(data.steps, (offset - data.steps[0].offset) / (data.steps[1].offset - data.steps[0].offset));
			},
		},

		// Both sides are selected, so that one line turns the two of them.
		"spine": {
			data: "spine",
			controls: [{ id: "amount", label: "Spine", min: -100, max: 200, step: 1, at: 100, format: function (v) { return (v < -0.5 ? "−" : "") + percent(Math.abs(v)); } }],
			tour: [{ amount: 0 }, { amount: 200 }, { amount: 100 }],
			views: [[242, -248, 650], [262, -248, 650]],
			canvas: function (data, s, px) { return canvas(data, px) + this.lines(data, s.amount, px); },
			result: function (data, s) {
				return result(data, this.step(data, s.amount).italic, this.step(data, 100).italic);
			},
			// The tagger’s control on either side: the line with its two grips,
			// and once it is turned, the drawn tangent and the spine it gives.
			lines: function (data, amount, px, arm) {
				var step = this.step(data, amount), drawn = this.step(data, 100), self = this;
				return data.spines.map(function (spine, i) {
					var ends = self.ends(spine, step.lines[i], (arm || 50) * px), rest = self.ends(spine, drawn.lines[i], (arm || 50) * px);
					return (Math.abs(amount - 100) < 0.5 ? "" : line(rest[0], rest[1], "m-teal-dash") + tag("path", { d: cubic(step.assumed[i]), "class": "m-teal-dash" })) +
						line(ends[0], ends[1], "m-teal-thin") + ends.map(function (end) { return dot(end, 6 * px, "m-teal f-rim"); }).join("");
				}).join("");
			},
			ends: function (spine, direction, arm) {
				var length = Math.hypot(direction[0], direction[1]);
				return [-1, 1].map(function (side) { return [0, 1].map(function (i) { return spine.centre[i] + side * arm * direction[i] / length; }); });
			},
			step: function (data, amount) {
				var x = (amount - data.steps[0].amount) / (data.steps[1].amount - data.steps[0].amount);
				function row(key) { return data.spines.map(function (spine, i) { return at(data.steps.map(function (step) { return step[key][i]; }), x); }); }
				return { lines: row("lines"), assumed: row("assumed"), italic: at(data.steps.map(function (step) { return step.italic; }), x) };
			},
		},

		"no-curve-correction": {
			data: "noCurveCorrection",
			controls: [{ id: "on", key: "N", label: "No Curve Correction", at: 1 }],
			tour: [{ on: 0 }, { on: 1 }],
			views: [[385, -110, 330], [335, -110, 330]],
			canvas: function (data, s, px) {
				return canvas(data, px) + (s.on > 0.5 ? this.segment(data, data.upright) : "");
			},
			result: function (data, s) {
				return result(data, at(data.italics, s.on), data.italics[0]) + (s.on > 0.5 ? this.segment(data, at(data.italics, s.on)) : "");
			},
			// The tagged segments: curves with the tag on both ends.
			segment: function (data, coords) {
				return curves(data.commands, coords).filter(function (c) {
					return data.tagged.indexOf(c.from) >= 0 && data.tagged.indexOf(c.to) >= 0;
				}).map(function (c) {
					var d = cubic(c.points);
					return tag("path", { d: d, "class": "m-yellow-glow" }) + tag("path", { d: d, "class": "m-yellow-line" });
				}).join("");
			},
		},

		"inktrap": {
			data: "inktrap",
			controls: [{ id: "on", key: "I", label: "Inktrap", at: 1 }],
			tour: [{ on: 0 }, { on: 1 }],
			views: [[225, -375, 360], [245, -375, 360]],
			canvas: function (data, s, px) {
				var on = points(data.commands, data.upright).on;
				var a = on[data.tagged[0]], b = on[data.tagged[1]];
				return canvas(data, px) + (s.on > 0.5 ? band(a, b, "purple") : "") + this.length(a, b, px);
			},
			result: function (data, s, px) {
				var coords = at(data.italics, s.on);
				var on = points(data.commands, coords).on;
				var a = on[data.tagged[0]], b = on[data.tagged[1]];
				return result(data, coords, data.italics[0]) + (s.on > 0.5 ? band(a, b, "purple") : "") + this.length(a, b, px);
			},
			// The segment’s length, beside it in the stem.
			length: function (a, b, px) {
				return text([Math.min(a[0], b[0]) - 12 * px, a[1] + 5 * px], Math.round(Math.hypot(b[0] - a[0], b[1] - a[1])), 1.25 * px, "f-label", "end");
			},
		},

		"terminal-settings": {
			data: "terminal",
			controls: [
				{ id: "angle", label: "Angle", min: 0, max: 100, step: 1, at: 0, format: percent },
				{ id: "position", label: "Position", min: 0, max: 100, step: 1, at: 100, format: percent },
			],
			tour: [{ angle: 100 }, { angle: 0 }, { position: 0 }, { position: 100 }],
			views: [[285, -250, 640], [295, -250, 640]],
			canvas: function (data, s, px) {
				var on = points(data.commands, data.upright).on;
				var name = s.angle > 0.5 || s.position < 99.5 ? "button-settings-own" : "button-settings";
				return canvas(data, px) + this.terminals(on, data.cuts) + data.cuts.map(function (cut) {
					return button(name, [on[cut[1]], on[cut[0]]], 20 * px, px);
				}).join("");
			},
			result: function (data, s) {
				var coords = at(data.italics.map(function (row) { return at(row, s.position / 25); }), s.angle / 25);
				return result(data, coords, data.italics[0][4]) + this.terminals(points(data.commands, coords).on, data.cuts);
			},
			terminals: function (on, cuts) {
				return cuts.map(function (cut) { return band(on[cut[0]], on[cut[1]], "green"); }).join("");
			},
		},

		"terminal-curve-flow": {
			data: "terminalCurveFlow",
			// As far as this terminal’s lines reach.
			controls: function (data) {
				function side(id, label, shares) {
					return { id: id, label: label, min: Math.round(shares[0] * 100), max: Math.round(shares[shares.length - 1] * 100), step: 1, at: 0,
						format: function (v) { return Math.abs(v) < 0.5 ? "Auto" : (v > 0 ? "+" : "−") + percent(Math.abs(v)); } };
				}
				return [side("outer", "Outer line", data.outerShares), side("inner", "Inner line", data.innerShares)];
			},
			tour: [{ outer: 30 }, { outer: 0 }, { outer: 10, inner: -10 }, { outer: 0, inner: 0 }],
			views: [[400, -316, 450], [415, -316, 450]],
			canvas: function (data, s, px) {
				var step = this.step(data, s);
				var on = points(data.commands, data.upright).on, cut = data.cuts[0];
				var y = Math.max(step.outerExtreme[1], step.innerExtreme[1]) + 30 * px;
				var half = 4.5 * px, middle = (step.innerLine + step.outerLine) / 2;
				var auto = Math.abs(s.outer) < 0.5 && Math.abs(s.inner) < 0.5;
				function side(extreme, x, moved) {
					return line([x, extreme[1] - 14 * px], [x, y + 5 * px], "m-teal-line") +
						diamond([x, extreme[1]], 6 * px, moved ? "m-teal-open" : "m-teal f-rim");
				}
				return canvas(data, px) + band(on[cut[0]], on[cut[1]], "green") +
					tag("path", { d: cubic(step.outerAssumed), "class": "m-teal-dash" }) +
					tag("path", { d: cubic(step.innerAssumed), "class": "m-teal-dash" }) +
					tag("rect", { x: step.innerLine, y: y - half, width: step.outerLine - step.innerLine, height: 2 * half, "class": "m-teal-area" }) +
					tag("rect", { x: step.middle - step.thickness / 2, y: y - half, width: step.thickness, height: 2 * half, "class": "m-teal-dash" }) +
					diamond([middle, y], 3.5 * px, "m-teal") +
					side(step.outerExtreme, step.outerLine, Math.abs(s.outer) >= 0.5) +
					side(step.innerExtreme, step.innerLine, Math.abs(s.inner) >= 0.5) +
					tag("rect", { x: step.middle - 17 * px, y: y - 24 * px, width: 34 * px, height: 15 * px, rx: 7.5 * px, "class": auto ? "m-teal-lit" : "m-teal-open" }) +
					'<text x="' + n(step.middle) + '" y="' + n(y - 13 * px) + '" font-size="' + n(10 * px) + '" text-anchor="middle" class="' + (auto ? "f-lit-text" : "f-teal-text") + '">Auto</text>' +
					text([middle, y + 20 * px], percent((step.outerLine - step.innerLine) / step.thickness * 100), px, "f-teal-text", "middle") +
					callout([step.outerLine + 22 * px, step.outerExtreme[1]], 1, px) +
					callout([step.outerLine + 22 * px, y], 2, px) +
					callout([step.innerLine - 20 * px, y - 16 * px], 3, px);
			},
			result: function (data, s) {
				var coords = this.step(data, s).italic;
				var on = points(data.commands, coords).on, cut = data.cuts[0];
				return result(data, coords, this.step(data, { outer: 0, inner: 0 }).italic) + band(on[cut[0]], on[cut[1]], "green");
			},
			step: function (data, s) {
				// Where a share lies in the list of those worked out.
				function place(shares, share) {
					var i = shares.length - 1;
					while (i > 0 && shares[i - 1] >= share) i--;
					return i === 0 ? 0 : i - 1 + (share - shares[i - 1]) / (shares[i] - shares[i - 1]);
				}
				var outer = place(data.outerShares, s.outer / 100), inner = place(data.innerShares, s.inner / 100);
				return atKeys(data.steps.map(function (row) { return atKeys(row, outer); }), inner);
			},
		},
	};

	/* ---- Diagonals -----------------------------------------------------
	   A diagonal comes from the exporter as node numbers: `side` and
	   `other` are its long sides, both from the top down. */

	// The curves of the outline: the numbers of their ends, and the points.
	function curves(commands, coords) {
		var out = [], node = -1, first = 0, k = 0;
		for (var i = 0; i < commands.length; i++) {
			var type = commands[i], closes = commands[i + 1] === "Z";
			if (type === "M") { first = ++node; k += 2; }
			else if (type === "L") { node++; k += 2; }
			else if (type === "C") {
				out.push({ from: node, to: closes ? first : node + 1, points: coords.slice(k - 2, k + 6) });
				if (!closes) node++;
				k += 6;
			}
		}
		return out;
	}
	// The straight segments of the outline, as pairs of node numbers.
	function straights(commands) {
		var out = [], index = -1, first = 0;
		for (var i = 0; i < commands.length; i++) {
			var type = commands[i], closes = commands[i + 1] === "Z";
			if (type === "M") first = ++index;
			else if (type === "L") { out.push([index, index + 1]); index++; }
			else if (type === "C" && !closes) index++;
			else if (type === "Z" && commands[i - 1] === "L") out.push([index, first]);
		}
		return out;
	}
	function samePair(a, b) { return !!b && ((a[0] === b[0] && a[1] === b[1]) || (a[0] === b[1] && a[1] === b[0])); }
	function xAt(a, b, y) { return a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); }

	// How thick the stroke is, measured square to it.
	function thickness(on, d) {
		var a = on[d.side[0]], b = on[d.side[1]], length = Math.hypot(b[0] - a[0], b[1] - a[1]);
		return d.other.reduce(function (sum, i) {
			return sum + Math.abs((b[0] - a[0]) * (on[i][1] - a[1]) - (b[1] - a[1]) * (on[i][0] - a[0])) / length;
		}, 0) / 2;
	}
	function middle(on, d) {
		var ends = d.side.concat(d.other).map(function (i) { return on[i]; });
		return [0, 1].map(function (axis) { return ends.reduce(function (sum, p) { return sum + p[axis]; }, 0) / 4; });
	}
	// A measurement on a small plate, `width` pixels wide.
	// The thickness halfway along the stroke, with the line it is measured
	// on: square to the axis, from one side to the other.
	function gauge(on, d, px) {
		var y = middle(on, d)[1], sides = [d.side, d.other].map(function (pair) {
			var a = on[pair[0]], b = on[pair[1]];
			return { x: xAt(a, b, y), lean: (b[0] - a[0]) / (b[1] - a[1]) };
		});
		var x = (sides[0].x + sides[1].x) / 2, lean = (sides[0].lean + sides[1].lean) / 2;
		var ends = sides.map(function (side) {
			var along = (side.x - x) / (1 + side.lean * lean);
			return [x + along, y - lean * along];
		});
		return line(ends[0], ends[1], "f-measure") + measure(mix(ends[0], ends[1], 0.5), Math.hypot(ends[1][0] - ends[0][0], ends[1][1] - ends[0][1]), px);
	}
	function measure(p, value, px, width) {
		var w = width || (Math.round(value) > 99 ? 36 : 29);
		return tag("rect", { x: p[0] - w / 2 * px, y: p[1] - 11 * px, width: w * px, height: 22 * px, rx: 5 * px, "class": "f-plate" }) +
			text([p[0], p[1] + 5 * px], Math.round(value), 1.2 * px, "f-label", "middle");
	}

	// A diagonal as the tagger draws it. `o` leaves out what the figure
	// switches off: { selected, anchored, hinge, extras, flipped } – `edge` is
	// one that has been clicked, and gets thicker.
	function diagonal(data, on, d, o, px) {
		var side = d.side, other = d.other;
		if (o.flipped) { side = [d.other[0], d.side[0]]; other = [d.other[1], d.side[1]]; }
		var corners = d.side.concat(d.other), extras = o.extras === false ? [] : d.extras;
		var members = corners.concat(extras), blue = o.selected ? "amber" : "blue";
		var top = Math.min.apply(null, corners.map(function (i) { return on[i][1]; }));
		var bottom = Math.max.apply(null, corners.map(function (i) { return on[i][1]; }));
		function across(pair) { return pair.map(function (i) { return on[i]; }); }
		var a = across(side), b = across(other), frame;
		if (o.flipped) frame = [a[0], a[1], b[1], b[0]];
		else frame = [[xAt(a[0], a[1], top), top], [xAt(a[0], a[1], bottom), bottom], [xAt(b[0], b[1], bottom), bottom], [xAt(b[0], b[1], top), top]];
		var axis = [mix(frame[0], frame[3], 0.5), mix(frame[1], frame[2], 0.5)];
		var out = tag("path", { d: "M" + frame.map(function (p) { return p.map(n).join(" "); }).join("L") + "Z", "class": "m-" + blue + "-area" });
		out += line(axis[0], axis[1], "m-" + blue + "-thin");
		straights(data.commands).forEach(function (pair) {
			if (members.indexOf(pair[0]) < 0 || members.indexOf(pair[1]) < 0) return;
			if (o.anchored !== false && samePair(pair, d.anchored)) return;
			out += band(on[pair[0]], on[pair[1]], samePair(pair, o.edge) ? "blue-lit" : blue);
		});
		if (o.anchored !== false && d.anchored) out += band(on[d.anchored[0]], on[d.anchored[1]], "pink");
		corners.forEach(function (i) { out += dot(on[i], 9 * px, o.selected ? "m-amber-halo" : "m-green-halo"); });
		extras.forEach(function (i) { out += dot(on[i], 5.5 * px, "m-" + blue + "-halo"); });
		members.forEach(function (i) { out += dot(on[i], 3 * px, "m-blue"); });
		if (o.hinge !== false && d.hinge) out += hinge(on, d, px);
		return out;
	}
	function hinge(on, d, px) {
		var a = on[d.hinge[0]], b = on[d.hinge[1]];
		return line(a, b, "m-pink-dash") + dot(a, 7 * px, "m-pink-ring") + dot(b, 7 * px, "m-pink-ring") + dot(a, 2.5 * px, "m-pink") + dot(b, 2.5 * px, "m-pink");
	}
	// The tagger’s flip button: a double arrow across the axis.
	function flipArrow(on, d, flipped, px) {
		var c = middle(on, d), a = mix(on[d.side[0]], on[d.other[0]], 0.5), b = mix(on[d.side[1]], on[d.other[1]], 0.5);
		if (flipped) { a = mix(on[d.side[0]], on[d.side[1]], 0.5); b = mix(on[d.other[0]], on[d.other[1]], 0.5); }
		var dx = b[0] - a[0], dy = b[1] - a[1], length = Math.hypot(dx, dy);
		return doubleArrow(c, [-dy / length, dx / length], 15, "m-amber-line", px);
	}
	function doubleArrow(c, u, arm, cls, px) {
		function at(along, across) { return n(c[0] + (u[0] * along - u[1] * across) * px) + " " + n(c[1] + (u[1] * along + u[0] * across) * px); }
		var h = arm * 0.38, i = arm - h;
		return tag("path", { d: "M" + at(-arm, 0) + "L" + at(arm, 0) + "M" + at(i, h) + "L" + at(arm, 0) + "L" + at(i, -h) + "M" + at(-i, h) + "L" + at(-arm, 0) + "L" + at(-i, -h), "class": cls });
	}

	// A tagged diagonal glyph: marks on the left, thicknesses on both sides.
	function diagonalFigure(name, key, label, views, options, extra) {
		return Object.assign({
			data: name,
			controls: [{ id: "on", key: key, label: label, at: 1 }],
			tour: [{ on: 0 }, { on: 1 }],
			views: views,
			canvas: function (data, s, px) {
				var on = points(data.commands, data.upright).on, lit = s.on > 0.5;
				return canvas(data, px) + data.diagonals.map(function (d) { return diagonal(data, on, d, options(lit), px); }).join("") +
					(this.weigh ? data.diagonals.map(function (d) { return gauge(on, d, px); }).join("") : "");
			},
			frames: function (data) { return data.italics; },
			result: function (data, s, px) {
				var frames = this.frames(data), coords = at(frames, s.on), on = points(data.commands, coords).on;
				return result(data, coords, frames[0]) +
					(this.weigh ? data.diagonals.map(function (d) { return gauge(on, d, px); }).join("") : "") +
					(s.on > 0.5 && this.marks ? this.marks(data, on, px) : "");
			},
		}, extra);
	}

	/* ---- Gestures ------------------------------------------------------
	   Small one-pane figures that show a hand at work. `t` runs through
	   the whole numbers, one per stop of the tour. */

	function pointer(p, px, down) {
		return '<g transform="translate(' + n(p[0]) + " " + n(p[1]) + ") scale(" + n(px * 1000) / 1000 + ')">' +
			(down ? '<circle class="f-press" r="13"/>' : "") +
			'<path class="f-pointer" d="M0 0V17.5L4.2 13.6L7 20L10 18.7L7.2 12.4H13Z"/></g>';
	}
	function part(t, from) { return Math.max(0, Math.min(1, t - from)); }
	function gesture(def) {
		return Object.assign({
			gesture: true,
			controls: [{ id: "t", at: 0, hidden: true }],
			tour: [{ t: 0 }, { t: 1 }, { t: 2 }, { t: 3 }],
			hold: [500, 250, 250, 1700],
			panes: [{ kind: "canvas" }],
		}, def);
	}
	function red(points, px) {
		return tag("path", { d: "M" + points.map(function (p) { return p.map(n).join(" "); }).join("L") + "Z", "class": "m-red-area" }) +
			points.map(function (p) { return dot(p, 9 * px, "m-red-halo") + dot(p, 3 * px, "m-red"); }).join("");
	}
	// The wordmark, as in images/italify.svg: 4 to 2685 wide, −249 to 654 high.
	var LOGO = "M2269 654C2218 654 2181 644 2149 624L2149 459C2170 464 2191 467 2212 467C2251 467 2291 456 2331 424L2272 556L2085 0L2315 0L2383 292L2391 292L2455 0L2685 0L2504 450C2444 600 2390 654 2269 654ZM31 500L31 0L261 0L261 500L31 500ZM513 516C392 516 327 452 327 323L327 185L294 185L294 0L557 -132L557 283C557 315 578 326 602 326C612 326 623 324 633 321L633 486C601 506 564 516 513 516ZM146 -23C55 -23 4 -64 4 -136C4 -208 55 -249 146 -249C236 -249 287 -208 287 -136C287 -64 236 -23 146 -23ZM452 185L452 0L726 0L726 185L452 185ZM787 516C695 516 646 452 669 362C694 263 789 215 1030 182L965 243C990 143 845 143 755 184L795 24C849 -2 915 -16 978 -16C1122 -16 1243 51 1198 231L1179 306C1170 339 1189 346 1212 343L1175 491C1159 502 1122 516 1074 516C993 516 945 484 939 434L932 434C902 483 841 516 787 516ZM905 362C928 362 940 349 947 318L952 295L924 295C897 295 882 304 877 323C871 344 884 362 905 362ZM1247 500L1247 -239L1477 -239L1477 500L1247 500ZM1538 500L1538 0L1768 0L1768 500L1538 500ZM1653 -23C1562 -23 1511 -64 1511 -136C1511 -208 1562 -249 1653 -249C1743 -249 1794 -208 1794 -136C1794 -64 1743 -23 1653 -23ZM1807 185L1807 0L1926 -50L1926 185L1807 185ZM1846 500L1846 -39C1846 -176 1941 -232 2043 -232C2080 -232 2118 -224 2152 -212L2152 -60C2143 -62 2134 -63 2126 -63C2099 -63 2076 -52 2076 -19L2076 500L1846 500ZM1965 185L1965 0L2296 0L2296 185L1965 185Z";
	// Wireframes: a box, and a label in the drawing’s own units.
	function box(x, y, width, height, radius, cls) {
		return tag("rect", { x: x, y: y, width: width, height: height, rx: radius, "class": cls });
	}
	// How wide a menu is with these items, and `extra` beside them.
	function widest(items, atLeast, extra) {
		return Math.max.apply(null, [atLeast].concat(items.map(function (item) { return widthOf(item) + extra; })));
	}
	function words(p, content, cls, anchor, size) {
		return '<text x="' + n(p[0]) + '" y="' + n(p[1]) + '" font-size="' + (size || 13) + '" text-anchor="' + (anchor || "start") + '" class="w-text ' + (cls || "") + '">' + localized(content) + "</text>";
	}
	// The dialogue’s controls. Its content is 246 wide.
	var WIRE = {
		rule: function (y) { return line([0, y], [246, y], "f-handle"); },
		slider: function (from, y, value) {
			var x = from + (180 - from) * value / 100;
			return line([from, y], [180, y], "p-grey") + line([from, y], [x, y], "m-blue-line") + dot([x, y], 6, "b-face p-line") +
				this.field(200, y - 11, 46, Math.round(value) + "%");
		},
		field: function (x, y, width, content) { return box(x, y, width, 22, 5, "w-line-dim") + words([x + width / 2, y + 15], content, "", "middle"); },
		popup: function (x, y, width, content, dim) {
			return box(x, y, width, 22, 6, dim ? "w-line-dim" : "w-line") + words([x + 12, y + 15], content, dim ? "w-dim" : "") +
				tag("path", { d: "M" + (x + width - 15.5) + " " + (y + 8.5) + "l3.5 -3.5l3.5 3.5m-7 5l3.5 3.5l3.5 -3.5", "class": dim ? "w-line-dim" : "m-blue-line" });
		},
		// `look`: dim, down or main, the one Return presses.
		button: function (x, y, width, content, look) {
			return box(x, y, width, 22, 6, { dim: "w-line-dim", down: "p-solid", main: "m-blue" }[look] || "w-line") +
				words([x + width / 2, y + 15], content, { dim: "w-dim", down: "w-lit", main: "w-lit" }[look] || "", "middle");
		},
		// Buttons side by side, `right` being where the last one ends: a list
		// of { width, content, look }. `x` and `width` say what became of them.
		buttons: function (right, y, list, gap) {
			var x = right;
			list = list.map(function (b) { return Object.assign({}, b, { width: Math.max(b.width, widthOf(b.content) + 24) }); });
			list.slice().reverse().forEach(function (b) { b.x = x -= b.width; x -= gap || 12; });
			return { x: list[0].x, width: right - list[0].x, list: list, drawing: list.map(function (b) { return WIRE.button(b.x, y, b.width, b.content, b.look); }).join("") };
		},
		// The dialogue’s row for the scope, and what it says above.
		scope: function (y, scope, look) {
			var save = this.buttons(246, y, [{ width: 54, content: "Save", look: look }]);
			return words([0, y + 15], "Save for:") + this.popup(60, y, save.x - 72, scope) + save.drawing;
		},
		check: function (y, on, content) {
			return box(0, y - 11.5, 14, 14, 4, on ? "m-blue" : "w-line") + (on ? tag("path", { d: "M3.5 " + (y - 4) + "l2.8 3l4.6 -6.4", "class": "w-line-lit" }) : "") + words([22, y], content);
		},
		more: function (x, y) { return dot([x, y], 7.5, "w-line") + [-3.4, 0, 3.4].map(function (d) { return dot([x + d, y], 1, "p-node"); }).join(""); },
		reset: function (x, y) { return tag("path", { d: "M" + n(x - 3.9) + " " + n(y - 3.6) + "a5.3 5.3 0 1 1 -1.2 5M" + n(x - 4.4) + " " + n(y - 7) + "v3.7h3.7", "class": "w-line" }); },
		lock: function (x, y) { return box(x - 8, y - 2, 11, 9, 2, "w-line") + tag("path", { d: "M" + x + " " + (y - 2) + "v-2.5a3 3 0 0 1 6 0v2", "class": "w-line" }); },
	};
	function anchorMark(p, linked, px) { return diamond(p, 7 * px, linked ? "m-anchor-linked" : "m-anchor"); }
	function link(a, b, px) { return line(a, b, "m-link-dash") + dot(b, 9 * px, "m-link-halo"); }

	// Where the o’s top right curve is at a height.
	function onCurve(data, y) {
		return curves(data.commands, data.upright).map(function (curve) {
			var c = [].concat.apply([], curve.points), rises = c[7] > c[1], low = 0, high = 1, p;
			if ((c[1] - y) * (c[7] - y) > 0) return null;
			for (var i = 0; i < 30; i++) {
				var t = (low + high) / 2, u = 1 - t;
				p = [0, 1].map(function (k) { return u * u * u * c[k] + 3 * u * u * t * c[k + 2] + 3 * u * t * t * c[k + 4] + t * t * t * c[k + 6]; });
				if (p[1] < y === rises) low = t; else high = t;
			}
			return p;
		}).filter(Boolean).reduce(function (a, b) { return a[0] > b[0] ? a : b; });
	}

	Object.assign(FIGURES, {
		"diagonal": diagonalFigure("diagonal", "D", "Diagonals", [[244, -250, 600], [311, -250, 600]],
			function (on) { return on ? {} : null; }, {
				weigh: true,
				canvas: function (data, s, px) {
					var on = points(data.commands, data.upright).on;
					return canvas(data, px) + data.diagonals.map(function (d) {
						return (s.on > 0.5 ? diagonal(data, on, d, {}, px) : "") + gauge(on, d, px);
					}).join("");
				},
				frames: function (data) { return [data.untagged, data.italics[4]]; },
			}),

		"anchored-edge": diagonalFigure("diagonal", "A", "Anchored edges", [[244, -250, 600], [311, -250, 600]],
			function (on) { return { anchored: on }; }, {
				frames: function (data) { return [data.loose, data.italics[4]]; },
				marks: function (data, on) { return data.diagonals.map(function (d) { return band(on[d.anchored[0]], on[d.anchored[1]], "pink"); }).join(""); },
			}),

		"hinge-corners": diagonalFigure("hinge", "H", "Hinge corners", [[260, -250, 620], [265, -250, 660]],
			function (on) { return { hinge: on }; }, {
				marks: function (data, on, px) { return hinge(on, data.diagonals[0], px); },
			}),

		"extras": diagonalFigure("extras", "E", "Crossbar nodes as extras", [[310, -350, 860], [250, -350, 860]],
			function (on) { return { extras: on }; }, {
				marks: function (data, on, px) {
					return data.diagonals.map(function (d) { return d.extras.map(function (i) { return dot(on[i], 5.5 * px, "m-blue-halo") + dot(on[i], 3 * px, "m-blue"); }).join(""); }).join("");
				},
			}),

		"flip-axis": diagonalFigure("flip", "↔", "Flip the axis", [[320, -250, 760], [330, -250, 800]], null, {
			weigh: true,
			canvas: function (data, s, px) {
				// The data’s `side` is the one the tagger picks by itself.
				var on = points(data.commands, data.upright).on, d = this.long(data);
				return canvas(data, px) + diagonal(data, on, d, { selected: true, flipped: s.on < 0.5 }, px) + flipArrow(on, d, s.on < 0.5, px);
			},
			result: function (data, s, px) {
				var coords = at(data.italics, s.on), on = points(data.commands, coords).on, d = this.long(data);
				return result(data, coords, data.italics[0]) + measure(middle(on, d), thickness(on, d), px);
			},
			// The stroke’s real long sides: the ones that run down.
			long: function (data) {
				var d = data.diagonals[0], on = points(data.commands, data.upright).on;
				if (Math.abs(on[d.side[0]][1] - on[d.side[1]][1]) > 1) return d;
				function by(axis) { return function (i, j) { return on[i][axis] - on[j][axis]; }; }
				var a = d.side.slice().sort(by(0)), b = d.other.slice().sort(by(0));
				return { side: [a[0], b[0]].sort(by(1)), other: [a[1], b[1]].sort(by(1)), extras: [], hinge: d.hinge };
			},
		}),

		"curve-correction": {
			data: "curves", labels: ["Upright", "Italic"],
			controls: [{ id: "amount", label: "Curve correction", min: 0, max: 100, step: 1, at: 100, format: percent }],
			tour: [{ amount: 0 }, { amount: 100 }],
			views: [[271, -250, 660], [271, -250, 660]],
			canvas: function (data, s, px) { return tag("path", { d: pathData(data.commands, data.upright), "class": "f-result-fill" }) + tag("path", { d: pathData(data.commands, data.upright), "class": "f-result" }); },
			result: function (data, s) { return result(data, at(data.italics, s.amount / 25), data.italics[0]); },
		},

		"diagonal-correction": {
			data: "diagonal", labels: ["Upright", "Italic"],
			controls: [{ id: "amount", label: "Diagonal correction", min: 0, max: 100, step: 1, at: 100, format: percent }],
			tour: [{ amount: 0 }, { amount: 100 }],
			views: [[244, -250, 600], [311, -250, 600]],
			weigh: function (data, coords, px) {
				var on = points(data.commands, coords).on;
				return data.diagonals.map(function (d) { return gauge(on, d, px); }).join("");
			},
			canvas: function (data, s, px) { return result(data, data.upright, data.upright) + this.weigh(data, data.upright, px); },
			result: function (data, s, px) {
				var coords = at(data.italics, s.amount / 25);
				return result(data, coords, data.italics[0]) + this.weigh(data, coords, px);
			},
		},

		"stem-compensation": {
			data: "stems", labels: ["Upright", "Italic"],
			controls: [{ id: "amount", label: "Stem compensation", min: 0, max: 100, step: 1, at: 100, format: percent }],
			tour: [{ amount: 0 }, { amount: 100 }],
			// The whole glyph with its width below, whatever its size.
			views: function (data) {
				var most = data.italics[data.italics.length - 1];
				function view(coords, width) {
					var xs = coords.filter(function (v, i) { return i % 2 === 0; }).concat(0, width), ys = coords.filter(function (v, i) { return i % 2; });
					var height = -Math.min.apply(null, ys);
					return [(Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2, -0.4 * height, 1.36 * height];
				}
				return [view(data.upright, data.width), view(most, data.widths[data.widths.length - 1])];
			},
			// The thickness square across the first stem, and the advance
			// width below the baseline.
			weigh: function (data, coords, width, slant, px) {
				var foot = points(data.commands, coords).on.filter(function (p) { return Math.abs(p[1]) < 1; }).sort(function (a, b) { return a[0] - b[0]; }), y = 34 * px;
				var thickness = (foot[1][0] - foot[0][0]) * Math.cos(slant);
				var height = -0.2 * Math.min.apply(null, coords.filter(function (v, i) { return i % 2; }));
				var middle = [(foot[0][0] + foot[1][0]) / 2 + height * Math.tan(slant), -height];
				var reach = [thickness / 2 * Math.cos(slant), thickness / 2 * Math.sin(slant)];
				return line([middle[0] - reach[0], middle[1] - reach[1]], [middle[0] + reach[0], middle[1] + reach[1]], "f-measure") + measure(middle, thickness, px, 29) +
					line([0, 0], [0, y + 6 * px], "f-guide") + line([width, 0], [width, y + 6 * px], "f-guide") +
					line([0, y], [width, y], "f-guide") + measure([width / 2, y], width, px);
			},
			canvas: function (data, s, px) { return result(data, data.upright, data.upright) + this.weigh(data, data.upright, data.width, 0, px); },
			result: function (data, s, px) {
				var coords = at(data.italics, s.amount / 25);
				return result(data, coords, data.italics[0]) + this.weigh(data, coords, at(data.widths, s.amount / 25), data.angle * Math.PI / 180, px);
			},
		},

		"keep-terminals": {
			data: "terminal", labels: ["Upright", "Italic"],
			controls: [
				{ id: "angle", label: "Angle", min: 0, max: 100, step: 1, at: 0, format: percent },
				{ id: "position", label: "Position", min: 0, max: 100, step: 1, at: 100, format: percent },
			],
			tour: [{ angle: 100 }, { angle: 0 }, { position: 0 }, { position: 100 }],
			views: [[285, -250, 640], [295, -250, 640]],
			canvas: function (data) { return result(data, data.upright, data.upright) + FIGURES["terminal-settings"].terminals(points(data.commands, data.upright).on, data.cuts); },
			result: function (data, s) { return FIGURES["terminal-settings"].result(data, s); },
		},

		"keep-extremes": {
			data: "curves", labels: ["Upright", "Italic"],
			controls: [{ id: "on", check: true, label: "Keep nodes on extremes", at: 1 }],
			tour: [{ on: 0 }, { on: 1 }],
			views: [[271, -250, 660], [271, -250, 660]],
			nodes: function (data, coords, px) {
				var p = points(data.commands, coords);
				return tag("path", { d: pathData(data.commands, coords), "class": "f-result-fill" }) + tag("path", { d: pathData(data.commands, coords), "class": "f-canvas" }) +
					p.handles.map(function (h) { return line(h[0], h[1], "f-handle-strong"); }).join("") +
					p.off.map(function (q) { return dot(q, 2.6 * px, "f-offcurve"); }).join("") +
					p.on.map(function (q) { return dot(q, 4 * px, "f-node"); }).join("");
			},
			canvas: function (data, s, px) { return this.nodes(data, data.upright, px); },
			result: function (data, s, px) { return this.nodes(data, at(data.keepExtremes, s.on), px); },
		},

		"anchor-link": {
			data: ["curves", "accent"],
			controls: [{ id: "on", check: true, label: "Anchor linked", at: 1 }],
			tour: [{ on: 0 }, { on: 1 }],
			views: [[261, -350, 890], [276, -350, 890]],
			accent: function (data, coords, from, to) {
				var c = coords.map(function (v, i) { return v + to[i % 2] - from[i % 2]; });
				return tag("path", { d: pathData(data.commands, c), "class": "f-result-fill" }) + tag("path", { d: pathData(data.commands, c), "class": "f-result" });
			},
			canvas: function (data, s, px) {
				var o = data[0], node = points(o.commands, o.upright).on[o.linkedTo[0]], lit = s.on > 0.5;
				return canvas(o, px) + this.accent(data[1], data[1].upright, data[1].anchor, o.anchor) +
					(lit ? link(o.anchor, node, px) : "") + anchorMark(o.anchor, lit, px);
			},
			result: function (data, s, px) {
				var o = data[0], a = data[1], coords = o.italic, anchor = mix(o.anchors[0], o.anchors[1], s.on);
				var c = a.italic.map(function (v, i) { return v + o.anchors[0][i % 2] - a.italicAnchor[i % 2]; });
				return result(o, coords, coords) + tag("path", { d: pathData(a.commands, c), "class": "f-compare" }) +
					this.accent(a, a.italic, a.italicAnchor, anchor) + anchorMark(anchor, s.on > 0.5, px);
			},
		},

		"preview": {
			data: ["shoulder", "curves", "noCurveCorrection"], // n, o, a
			panes: [{ kind: "canvas", label: "In the tagger" }],
			controls: [{ id: "space", key: "Space", at: 0 }, { id: "shift", key: "⇧", at: 0 }],
			tour: [{ space: 1 }, { shift: 1 }, { shift: 0 }, { space: 0 }],
			views: function (data) {
				var width = data.reduce(function (sum, glyph) { return sum + glyph.width; }, 0);
				return [[width / 2, -240, width + 120]];
			},
			canvas: function (data, s, px) {
				var x = 0, filled = s.space > 0.5, italic = filled && s.shift > 0.5;
				return data.map(function (glyph, i) {
					var active = i === 1, coords = active && italic ? glyph.italic : glyph.upright;
					var g = '<g transform="translate(' + x + ' 0)">' + (active && !filled
						? canvas(glyph, px)
						: tag("path", { d: pathData(glyph.commands, coords), "class": "f-solid" })) + "</g>";
					x += glyph.width;
					return g;
				}).join("");
			},
		},

		"smooth-shoulder": {
			data: ["shoulder", "openCornerShoulder"],
			controls: [], tour: [],
			panes: [
				{ kind: "two", label: "Two paths" },
				{ kind: "one", label: "One path" },
				{ kind: "tagged", label: "Tagged" },
			],
			views: [[258, -290, 540], [258, -290, 540], [258, -290, 540]],
			two: function (all, s, px) {
				var data = all[0];
				var on = points(data.commands, data.italic).on;
				return this.draw(data.commands, data.italic, px) + dot(mix(on[data.foot[0]], on[data.foot[1]], 0.5), 20 * px, "m-red-line");
			},
			tagged: function (all, s, px) {
				var data = all[0];
				var on = points(data.commands, data.tagged).on;
				return this.draw(data.commands, data.tagged, px) + band(on[data.foot[0]], on[data.foot[1]], "green");
			},
			one: function (all, s, px) { return this.draw(all[1].commands, all[1].italic, px); },
			// Unfilled, so that the shoulder can be seen inside the stem.
			draw: function (commands, coords, px) { return canvas({ commands: commands, upright: coords }, px); },
		},

		"swap-corner": gesture({
			data: "extras",
			views: [[215, -155, 460, 380]],
			canvas: function (data, s, px) {
				// The left leg, with the crossbar’s node as a corner by mistake.
				var on = points(data.commands, data.upright).on, d = data.diagonals.filter(function (d) { return d.extras.some(function (i) { return on[i][0] < 300; }); })[0];
				if (on[d.side[1]][0] > on[d.other[1]][0]) d = Object.assign({}, d, { side: d.other, other: d.side });
				var wrong = d.extras.reduce(function (a, b) { return on[a][1] > on[b][1] ? a : b; }), right = d.other[1];
				var before = Object.assign({}, d, { other: [d.other[0], wrong], extras: [right].concat(d.extras.filter(function (i) { return i !== wrong; })) });
				var travel = mix(on[wrong], on[right], part(s.t, 1)), start = [on[wrong][0] + 70, on[wrong][1] + 60], done = s.t > 2.5, held = s.t > 0.98 && !done;
				var hand = s.t < 1 ? mix(start, on[wrong], part(s.t, 0)) : travel;
				return canvas(data, px) + diagonal(data, on, done ? d : before, { selected: true }, px) +
					(held ? line(on[wrong], travel, "f-guide") + dot(travel, 11 * px, s.t > 1.95 ? "m-green-lock" : "m-amber-halo") : "") + pointer(hand, px, held);
			},
		}),

		"rebuild-corner": gesture({
			data: "diagonal",
			views: [[174, -260, 560, 448]],
			canvas: function (data, s, px) {
				var on = points(data.commands, data.upright).on, d = data.diagonals.filter(function (d) { return on[d.side[0]][0] < 300 && on[d.other[0]][0] < 300; })[0];
				// Outer and inner edge from the top down; the notch is gone.
				var edges = [d.side, d.other].sort(function (a, b) { return on[a[0]][0] - on[b[0]][0]; });
				var top = on[edges[0][0]], bottom = on[edges[0][1]], inner = on[edges[1][0]], missing = on[edges[1][1]];
				var done = s.t > 2.5, held = s.t > 0.98 && !done;
				var ghost = mix(inner, bottom, 0.55), start = [ghost[0] + 130, ghost[1] + 110];
				var at = held ? mix(ghost, missing, part(s.t, 1)) : ghost;
				var hand = s.t < 1 ? mix(start, ghost, part(s.t, 0)) : mix(ghost, missing, part(s.t, 1));
				return canvas(data, px) + (done
					? diagonal(data, on, d, {}, px)
					: red(held ? [top, inner, at, bottom] : [top, inner, bottom], px) + (held && s.t > 1.95 ? dot(missing, 9 * px, "m-green-lock") : s.t > 0.8 ? dot(at, 5 * px, "m-red") : "")) + pointer(hand, px, held);
			},
		}),

		"link-anchor": gesture({
			data: "curves",
			views: [[331, -430, 380]],
			canvas: function (data, s, px) {
				var node = points(data.commands, data.upright).on[data.linkedTo[0]], a = [421, -545], done = s.t > 2.5, held = s.t > 0.98 && !done;
				var hand = s.t < 1 ? mix([491, -440], a, part(s.t, 0)) : mix(a, node, part(s.t, 1));
				return canvas(data, px) + (s.t > 0.98 ? link(a, hand, px) : "") + anchorMark(a, done, px) + pointer(hand, px, held);
			},
		}),

		"unlink-anchor": gesture({
			data: "curves",
			views: [[331, -430, 380]],
			canvas: function (data, s, px) {
				var node = points(data.commands, data.upright).on[data.linkedTo[0]], a = [421, -545], off = [291, -400], done = s.t > 2.5, held = s.t > 0.98 && !done;
				var hand = s.t < 1 ? mix([351, -390], node, part(s.t, 0)) : mix(node, off, part(s.t, 1));
				return canvas(data, px) + (done ? "" : held && s.t > 1.3 ? line(a, hand, "f-guide") + dot(hand, 9 * px, "m-gone") : link(a, held ? hand : node, px)) +
					anchorMark(a, !done, px) + pointer(hand, px, held);
			},
		}),

		// The dialogue’s *Save for* row, as a wireframe: a slider is moved,
		// the scope chosen, the values saved.
		"save-parameters": gesture({
			data: [],
			tour: [{ t: 0 }, { t: 1 }, { t: 2 }, { t: 3 }, { t: 4 }, { t: 5 }, { t: 6 }],
			hold: [900, 100, 700, 400, 350, 250, 2600],
			still: 3.95,
			views: [[123, 86, 300, 212]],
			scopes: ["Font", "Master", "Glyph", "Layer", "Group (font)", "Group (master)"],
			canvas: function (data, s, px) {
				var t = s.t, open = t > 2.98 && t < 4.02, modified = t > 1.02 && t < 5.02, scope = t < 4.02 ? 0 : 3;
				var value = mix(60, 85, part(t, 1));
				var stops = [[214, 176], [108, 128], [153, 128], [130, 56], [124, 121], [221, 56], [262, 100]];
				var i = Math.min(stops.length - 2, Math.floor(t)), hand = mix(stops[i], stops[i + 1], t - i);
				var held = (t > 0.98 && t < 2.02) || (t > 2.94 && t < 3.06) || (t > 3.94 && t < 4.06) || (t > 4.96 && t < 5.1);
				return box(-300, -200, 900, 600, 0, "w-ground") + box(-24, -200, 294, 600, 0, "f-plate") +
					WIRE.rule(0) + WIRE.rule(84) +
					// Which values are in effect
					words([0, 27], modified ? "<tspan>Font</tspan> parameters modified." : "Using <tspan>" + this.scopes[scope] + "</tspan> parameters.", modified ? "w-dim" : "") +
					(modified ? WIRE.reset(212.5, 22.5) : "") + WIRE.more(238, 22) +
					// The scope, and the button
					WIRE.scope(42, this.scopes[scope], !modified ? "dim" : t > 4.96 ? "down" : "") +
					// The first sliders
					words([0, 108], "Curve correction") + WIRE.slider(0, 126, value) +
					words([0, 156], "Keep terminals") + words([0, 178], "Angle", "w-dim") + WIRE.slider(60, 174, 0) +
					(open ? this.menu(hand) : "") + pointer(hand, px, held);
			},
			// Open, with its current item over the button, as on the Mac.
			menu: function (hand) {
				var lit = Math.floor((hand[1] - 42) / 22), width = widest(this.scopes, 138, 36);
				return box(48, 36, width, 144, 9, "b-face p-line") + this.scopes.map(function (name, i) {
					var y = 42 + 22 * i;
					return (i === lit ? box(53, y, width - 10, 22, 5, "m-blue") : "") +
						(i === 0 ? tag("path", { d: "M58.5 53.5L61.5 57L67 49.5", "class": i === lit ? "w-line-lit" : "w-line" }) : "") +
						words([72, y + 15], name, i > 3 ? "w-dim" : i === lit ? "w-lit" : "");
				}).join("");
			},
		}),

		// The Plugin Manager, as a wireframe with only what Glyphs 3 and 4
		// have in common: Italify is searched for and installed.
		"plugin-manager": gesture({
			data: [],
			tour: [{ t: 0 }, { t: 1 }, { t: 2 }, { t: 3 }, { t: 4 }],
			hold: [700, 150, 500, 100, 2600],
			still: 2.9,
			views: [[260, 125, 620, 270]],
			slim: [170, 109, 364, 300],
			canvas: function (data, s, px, slim) {
				var t = s.t, width = slim ? 340 : 520, left = 32 + widest(["Install", "Remove"], slim ? 72 : 92, 20), search = widthOf("Search");
				var typed = "Italify".slice(0, Math.round(7 * part(t, 1))), field = [slim ? 184 : 344, 12];
				// A long title takes room from the field, down to its “Search”.
				field[0] = Math.max(field[0], Math.min(82 + widthOf("Plugin Manager", 13, true), width - 46 - search));
				field[2] = width - 12 - field[0];
				var stops = [[width - 90, 170], [width - 34, 26], [width - 34, 26], [62, 80], [62, 80]], i = Math.min(stops.length - 2, Math.floor(t));
				var held = (t > 0.96 && t < 1.04) || (t > 2.96 && t < 3.2);
				return box(-300, -300, 1200, 900, 0, "w-ground") + box(0, 0, width, 250, 14, "b-face p-line") +
					[0, 1, 2].map(function (n) { return dot([20 + 16 * n, 23], 5, "w-line-dim"); }).join("") + words([72, 27.5], clipped("Plugin Manager", field[0] - 80, 13, true), "w-strong") +
					box(field[0], field[1], field[2], 22, 6, t > 0.98 ? "m-blue-line" : "w-line-dim") + dot([field[0] + 12, 22], 4, "w-line-dim") + line([field[0] + 15, 25], [field[0] + 18, 28], "w-line-dim") +
					words([field[0] + 26, 27.5], typed || (t < 0.98 ? "Search" : ""), typed ? "" : "w-dim") +
					line([0, 46], [width, 46], "f-handle") +
					(typed ? this.entry(t, left, width, slim) : this.others(left, width)) + pointer(mix(stops[i], stops[i + 1], t - i), px, held);
			},
			// Whatever else there is to install
			others: function (left, width) {
				return [[80, 0.9], [120, 0.7], [64, 0.8]].map(function (bars, i) {
					var y = 64 + 62 * i;
					return WIRE.button(16, y, left - 32, "Install", "dim") + box(left, y + 2, bars[0], 8, 4, "w-bar") + box(left, y + 20, (width - left - 16) * bars[1], 8, 4, "w-bar");
				}).join("");
			},
			entry: function (t, left, width, slim) {
				var lines = wrapped("Italify is your solution to optically corrected obliques.", width - left - 48);
				var frame = [left, 92 + 18 * lines.length, width - left - 16, 140 - 18 * lines.length], scale = slim ? 0.062 : 0.093;
				return WIRE.button(16, 64, left - 32, t > 3.5 ? "Remove" : "Install", t > 3.5 ? "" : t > 2.98 ? "down" : "main") +
					words([left, 80], "Italify", "w-strong", "start", 15) + lines.map(function (content, i) { return words([left, 100 + 18 * i], content); }).join("") +
					box(frame[0], frame[1], frame[2], frame[3], 6, "w-line-dim") +
					'<g transform="translate(' + n(frame[0] + frame[2] / 2 - 1344 * scale) + " " + n(frame[1] + frame[3] / 2 - 202 * scale) + ") scale(" + scale + ')">' + tag("path", { d: LOGO, "class": "f-solid" }) + "</g>";
			},
		}),

		// The Groups palette, as a wireframe: glyphs are put into a group,
		// and a click on the group opens its window.
		"group-window": gesture({
			data: [],
			hold: [900, 350, 600, 4600],
			still: 3,
			views: [[338, 109, 704, 306]],
			slim: [189, 256, 396, 530],
			groups: ["Arabic", "Diagonals", "Round"],
			canvas: function (data, s, px, slim) {
				var t = s.t, chosen = t > 2.02, open = t > 2.98;
				var stops = [[586, 232], [560, 80], [540, 124], [520, 145]], i = Math.min(stops.length - 2, Math.floor(t));
				var held = (t > 0.94 && t < 1.06) || (t > 1.94 && t < 2.06) || (t > 2.94 && t < 2.999), hand = mix(stops[i], stops[i + 1], t - i);
				// Beside each other, on a phone one above the other
				function at(x, y, content) { return '<g transform="translate(' + x + " " + y + ')">' + content + "</g>"; }
				return box(-300, -300, 1400, 1200, 0, "w-ground") + at(slim ? -331 : 0, 0, this.palette(chosen, open)) +
					(open ? at(0, slim ? 262 : 0, this.window(slim)) : "") +
					at(slim ? -331 : 0, 0, (t > 0.98 && t < 2.02 ? this.menu(hand) : "") + pointer(hand, px, held));
			},
			palette: function (chosen, open) {
				var x = this.popupAt();
				return box(400, 0, 240, 218, 10, "f-plate") + tag("path", { d: "M413 15l4 4l4 -4", "class": "w-line" }) + words([428, 21.5], "Italify Groups", "w-strong") +
					line([412, 34], [628, 34], "f-handle") + words([412, 56], "8 glyphs selected", "w-strong") +
					words([412, 84], "Group:") + WIRE.popup(x, 69, 628 - x, chosen ? "Diagonals" : "None") +
					box(412, 104, 216, 102, 5, "w-line-dim") + this.groups.map(function (name, i) {
						var lit = open && i === 1;
						return (lit ? box(417, 109 + 23 * i, 206, 22, 5, "m-blue") : "") + words([426, 124 + 23 * i], name, lit ? "w-lit" : "");
					}).join("");
			},
			popupAt: function () { return Math.max(458, 419 + widthOf("Group:")); },
			menu: function (hand) {
				var lit = Math.floor((hand[1] - 69) / 22);
				return box(446, 63, 194, 132, 9, "b-face p-line") + line([458, 162], [628, 162], "f-handle") + ["None"].concat(this.groups, "New Group…").map(function (name, i) {
					var y = 69 + 22 * i + (i > 3 ? 10 : 0);
					return (i === lit ? box(451, y, 184, 22, 5, "m-blue") : "") +
						(i === 0 ? tag("path", { d: "M456.5 80.5l3 3.5l5.5 -7.5", "class": i === lit ? "w-line-lit" : "w-line" }) : "") + words([470, y + 15], name, i === lit ? "w-lit" : "");
				}).join("");
			},
			window: function (slim) {
				var columns = [108, 166, 226, 290, 344];
				function row(y, name, values, cls) {
					return words([16, y], name) + values.map(function (value, i) { return words([columns[i], y], value, cls, "middle"); }).join("");
				}
				var font = ["60%", "0%", "100%", "100%", "0%"];
				// With its arrow to the group in the palette
				var edge = slim ? "M12 -32H180l9 -11l9 11H366a12 12 0 0 1 12 12V238a12 12 0 0 1 -12 12H12a12 12 0 0 1 -12 -12V-20a12 12 0 0 1 12 -12Z"
					: "M12 -32H366a12 12 0 0 1 12 12V134l11 9l-11 9V238a12 12 0 0 1 -12 12H12a12 12 0 0 1 -12 -12V-20a12 12 0 0 1 12 -12Z";
				return tag("path", { d: edge, "class": "b-face p-line" }) + words([16, -5], "Diagonals", "w-strong", "start", 16) +
					row(22, "", ["Curve", "Term. ∠", "Term. ↔", "Diagonal", "Stem"], "w-dim") +
					row(44, "Font", font) + line([16, 54], [362, 54], "f-handle") +
					row(74, "Thin", font, "w-dim") + row(96, "Black", ["60%", "0%", "100%", "80%", "0%"]) + line([16, 108], [362, 108], "f-handle") +
					words([16, 132], localized("Glyphs", "of a group"), "w-strong") + words([26, 161], "K M N V W X Y Z") + this.buttons();
			},
			// In one row, or where the texts are too long for it, the first one
			// in a row of its own, at the expense of the list above.
			buttons: function () {
				function row(right, y, list) { return WIRE.buttons(right, y, list, 8); }
				var tab = { width: 118, content: "Open in new Tab" }, others = [{ width: 76, content: "Rename…" }, { width: 68, content: "Delete…" }];
				var save = row(362, 212, [{ width: 54, content: "Save", look: "main" }]), all = row(0, 0, [tab].concat(others)), apart = all.width + 30 > save.x;
				return box(16, 142, 346, apart ? 30 : 56, 5, "w-line-dim") + save.drawing +
					(apart ? row(16 + row(0, 0, [tab]).width, 180, [tab]).drawing + row(16 + row(0, 0, others).width, 212, others).drawing : row(16 + all.width, 212, [tab].concat(others)).drawing);
			},
		}),

		"link-direction": gesture({
			data: "curves",
			tour: [{ t: 0 }, { t: 1 }, { t: 2 }, { t: 3 }],
			hold: [700, 200, 900, 1200],
			views: [[391, -430, 380, 304]],
			canvas: function (data, s, px) {
				var p = onCurve(data, -440), flipped = s.t > 1.02, arrow = [p[0], p[1] + 24 * px];
				var sway = 14 * px * Math.sin((flipped ? part(s.t / 2, 0.51) * 2.05 : part(s.t, 0)) * Math.PI * 2);
				var a = flipped ? [p[0] + sway, p[1]] : [p[0], p[1] + sway];
				if (s.t <= 0.02 || s.t >= 2.98) a = p;
				return canvas(data, px) + dot(p, 11 * px, "m-link-halo") + anchorMark(a, true, px) +
					doubleArrow([arrow[0], arrow[1] + 2 * px], flipped ? [1, 0] : [0, 1], 9, "m-link-line", px) +
					pointer(mix([arrow[0] + 75, arrow[1] + 45], [arrow[0] + 2 * px, arrow[1] + 4 * px], part(s.t, 0)), px, s.t > 0.9 && s.t < 1.15);
			},
		}),
	});

	// One of the tagger’s round buttons, off the middle of a terminal
	// (`ends`), on the left of the way from the first end to the second.
	function button(name, ends, distance, px) {
		var a = ends[0], b = ends[1];
		var dx = b[0] - a[0], dy = b[1] - a[1], length = Math.hypot(dx, dy);
		var c = [(a[0] + b[0]) / 2 - dy / length * distance, (a[1] + b[1]) / 2 + dx / length * distance];
		return '<g transform="translate(' + n(c[0] - 11 * px) + " " + n(c[1] - 11 * px) + ") scale(" + n(px * 1000) / 1000 + ')">' + ICONS[name][1] + "</g>";
	}

	/* ---- The three steps of the overview page --------------------------
	   They run in a loop: the last glide fades the end out and the start
	   in. Side by side they act in turn, `relay` being the holds then (all
	   of the same length); one below the other each keeps its own time. */

	function step(def) {
		var last = def.hold.length - 2;
		return gesture({
			data: def.data, views: [def.view], still: last,
			tour: def.hold.map(function (_, t) { return { t: t }; }),
			hold: def.hold, relay: def.relay, slim: def.slim,
			canvas: function (data, s, px, slim, frame) {
				var over = part(s.t, last);
				return faded(Math.abs(1 - 2 * over), def.draw(data, over > 0.5 ? 0 : Math.min(s.t, last), px, slim, frame));
			},
		});
	}
	function faded(amount, content) { return '<g opacity="' + n(amount) + '">' + content + "</g>"; }
	function moved(x, y, scale, content) { return '<g transform="translate(' + n(x) + " " + n(y) + ") scale(" + n(scale * 1000) / 1000 + ')">' + content + "</g>"; }
	function done(p, amount, px) {
		return faded(amount, moved(p[0], p[1], px * (0.6 + 0.4 * amount), dot([0, 0], 9, "m-blue") + tag("path", { d: "M-3.9 0.3L-1.2 3L4 -2.8", "class": "w-line-lit" })));
	}

	// The o before it was cleaned up, on the same outline. `off`: its top
	// node sits beside the extreme, so its handles are not quite horizontal.
	// `uneven`: of the bottom left curve’s handles one is larger than the
	// curve’s box and the other tiny, which gives nearly the same curve. Both
	// go from 1 to 0. Returns the coordinates, and the places of the nodes
	// and handles at fault.
	function untidy(data, off, uneven) {
		var c = data.upright, out = c.slice(), k = 0, all = [];
		data.commands.split("").forEach(function (type) {
			if (type === "C") all.push([k - 2, k, k + 2, k + 4]);
			k += { M: 2, L: 2, C: 6, Z: 0 }[type];
		});
		function p(i) { return [c[i], c[i + 1]]; }
		function put(i, q) { out[i] = q[0]; out[i + 1] = q[1]; }
		function is(i, q) { return c[i] === q[0] && c[i + 1] === q[1]; }
		function outermost(axis, sign) {
			return p(all.map(function (q) { return q[3]; }).reduce(function (a, b) { return sign * c[b + axis] > sign * c[a + axis] ? b : a; }));
		}
		var top = outermost(1, -1), bottom = outermost(1, 1), left = outermost(0, -1), tilted = [], long = [];

		// Along the curve that sets off from the top, handles on its tangent.
		var next = all.filter(function (q) { return is(q[0], top); })[0].map(p), t = 0.13 * off, u = 1 - t;
		var node = [0, 1].map(function (a) { return u * u * u * next[0][a] + 3 * u * u * t * next[1][a] + 3 * u * t * t * next[2][a] + t * t * t * next[3][a]; });
		var way = [0, 1].map(function (a) { return u * u * (next[1][a] - next[0][a]) + 2 * u * t * (next[2][a] - next[1][a]) + t * t * (next[3][a] - next[2][a]); });
		var length = Math.hypot(way[0], way[1]);
		all.forEach(function (q) {
			[[q[0], q[1], 1], [q[3], q[2], -1]].forEach(function (end) {
				if (!is(end[0], top)) return;
				var reach = end[2] * Math.abs(c[end[1]] - top[0]) * (1 - end[2] * t) / length;
				put(end[0], node);
				put(end[1], [node[0] + way[0] * reach, node[1] + way[1] * reach]);
				tilted.push([end[0], end[1]]);
			});
			if (![bottom, left].every(function (n) { return is(q[0], n) || is(q[3], n); })) return;
			[[q[0], q[1]], [q[3], q[2]]].forEach(function (end) {
				var from = p(end[0]), upright = is(end[0], left), box = [bottom[0] - left[0], left[1] - bottom[1]];
				var wrong = upright ? [from[0], from[1] - 1.12 * box[1]] : [from[0] - 0.1 * box[0], from[1]];
				put(end[1], mix(p(end[1]), wrong, uneven));
				long.push(end);
			});
		});
		return { coords: out, tilted: tilted, uneven: long, top: top, corner: [left[0], bottom[1]] };
	}

	// “vô”: the v, and the o with its accent, each drawn by a function.
	function word(data, v, o) { return v(data.v) + moved(data.v.width, 0, 1, o(data.o, data.accent)); }
	function shifted(coords, from, to) { return coords.map(function (value, i) { return value + to[i % 2] - from[i % 2]; }); }
	function filled(commands, coords) {
		var d = pathData(commands, coords);
		return tag("path", { d: d, "class": "f-result-fill" }) + tag("path", { d: d, "class": "f-result" });
	}
	var WORD_VIEW = [505, -351, 1220, 1090];

	Object.assign(FIGURES, {
		"step-prepare": step({ data: "curves", view: [266, -280, 640, 720], hold: [500, 300, 2400, 0], relay: [700, 300, 8600, 0], draw: function (data, t, px) {
			var straight = part(t, 0), even = part(t, 1), o = untidy(data, 1 - straight, 1 - even);
			function faults(list, amount) {
				function p(i) { return [o.coords[i], o.coords[i + 1]]; }
				return faded(amount, list.map(function (end) { return line(p(end[0]), p(end[1]), "m-red-line") + dot(p(end[1]), 4 * px, "m-red"); }).join(""));
			}
			return canvas(data, px, o.coords) + faults(o.tilted, 1 - straight) + faults(o.uneven, 1 - even) +
				done([o.top[0], o.top[1] - 22 * px], part(straight, 0.6) / 0.4, px) +
				done([o.corner[0] + 14 * px, o.corner[1] - 14 * px], part(even, 0.6) / 0.4, px);
		} }),

		"step-instructions": step({ data: "word", view: WORD_VIEW, hold: [500, 300, 2400, 0], relay: [3100, 300, 6200, 0], draw: function (data, t, px) {
			return word(data, function (v) {
				var on = points(v.commands, v.upright).on;
				return canvas(v, px) + v.diagonals.map(function (d, i) {
					return faded(Math.min(1, part(t, i * 0.4) / 0.6), diagonal(v, on, d, {}, px));
				}).join("");
			}, function (o, accent) {
				// The anchor stands higher than the o’s own, in the notch of the
				// accent, so that its link can be seen.
				var node = points(o.commands, o.upright).on[o.linkedTo[0]], anchor = [o.anchor[0], node[1] - 80], linked = part(t, 1);
				return canvas(o, px) + filled(accent.commands, shifted(accent.upright, accent.anchor, o.anchor)) +
					faded(linked, line(anchor, mix(anchor, node, linked), "m-link-dash") + dot(node, 9 * px, "m-link-halo")) +
					anchorMark(anchor, false, px) + faded(linked, anchorMark(anchor, true, px));
			});
		} }),

		// The word makes room for the filter and slants; then the slider is
		// dragged, and the slanted outlines get corrected.
		"step-apply": step({ data: "word", view: WORD_VIEW, hold: [500, 300, 500, 2400, 0], relay: [5500, 300, 500, 2400, 0], draw: function (data, t, px) {
			var open = part(t, 0), slant = part(t, 1), drag = part(t, 2), scale = 1 - 0.15 * open, size = 3.5;
			function italic(upright, frames) { return slant < 1 ? mix(upright, frames[0], slant) : at(frames, drag * (frames.length - 1)); }
			var knob = [94 + 136 * drag, 67], near = part(slant, 0.6) / 0.4;
			return moved(WORD_VIEW[0] * (1 - scale), WORD_VIEW[1] * (1 - scale) - 176 * open, scale, word(data, function (v) {
				return filled(v.commands, italic(v.upright, v.italics));
			}, function (o, accent) {
				return filled(o.commands, italic(o.upright, o.italics)) +
					filled(accent.commands, shifted(italic(accent.upright, accent.italics), italic(accent.anchor, accent.anchors), italic(o.anchor, o.anchors)));
			})) + faded(open, moved(WORD_VIEW[0] - 125 * size, -170 + 120 * (1 - open), size,
				box(0, 0, 250, 86, 12, "b-face p-line") + words([125, 17], "Italify", "w-dim", "middle", 12) +
				words([14, 43], "Angle") + WIRE.field(56, 28, 46, Math.round(data.o.angle * slant) + "°") + WIRE.button(176, 28, 60, "Apply", "main") +
				words([14, 71], "Correction") + line([94, 67], [230, 67], "p-grey") + line([94, 67], knob, "m-blue-line") + dot(knob, 6, "b-face p-line") +
				faded(near, pointer([knob[0] + 1 + 30 * (1 - near), knob[1] + 1 + 24 * (1 - near)], px / size, drag > 0 && drag < 1))));
		} }),
	});

	/* ---- The workflow ---------------------------------------------------
	   What the steps of the chapter say, shown. They loop as the overview’s
	   steps do. `frame` is what the pane shows, [left, top, right, bottom],
	   for a keycap in its corner. */

	// Something is being pressed during the glide that starts at stop `at`,
	// and has had its effect from the middle of it on.
	function pressed(t, at) { return t > at + 0.15 && t < at + 0.85; }
	function after(t, at) { return t > at + 0.5; }

	function keycap(label, frame, px, down) {
		return moved(frame[0] + 34 * px, frame[3] - (down ? 32 : 34) * px, px,
			box(-17, -17, 34, 34, 8, down ? "p-solid" : "b-face p-line") + words([0, 5.5], label, down ? "w-lit" : "", "middle", 16));
	}
	function chosen(p, px) { return dot(p, 8 * px, "f-guide") + dot(p, 4 * px, "f-node"); }
	function marquee(a, b) {
		return tag("rect", { x: Math.min(a[0], b[0]), y: Math.min(a[1], b[1]), width: Math.abs(a[0] - b[0]), height: Math.abs(a[1] - b[1]), "class": "f-marquee" });
	}
	// The hand on its way past these places, one per stop.
	function along(stops, t) {
		var i = Math.min(stops.length - 2, Math.floor(t));
		return mix(stops[i], stops[i + 1], Math.min(1, t - i));
	}
	// The v’s left and right leg.
	function legs(data) {
		var on = points(data.commands, data.upright).on;
		return data.diagonals.slice().sort(function (a, b) { return on[a.other[0]][0] - on[b.other[0]][0]; });
	}

	// A tag on the upright, and the italic it gives. `goal` and `plain` are
	// the italics with and without the tag; `tagging` draws the way to it.
	function tagInUse(name, def) {
		return step({ data: name, view: def.view, hold: [700, 700, 2800, 0], draw: function (data, t, px, slim, frame) {
			var slant = part(t, 1), goal = def.goal(data), coords = mix(data.upright, goal, slant);
			var on = points(data.commands, coords).on, set = def.key ? after(t, 0) : true;
			return (slant < 1 ? faded(1 - slant, canvas({ commands: data.commands, upright: coords }, px)) : "") +
				(slant === 1 ? result(data, coords, def.plain(data)) : slant > 0 ? faded(slant, filled(data.commands, coords)) : "") +
				(set ? def.mark(data, on, px) : def.nodes(data).map(function (i) { return chosen(on[i], px); }).join("")) +
				(def.tagging ? def.tagging(data, t, px, 1 - slant) : "") +
				(def.key ? faded(1 - slant, keycap(def.key, frame, px, pressed(t, 0))) : "");
		} });
	}

	// A menu, the rows 22 high; a row without a name is a grey bar, “#” makes
	// a section’s header, “✓” ticks an item in it.
	function menu(x, y, width, rows, lit) {
		return box(x, y, width, 22 * rows.length + 12, 9, "b-face p-line") + rows.map(function (name, i) {
			var top = y + 6 + 22 * i, more = /›$/.test(name);
			if (/^#/.test(name)) return words([x + 13, top + 15], name.slice(1), "w-dim", "start", 12);
			if (/^✓/.test(name)) return (i === lit ? box(x + 5, top, width - 10, 22, 5, "m-blue") : "") + words([x + 31, top + 15.5], name.slice(1), i === lit ? "w-lit" : "") +
				tag("path", { d: "M" + (x + 15) + " " + (top + 11.5) + "l3 3.2l5.2 -7", "class": i === lit ? "w-line-lit" : "w-line" });
			return (i === lit ? box(x + 5, top, width - 10, 22, 5, "m-blue") : "") +
				(typeof name === "number" ? box(x + 13, top + 8, name, 6, 3, "w-bar") : words([x + 13, top + 15.5], name.replace(/ ›$/, ""), i === lit ? "w-lit" : "")) +
				(more ? tag("path", { d: "M" + (x + width - 16) + " " + (top + 7.5) + "l3.5 3.5l-3.5 3.5", "class": i === lit ? "w-line-lit" : "w-line" }) : "");
		}).join("");
	}

	function glyphHeight(data) { return -Math.min.apply(null, data.upright.filter(function (v, i) { return i % 2; })); }

	// All glyphs are selected; *Glyph → Italify → Auto* tags them at once.
	// `glyph(data, i, amount, px)` draws one, `amount` of it tagged.
	function bulk(data, item, glyph) {
		return step({ data: data, view: [320, 126, 660, 272], slim: [170, 104, 356, 226], hold: [700, 150, 150, 150, 100, 2600, 0], draw: function (all, t, px, slim) {
			var width = slim ? 340 : 640, cell = (width - 20) / 3, height = slim ? 162 : 212, scale = slim ? 0.145 : 0.23, open = t > 0.96 && t < 3.99;
			var items = ["Tag Diagonals", "Link Anchors"], row = items.indexOf(item), last = widest(items, 128, 26);
			// The bar as in English, or further apart. The menus hang from its
			// “Glyph”; where they don’t fit then, the bar starts later.
			var bar = ["File", "Edit", localized("Glyph", "menu"), "Path"], x = [12, 42, 79, 128];
			function spread() { for (var i = 1; i < 4; i++) x[i] = Math.max(x[i], x[i - 1] + widthOf(bar[i - 1]) + [0, 10, 15, 17][i]); }
			spread();
			if (x[2] + 99 + last > width + 6) { bar[0] = ""; x = [12, 12, 79, 128]; spread(); }
			var by = x[2] - 79;
			var hand = along([[width - 60, height - 10], [92 + by, 16], [60 + by, 94], [160 + by, 75], [250 + by, 75 + 22 * row], [300, height - 10]], t);
			return all.map(function (one, i) {
				var x = i * (cell + 10), s = scale, middle = x + cell / 2;
				return box(x, 38, cell, height, 10, "w-cell") + box(x, 38, cell, height, 10, "m-blue-line") +
					moved(middle - one.width / 2 * s, 38 + height * (glyphHeight(one) > 600 ? 0.9 : 0.8), s, glyph(one, i, Math.min(1, part(t, 4 + 0.25 * i) / 0.5), px / s));
			}).join("") +
				(open ? box(x[2] - 7, 5, widthOf(bar[2]) + 16, 22, 5, "m-blue") : "") + bar.map(function (name, i) { return words([x[i], 20], name, i !== 2 ? "w-dim" : open ? "w-lit" : ""); }).join("") +
				(open ? menu(4 + by, 30, 104, [58, 40, "Italify ›"], t > 1.8 ? 2 : -1) : "") +
				(open && t > 1.96 ? menu(102 + by, 36, 82, [50, "Auto ›", 44], t > 2.6 ? 1 : -1) : "") +
				(open && t > 2.96 ? menu(178 + by, 58, last, items, t > 3.5 ? row : -1) : "") +
				pointer(hand, px, (t > 0.94 && t < 1.06) || (t > 3.94 && t < 4.06));
		} });
	}

	// A v of any weight, its nodes in the order of the v in Figures.glyphs. The
	// heavier it is, the deeper its notch: the legs get thinner on their way
	// down, or the join would be too dark. (25 is what the v there has.)
	function vee(weight) {
		var foot = weight / 2, inner = -497 + 497 * (250 - weight) / (250 - foot) + 25 * Math.pow(weight / 100, 3);
		return { commands: "MLLLLLLZ", width: 540, upright: [270 + foot, 0, 520, -497, 520 - weight, -497, 270, inner, 20 + weight, -497, 20, -497, 270 - foot, 0],
			diagonals: [{ side: [1, 0], other: [2, 3], extras: [], anchored: [0, 1] }, { side: [4, 3], other: [5, 6], extras: [], anchored: [5, 6] }] };
	}
	// A master at work: the v on a card, `amount` of its tags showing, and
	// its anchored edges. `left` are other options for its left leg.
	function master(x, y, size, weight, amount, anchored, px, left) {
		var v = vee(weight), s = size / 760, on = points(v.commands, v.upright).on;
		return box(x, y, size, size, size > 90 ? 14 : 10, "b-face p-line") + moved(x + size / 2 - 270 * s, y + size / 2 + 248 * s, s,
			tag("path", { d: pathData(v.commands, v.upright), "class": "f-result-fill" }) + tag("path", { d: pathData(v.commands, v.upright), "class": "f-canvas" }) +
			faded(amount, v.diagonals.map(function (d, i) { return diagonal(v, on, d, i && left || { anchored: anchored }, px * (size > 160 ? 0.9 : size > 90 ? 0.62 : 0.42) / s); }).join("")));
	}
	var MASTERS = [[214, 12, 70, 45], [214, 93, 70, 100], [214, 174, 70, 165]]; // x, y, size, weight
	var EDGE = [49, 128]; // halfway along the left edge of the v on the big card, for the hand
	var WIRES = MASTERS.map(function (m) { return [[126, 128], [m[0], m[1] + m[2] / 2]]; });

	// “nova”, set from its glyphs’ outlines at `x` on their row of frames
	// (`slant` of the way there, straight from the upright), its middle at 0.
	// `under` is a place on the row to compare it with, in red behind it –
	// `only` one of the letters, if named.
	var CORRECTED = 16; // the last frame, all sliders set
	// `line` draws the straight segments that have moved since over it as well:
	// where the letters have grown, the red would be hidden.
	function nova(data, slant, x, under, amount, line, only) {
		function run(slant, x, draw, only) {
			var starts = novaStarts(data, slant, x);
			return ["n", "o", "v", "a"].map(function (name, i) {
				var g = data[name];
				return only && only !== name ? "" : moved(starts[i], 0, 1, draw(g.commands, mix(g.upright, at(g.italics, x), slant)));
			}).join("");
		}
		function fill(cls) { return function (commands, coords) { return tag("path", { d: pathData(commands, coords), "class": cls }); }; }
		return (amount > 0 ? faded(amount, run(1, under, fill("m-red"), only)) : "") + run(slant, x, fill("f-solid")) +
			(line > 0 ? faded(line, ["n", "o", "v", "a"].map(function (name, i) {
				var g = data[name];
				return moved(novaStarts(data, 1, under)[i], 0, 1, tag("path", { d: changed(g.commands, at(g.italics, under), at(g.italics, x)), "class": "m-red-line" }));
			}).join("")) : "");
	}
	// The straight segments of an outline that are elsewhere in another version
	// of it, rather than just longer or shorter.
	function changed(commands, coords, other) {
		var a = points(commands, coords).on, b = points(commands, other).on;
		return straights(commands).map(function (pair) {
			var p = a[pair[0]], q = a[pair[1]], length = Math.hypot(q[0] - p[0], q[1] - p[1]);
			var off = pair.some(function (i) { return Math.abs((q[0] - p[0]) * (b[i][1] - p[1]) - (q[1] - p[1]) * (b[i][0] - p[0])) > 0.5 * length; });
			return off ? "M" + p.map(n).join(" ") + "L" + q.map(n).join(" ") : "";
		}).join("");
	}
	// Where its letters begin.
	function novaStarts(data, slant, x) {
		var widths = [data.n, data.o, data.v, data.a].map(function (g) { return mix(g.width, at(g.widths, x), slant); });
		var left = -widths.reduce(function (a, b) { return a + b; }) / 2;
		return widths.map(function (width) { left += width; return left - width; });
	}
	// A camera on the slanted word, [x, y, scale], that fills the area [left,
	// top, right, bottom] with `size` units around a place on a letter, given
	// as shares of its width and height.
	function closeUp(data, name, share, size, area) {
		var g = data[name], xs = g.upright.filter(function (v, i) { return i % 2 === 0; }), left = Math.min.apply(null, xs);
		var y = -share[1] * glyphHeight(g), x = novaStarts(data, 1, 0)["nova".indexOf(name)] + mix(left, Math.max.apply(null, xs), share[0]) - y * Math.tan(g.angle * Math.PI / 180);
		var scale = Math.min((area[2] - area[0]) / size[0], (area[3] - area[1]) / size[1]);
		return [(area[0] + area[2]) / 2 - x * scale, (area[1] + area[3]) / 2 - y * scale, scale];
	}
	// From one camera to another, zooming at an even speed towards one point.
	function travelled(a, b, t) {
		var scale = a[2] * Math.pow(b[2] / a[2], t), way = Math.abs(b[2] - a[2]) < 1e-6 ? t : (scale - a[2]) / (b[2] - a[2]);
		return [mix(a[0], b[0], way), mix(a[1], b[1], way), scale];
	}

	Object.assign(FIGURES, {
		// 1. The o gets its extremes and handles in order, the n’s shoulder
		// is joined with its stem, with an open corner.
		"flow-upright": step({ data: ["curves", "shoulder", "openCornerShoulder"], view: [551, -265, 1400, 780], hold: [900, 400, 400, 2400, 0], draw: function (data, t, px) {
			var straight = part(t, 0), even = part(t, 1), joined = part(t, 2), o = untidy(data[0], 1 - straight, 1 - even), n = data[1], one = data[2];
			function faults(list, amount) {
				function p(i) { return [o.coords[i], o.coords[i + 1]]; }
				return faded(amount, list.map(function (end) { return line(p(end[0]), p(end[1]), "m-red-line") + dot(p(end[1]), 4 * px, "m-red"); }).join(""));
			}
			var on = points(n.commands, n.upright).on, foot = mix(on[n.foot[0]], on[n.foot[1]], 0.5);
			// The one path with its open corner still where the shoulder’s foot
			// is: the same drawing as the two paths, from which the corner
			// moves into place.
			var apart = one.upright.slice(), end = 2 * one.commands.slice(0, one.commands.lastIndexOf("C")).split("").reduce(function (k, c) { return k + { M: 1, L: 1, C: 3 }[c]; }, 0);
			var arch = curves(n.commands, n.upright).filter(function (c) { return c.to === n.foot[0]; })[0].points;
			arch.slice(2).concat(on[n.foot[1]]).forEach(function (v, i) { apart[end + i] = v; });
			return canvas(data[0], px, o.coords) + faults(o.tilted, 1 - straight) + faults(o.uneven, 1 - even) +
				done([o.top[0], o.top[1] - 22 * px], part(straight, 0.6) / 0.4, px) + done([o.corner[0] + 10 * px, o.corner[1] - 10 * px], part(even, 0.6) / 0.4, px) +
				moved(621, 0, 1, (joined > 0 ? canvas({ commands: one.commands, upright: mix(apart, one.upright, joined) }, px) : canvas(n, px)) + faded(1 - Math.min(1, 2 * joined), dot(foot, 20 * px, "m-red-line")) +
					done([foot[0] + 40 * px, foot[1]], part(joined, 0.6) / 0.4, px));
		} }),

		// 2. and 3.
		"flow-diagonals": bulk(["extras", "diagonal", "hinge"], "Tag Diagonals", function (glyph, i, amount, px) {
			var on = points(glyph.commands, glyph.upright).on;
			return canvas(glyph, px) + faded(amount, glyph.diagonals.map(function (d) { return diagonal(glyph, on, d, { hinge: false }, px * 0.8); }).join(""));
		}),
		"flow-anchors": bulk(["fixPoint", "curves", "noCurveCorrection"], "Link Anchors", function (glyph, i, amount, px) {
			// Each anchor above the topmost node, high enough for its link to show.
			var node = points(glyph.commands, glyph.upright).on.reduce(function (a, b) { return b[1] < a[1] ? b : a; }), anchor = [node[0], node[1] - 100];
			return canvas(glyph, px) + faded(amount, line(anchor, mix(anchor, node, amount), "m-link-dash") + dot(node, 8 * px, "m-link-halo")) +
				anchorMark(anchor, false, px) + faded(amount, anchorMark(anchor, true, px));
		}),

		// 4. What there is to correct. The other leg has been tagged already.
		"add-diagonal": step({ data: "diagonal", view: [244, -245, 640, 640], hold: [600, 100, 500, 2400, 0], draw: function (data, t, px, slim, frame) {
			var on = points(data.commands, data.upright).on, pair = legs(data), missing = pair[0], nodes = missing.side.concat(missing.other);
			var from = [-26, -545], to = [272, 45], drag = part(t, 1), hand = along([[104, 0], from, to, [344, 25]], t), set = after(t, 2);
			var corner = drag < 1 ? mix(from, to, drag) : to;
			return canvas(data, px) + diagonal(data, on, pair[1], {}, px) + (set ? diagonal(data, on, missing, {}, px) : nodes.filter(function (i) {
				return t > 1 && on[i][0] <= corner[0] && on[i][1] <= corner[1];
			}).map(function (i) { return chosen(on[i], px); }).join("")) + (drag > 0 && drag < 1 ? marquee(from, corner) : "") +
				keycap("D", frame, px, pressed(t, 2)) + pointer(hand, px, drag > 0 && drag < 1);
		} }),
		"anchor-edge": step({ data: "diagonal", view: [244, -245, 640, 640], hold: [600, 500, 2400, 0], draw: function (data, t, px, slim, frame) {
			var on = points(data.commands, data.upright).on, pair = legs(data), edge = mix(on[pair[0].anchored[0]], on[pair[0].anchored[1]], 0.5);
			return canvas(data, px) + diagonal(data, on, pair[1], {}, px) + diagonal(data, on, pair[0], { edge: t > 0.98 ? pair[0].anchored : null, anchored: after(t, 1) }, px) +
				keycap("A", frame, px, pressed(t, 1)) + pointer(along([[14, -90], edge, [edge[0] - 70, edge[1] + 90]], t), px, t > 0.94 && t < 1.06);
		} }),
		// A clicked corner gets a ring; its diagonal isn’t selected with it.
		"set-hinge": step({ data: "hinge", view: [260, -245, 660, 660], hold: [600, 500, 2400, 0], draw: function (data, t, px, slim, frame) {
			var on = points(data.commands, data.upright).on, d = data.diagonals[0], corner = on[d.hinge[0]];
			return canvas(data, px) + diagonal(data, on, d, { hinge: after(t, 1) }, px) + (t > 0.98 && !after(t, 1) ? dot(corner, 9 * px, "p-line") + dot(corner, 4 * px, "f-node") : "") +
				keycap("H", frame, px, pressed(t, 1)) + pointer(along([[corner[0] - 20, corner[1] + 190], corner, [corner[0] + 60, corner[1] + 90]], t), px, t > 0.94 && t < 1.06);
		} }),
		"add-extras": step({ data: "extras", view: [338, -345, 880, 860], hold: [600, 250, 500, 2400, 0], draw: function (data, t, px, slim, frame) {
			// Those at the crossbar of the left leg are still missing.
			var on = points(data.commands, data.upright).on, pair = legs(data), d = pair[0];
			var bar = d.extras.filter(function (i) { return on[i][1] > -300; }).sort(function (a, b) { return on[a][1] - on[b][1]; }), set = after(t, 2);
			var before = Object.assign({}, d, { extras: d.extras.filter(function (i) { return bar.indexOf(i) < 0; }) });
			return canvas(data, px) + diagonal(data, on, pair[1], {}, px) + diagonal(data, on, set ? d : before, { selected: true }, px) +
				(set ? "" : bar.map(function (i, k) { return t > 0.98 + k ? chosen(on[i], px) : ""; }).join("")) + keycap("E", frame, px, pressed(t, 2)) +
				pointer(along([[330, -60], on[bar[0]], on[bar[1]], [320, -70]], t), px, (t > 0.94 && t < 1.06) || (t > 1.94 && t < 2.06));
		} }),
		"remove-link": step({ data: "curves", view: [321, -430, 420], hold: [600, 500, 2200, 0], draw: function (data, t, px, slim, frame) {
			var node = points(data.commands, data.upright).on[data.linkedTo[0]], anchor = [421, -560], set = after(t, 1);
			return canvas(data, px) + (set ? "" : link(anchor, node, px)) + anchorMark(anchor, !set, px) + (t > 0.98 ? dot(anchor, 12 * px, "f-guide") : "") +
				keycap("⌫", frame, px, pressed(t, 1)) + pointer(along([[471, -400], anchor, [471, -470]], t), px, t > 0.94 && t < 1.06);
		} }),

		// 5. The tags in use.
		"use-fix-point": tagInUse("fixPoint", {
			view: [275, -335, 480], key: "F",
			goal: function (data) { return data.italics[10]; }, plain: function (data) { return data.italics[0]; },
			nodes: function (data) { return data.knobs.map(function (knob) { return knob.node; }); },
			mark: function (data, on, px) { return data.knobs.map(function (knob) { var p = on[knob.node]; return box(p[0] - 9 * px, p[1] - 9 * px, 18 * px, 18 * px, 0, "m-teal-line"); }).join(""); },
		}),
		"use-inktrap": tagInUse("inktrap", {
			view: [230, -375, 380], key: "I",
			goal: function (data) { return data.italics[1]; }, plain: function (data) { return data.italics[0]; },
			nodes: function (data) { return data.tagged; },
			mark: function (data, on, px) { return band(on[data.tagged[0]], on[data.tagged[1]], "purple"); },
		}),
		// Its handle is turned instead of a key pressed.
		"use-curve-flow": tagInUse("curveFlow", {
			view: [275, -335, 480], offset: 16,
			goal: function (data) { return FIGURES["curve-flow"].step(data, this.offset).italic; }, plain: function (data) { return FIGURES["curve-flow"].step(data, 0).italic; },
			mark: function (data, on, px) { return dot(on[data.tagged[0]], 4 * px, "m-teal f-rim"); },
			tagging: function (data, t, px, amount) {
				var now = FIGURES["curve-flow"].step(data, this.offset * part(t, 0)), corner = points(data.commands, data.upright).on[data.tagged[0]];
				var length = Math.hypot(now.tangent[0], now.tangent[1]) / 50 / px, handle = [corner[0] + now.tangent[0] / length, corner[1] + now.tangent[1] / length];
				return faded(amount, tag("path", { d: cubic(now.assumed), "class": "m-teal-dash" }) + line(corner, handle, "m-teal-thin") + diamond(now.extreme, 7 * px, "m-teal f-rim") +
					dot(handle, 6 * px, "m-teal f-rim") + pointer(handle, px, t > 0 && t < 1));
			},
		}),
		// One line is turned, and the other side’s turns with it. The italic
		// wears no mark: the dashed line shows what has changed.
		"use-spine": tagInUse("spine", {
			view: [252, -248, 620, 600], amount: 0,
			goal: function (data) { return FIGURES.spine.step(data, this.amount).italic; }, plain: function (data) { return FIGURES.spine.step(data, 100).italic; },
			mark: function () { return ""; },
			tagging: function (data, t, px, amount) {
				var now = mix(100, this.amount, part(t, 0)), step = FIGURES.spine.step(data, now), spine = data.spines[0];
				return faded(amount, FIGURES.spine.lines(data, now, px) + pointer(FIGURES.spine.ends(spine, step.lines[0], 50 * px)[1], px, t > 0 && t < 1));
			},
		}),
		// Angle 100 %, Position 50 %.
		"use-terminal": tagInUse("terminal", {
			view: [285, -250, 640, 580],
			goal: function (data) { return data.italics[4][2]; }, plain: function (data) { return data.italics[0][4]; },
			mark: function (data, on) { return FIGURES["terminal-settings"].terminals(on, data.cuts); },
		}),

		// 6. The filter opens beside “nova”; the angle is typed, then slider
		// after slider dragged up from 0. For the terminals it zooms in on the
		// top left of the a, for the diagonals on the v, and out again in the
		// end. Red: before the last one was – for the terminals, which grow over
		// it, with a line on top. The window has the sliders’ part only.
		"flow-parameters": step({
			data: "nova", view: [410, 172, 860, 402], slim: [147, 92, 326, 520],
			hold: [900, 300, 250, 900, 150, 900, 300, 900, 150, 900, 300, 1600, 2000, 0],
			draw: function (data, t, px, slim, frame) {
				var open = part(t, 0), slant = part(t, 2), scale = slim ? 0.138 : 0.225;
				// Curve, Position, Angle, Diagonal: each has a glide to get to it
				// and one to drag it, and four steps on the row of frames.
				var drags = [4, 6, 8, 10].map(function (from) { return part(t, from); }), x = 4 * drags.reduce(function (a, b) { return a + b; });
				var last = Math.max(0, Math.min(3, Math.floor((t - 3.5) / 2))), ghost = Math.min(1, drags[last] * 2) * (1 - Math.min(1, 2 * part(t, 5 + 2 * last)));
				var place = slim ? [147, 130 - 190 * open] : [410 - 167 * open, 232], typed = t < 2.25 ? "0°" : t < 2.5 ? "1" : t < 3 ? "12" : "12°";
				function knob(from, y, value) { return [from + (180 - from) * value, y]; }
				// In the window: the field, and each slider before and after
				var hand = along([[300, 330], [205, 58], [205, 58], [230, 82], knob(0, 122, 0), knob(0, 122, 0.7), knob(60, 200, 0), knob(60, 200, 0.5), knob(60, 170, 0), knob(60, 170, 0.4), knob(0, 250, 0), knob(0, 250, 0.8), [226, 272]], t);
				var held = (t > 0.96 && t < 1.1) || drags.some(function (drag) { return drag > 0 && drag < 1; });
				// What the window leaves free. The letters go on behind it, but
				// don’t come out on its other side.
				var area = slim ? [frame[0], frame[1], frame[2], -20] : [frame[0], frame[1], 506, frame[3]], camera = [place[0], place[1], scale * (slim ? 1 : 1.3 - 0.3 * open)];
				if (t > 5) {
					var whole = camera, terminal = closeUp(data, "a", [0.2, 0.75], [260, 265], area), v = closeUp(data, "v", [0.5, 0.5], [780, 560], area);
					camera = t < 9 ? travelled(whole, terminal, part(t, 5)) : t < 11 ? travelled(terminal, v, part(t, 9)) : travelled(v, whole, part(t, 11));
				}
				var close = part(t, 5) * (1 - part(t, 11));
				return '<clipPath id="nova-area' + (slim ? "-slim" : "") + '">' + tag("rect", { x: frame[0], y: frame[1], width: (slim ? frame[2] : 800) - frame[0], height: (slim ? -20 : frame[3]) - frame[1] }) + '</clipPath><g clip-path="url(#nova-area' + (slim ? "-slim" : "") + ')">' +
					moved(camera[0], camera[1], camera[2], nova(data, slant, x, 4 * last, ghost, last < 3 ? ghost * close : 0, last < 3 ? "" : "v")) + "</g>" +
					faded(open, moved(slim ? 24 : 530, (slim ? -20 : 0) + 30 * (1 - open), 1,
						box(-24, 0, 294, 344, 16, "b-face p-line") + words([123, 22], "Italify", "w-dim", "middle") +
						words([0, 60], "Angle") + WIRE.reset(150, 55.5) + (t > 0.98 && t < 3.5 ? box(167, 44, 52, 22, 5, "m-blue-line") : "") + WIRE.field(167, 44, 52, typed) + WIRE.lock(238, 54) + WIRE.rule(84) +
						words([0, 106], "Curve correction") + WIRE.slider(0, 122, 70 * drags[0]) +
						words([0, 152], "Keep terminals") + words([0, 174], "Angle", "w-dim") + WIRE.slider(60, 170, 40 * drags[2]) + words([0, 204], "Position", "w-dim") + WIRE.slider(60, 200, 50 * drags[1]) +
						words([0, 234], "Diagonal correction") + WIRE.slider(0, 250, 80 * drags[3]) + WIRE.rule(276) +
						WIRE.buttons(246, 300, [{ width: 66, content: "Cancel" }, { width: 66, content: "Apply", look: "main" }]).drawing + pointer(hand, px, held)));
			},
		}),

		// 8. One source that every master reads; or a copy for each of them.
		// The edge is anchored, and that very moment on its way to the others.
		"flow-link": step({ data: [], view: [150, 128, 316, 256], hold: [700, 250, 2600, 0], draw: function (data, t, px) {
			var linked = part(t, 0), sent = part(t, 1.1) / 0.9;
			return WIRES.map(function (w) { return line(w[0], mix(w[0], w[1], linked), "m-link-dash") + (sent > 0 && t < 1.99 ? dot(mix(w[0], w[1], sent), 4, "m-pink") : ""); }).join("") +
				master(16, 73, 110, 100, 1, sent > 0, px) + MASTERS.map(function (m) { return master(m[0], m[1], m[2], m[3], 0.55 * part(linked, 0.5) * 2, sent > 0.97, px); }).join("") +
				pointer(along([[96, 236], EDGE, [70, 205]], t), px, t > 0.94 && t < 1.2);
		} }),
		// What is anchored afterwards stays in the source.
		"flow-propagate": step({ data: [], view: [150, 128, 316, 256], hold: [700, 700, 150, 2400, 0], draw: function (data, t, px) {
			// The lines shoot across at an even speed, their ends after their
			// tips, and the tags land.
			var shot = steady(part(t, 0)), tip = Math.min(1, shot / 0.6), end = part(shot, 0.35) / 0.65, landed = part(shot, 0.6) / 0.4;
			return (shot > 0 && shot < 1 ? WIRES.map(function (w) { return line(mix(w[0], w[1], end), mix(w[0], w[1], tip), "m-link-line"); }).join("") : "") + master(16, 73, 110, 100, 1, t > 2.15, px) +
				MASTERS.map(function (m) { return master(m[0], m[1], m[2], m[3], landed, false, px); }).join("") +
				pointer(along([[96, 236], [96, 236], EDGE, [70, 205]], t), px, t > 1.94 && t < 2.2);
		} }),

		// A layer that reads its diagonals from Regular, greyed as in the tagger.
		// The right-click menu unlinks them, after a question; then they are
		// its own, and an edge gets anchored here only.
		"flow-unlink": step({ data: [], view: [320, 134, 660, 275], slim: [178, 113, 356, 223], hold: [900, 300, 300, 600, 250, 2600, 0], draw: function (data, t, px, slim, frame) {
			var from = slim ? [12, 44, 96] : [60, 59, 130], to = slim ? [166, 6, 180] : [300, 14, 214], s = to[2] / 760, own = part(t, 3.05) / 0.95 > 0 ? Math.min(1, (t - 3.05) / 0.3) : 0;
			// Where it is right-clicked, the item, the button, and halfway along the left edge.
			var spot = slim ? [212, 92] : [462, 128], item = [spot[0] + 74, spot[1] + 42];
			// The question grows with its text, and stays inside the pane.
			var buttons = [{ width: 70, content: "Cancel" }, { width: 66, content: "Unlink", look: t > 2.96 ? "down" : "main" }], size = Math.max(252, WIRE.buttons(0, 0, buttons, 8).width + 32);
			var title = wrapped("Unlink the diagonals from Regular?", size - 24, 13, true), body = wrapped("Changes in Regular will no longer be applied in this layer.", size - 32, 12), more = 17 * (title.length - 1) + 16 * (body.length - 2);
			var ask = [Math.min(slim ? 96 : 272, frame[2] - 8 - size), (slim ? 34 : 56) - more / 2], unlink = [ask[0] + size - 46, ask[1] + more + 106];
			var v = points(vee(165).commands, vee(165).upright).on, edge = mix(v[5], v[6], 0.5);
			edge = [to[0] + to[2] / 2 + (edge[0] - 270) * s, to[1] + to[2] / 2 + (edge[1] + 248) * s];
			function layer(left) { return master(to[0], to[1], to[2], 165, 1, false, px, left); }
			return faded(1 - own, line([from[0] + from[2], to[1] + to[2] / 2], [to[0], to[1] + to[2] / 2], "m-link-dash")) +
				master(from[0], from[1], from[2], 100, 1, false, px) + words([from[0] + from[2] / 2, from[1] + from[2] + 20], "Regular", "w-dim", "middle") +
				'<g class="m-linked">' + layer() + "</g>" + (own ? faded(own, layer({ edge: t > 3.98 ? [5, 6] : null, anchored: after(t, 4) })) : "") +
				words([to[0] + to[2] / 2, to[1] + to[2] + 20], "Bold", "", "middle") +
				(t > 1.02 && t < 2.02 ? menu(spot[0], spot[1], 140, ["#Source: Regular", "✓Diagonals", 84, 62], t > 1.7 ? 1 : -1) : "") +
				(t >= 2.02 && t < 3.04 ? box(ask[0], ask[1], size, 128 + more, 12, "b-face p-line") +
					title.map(function (line, i) { return words([ask[0] + 16, ask[1] + 27 + 17 * i], line, "w-strong"); }).join("") +
					body.map(function (line, i) { return words([ask[0] + 16, ask[1] + 33 + 17 * title.length + 16 * i], line, "", "start", 12); }).join("") +
					WIRE.buttons(ask[0] + size - 16, ask[1] + 92 + more, buttons, 8).drawing : "") +
				faded(own, keycap("A", frame, px, pressed(t, 4))) +
				pointer(along([[to[0] + 14, to[1] + to[2] - 14], spot, item, unlink, edge, [edge[0] - 26, edge[1] + 60]], t), px, [1, 2, 3, 4].some(function (stop) { return Math.abs(t - stop) < 0.05; }));
		} }),

		// 9. The activated original is copied, changes places with its copy and
		// becomes the italic.
		"flow-duplicate": step({ data: "nova", view: [310, 95, 660, 220], slim: [145, 200, 320, 420], hold: [900, 500, 500, 2600, 0], draw: function (data, t, px, slim) {
			var out = part(t, 0), swap = part(t, 1), slant = part(t, 2), named = slant > 0.5;
			function card(place, slant, name, active) {
				return moved(slim ? 0 : 330 * place, slim ? 210 * place : 0, 1, box(0, 0, 290, 190, 14, "b-face p-line") + moved(145, 122, 0.115, nova(data, slant, CORRECTED, 0, 0)) +
					words([18, 170], name, "w-strong") + (active ? words([246, 170], "Activated", "w-dim", "end") + done([264, 165.5], 1, 1) : words([272, 170], "Not activated", "w-dim", "end")));
			}
			return faded(Math.min(1, out * 2), card(out - swap, 0, named ? "Regular" : "Regular copy", false)) +
				card(swap, slant, named ? "Regular Italic, 12°" : "Regular", true);
		} }),

		// 10. In the master itself, or only in the exported font.
		"flow-apply": step({ data: "nova", view: [150, 120, 320, 256], hold: [900, 200, 2600, 0], draw: function (data, t, px) {
			var slant = part(t, 1);
			return box(8, 14, 284, 150, 14, "b-face p-line") + moved(150, 122, 0.118, nova(data, slant, CORRECTED, 0, 0)) +
				words([24, 200], after(t, 1) ? "Regular Italic" : "Regular", "w-dim") + WIRE.buttons(292, 185, [{ width: 74, content: "Apply", look: t > 0.96 && t < 1.15 ? "down" : "main" }]).drawing + pointer(along([[180, 226], [262, 198], [280, 222]], t), px, t > 0.94 && t < 1.15);
		} }),
		"flow-export": step({ data: "nova", view: [150, 128, 320, 256], hold: [900, 2600, 0], draw: function (data, t, px) {
			var out = part(t, 0);
			function sheet(x, y, slant, name, cls) {
				return moved(x, y, 1, tag("path", { d: "M12 0H108L132 24V88a12 12 0 0 1 -12 12H12a12 12 0 0 1 -12 -12V12a12 12 0 0 1 12 -12Z", "class": "b-face p-line" }) + tag("path", { d: "M108 0V24H132", "class": "p-line" }) +
					moved(66, 68, 0.054, nova(data, slant, CORRECTED, 0, 0)) + words([66, 118], name, cls, "middle"));
			}
			return sheet(10, 8, 0, "Regular.glyphs", "") +
				faded(out, tag("path", { d: "M76 140V168Q76 176 84 176H142M134 168L142 176L134 184", "class": "m-blue-line" }) + sheet(158, 126 - 20 * (1 - out), 1, "Italic.otf", "w-strong"));
		} }),
	});

	/* ---- Tested on real fonts -------------------------------------------
	   The overview page’s demos: outlines from real fonts, slanted and
	   corrected. figures/demos.json holds them ready-made – they are not
	   from Figures.glyphs –, a second version where there is an `option`.
	   With `setting`, a checkbox of the filter, the two are that off and on
	   instead of slanted and corrected; with `styles` they are two styles,
	   and there is nothing to set. */

	function demo(id, how) {
		how = how || {};
		var switched = how.setting || how.styles;
		var amount = how.styles ? { id: "amount", hidden: true, at: 1 } :
			how.setting ? { id: "amount", check: true, label: how.setting, at: 1 } :
			{ id: "amount", label: "Correction", min: 0, max: 100, step: 1, at: 100, format: percent };
		return {
			data: "demos", panes: [{ kind: "result" }],
			controls: (how.option ? [{ id: "option", check: true, corner: true, label: how.option, at: 0 }] : []).concat(amount),
			tour: [{ amount: 0 }, { amount: amount.at }],
			// All frames fit, so that every glyph fills its pane.
			views: function (data) {
				var x = [], y = [];
				data[id].forEach(function (version) {
					version.italics.forEach(function (c) { c.forEach(function (v, i) { (i % 2 ? y : x).push(v); }); });
				});
				function span(list) { var a = Math.min.apply(null, list), b = Math.max.apply(null, list); return { middle: (a + b) / 2, size: b - a }; }
				var w = span(x), h = span(y);
				return [[w.middle, h.middle, 1.24 * w.size, 1.3 * h.size]];
			},
			result: function (data, s, px) {
				var glyph = data[id][s.option > 0.5 ? 1 : 0], coords = at(glyph.italics, s.amount / amount.at);
				return tag("path", { d: pathData(glyph.commands, coords), "class": "f-result-fill" }) +
					(switched ? "" : tag("path", { d: pathData(glyph.commands, glyph.italics[0]), "class": "f-compare" })) +
					canvas({ commands: glyph.commands, upright: coords }, px);
			},
		};
	}
	["diagonal", "sweep", "inflect", "sinhala", "contrast", "implicit"].forEach(function (id) { FIGURES["demo-" + id] = demo(id); });
	FIGURES["demo-overlap"] = demo("overlap", { option: "Remove overlap" });
	FIGURES["demo-quadratic"] = demo("quadratic", { option: "Quadratic" });
	FIGURES["demo-extremes"] = demo("extremes", { setting: "Keep nodes on extremes" });
	FIGURES["demo-retal"] = demo("retal", { styles: true }); // italic, retalic

	/* ---- A figure on the page ------------------------------------------ */

	var MOVE = 900, HOLD = 1500;
	function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
	// Undoes it, for what should move at an even speed.
	function steady(t) { return t < 0.5 ? Math.cbrt(t / 4) : 1 - Math.cbrt(2 * (1 - t)) / 2; }

	var PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>';
	var PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5.5h3.4v13H7zM13.6 5.5H17v13h-3.4z"/></svg>';

	// A data file, fetched once per page however many figures use it.
	var loaded = {};
	function load(name) {
		return loaded[name] || (loaded[name] = fetch(BASE + name + ".json", { cache: "no-cache" }).then(function (response) {
			if (!response.ok) throw new Error(response.status + " " + response.url);
			return response.json();
		}));
	}

	function initFigure(root) {
		var def = FIGURES[root.dataset.figure];
		if (!def || root.dataset.ready) return;
		root.dataset.ready = "true";
		var names = [].concat(def.data);
		Promise.all([Promise.all(names.map(load)), measurable]).then(function (ready) { build(root, def, Array.isArray(def.data) ? ready[0] : ready[0][0]); })
			.catch(function (error) { console.error("italify-figures:", error); root.classList.add("fig-failed"); });
	}

	function build(root, def, data) {
		/* What is drawn, and where a running glide is heading – a keycap goes
		   by the latter, so it answers at once. */
		var state = {}, aim = {}, settings = typeof def.controls === "function" ? def.controls(data) : def.controls;
		var views = typeof def.views === "function" ? def.views(data) : def.views;
		settings.forEach(function (c) { state[c.id] = aim[c.id] = c.at; });

		var labels = def.labels || ["In the tagger", "After Italify"];
		var specs = def.panes || [{ kind: "canvas", label: labels[0] }, { kind: "result", label: labels[1] }];
		var caption = root.querySelector("figcaption");
		root.querySelector(".fig-panes").dataset.count = specs.length;
		// The shape of a pane where there is room, as in styles.css.
		var usual = root.closest(".showcase") ? 1.3 : specs.length > 2 ? 1 : 1.25;
		var panes = specs.map(function (spec, i) {
			var pane = document.createElement("div");
			pane.className = "fig-pane fig-pane-" + spec.kind;
			pane.innerHTML = (spec.label ? '<span class="fig-pane-label">' + localized(spec.label) + "</span>" : "") + '<svg role="img"></svg>';
			pane.querySelector("svg").setAttribute("aria-label", localized(spec.label || "") || root.dataset.alt || (caption ? caption.textContent : ""));
			root.querySelector(".fig-panes").appendChild(pane);
			return { kind: spec.kind, svg: pane.querySelector("svg"), view: views[i] };
		});

		function paint() {
			panes.forEach(function (pane) {
				var w = pane.svg.clientWidth, h = pane.svg.clientHeight;
				if (!w || !h) return;
				var slim = !!def.slim && w < 520, view = slim ? def.slim : pane.view;
				var width = Math.max(view[2], (view[3] || 0) * w / h), height = width * h / w;
				// A view without a height is a close-up. In a flatter pane, on a
				// phone, it loses its lower part: what matters is at the top.
				var left = view[0] - width / 2, top = view[1] - Math.max(height, view[3] ? 0 : width / usual) / 2;
				pane.svg.setAttribute("viewBox", [left, top, width, height].map(n).join(" "));
				pane.svg.innerHTML = def[pane.kind](data, state, width / w, slim, [left, top, left + width, top + height]);
			});
		}

		/* Controls: a keycap for what a key switches, a slider for an
		   amount – both, where the key sets the full amount. */
		var controls = root.querySelector(".fig-controls");
		var syncs = [];
		settings.forEach(function (c) {
			if (c.hidden) return;
			var row = document.createElement("div");
			row.className = "fig-control";
			var full = c.max === undefined ? 1 : c.max;
			if (c.key && c.key.length > 1) row.classList.add("fig-control-wide-key");
			if (!c.label) row.classList.add("fig-control-bare");
			if (c.check) {
				var check = document.createElement("input");
				check.type = "checkbox";
				check.className = "fig-check";
				check.id = "fig-" + root.dataset.figure + "-" + c.id;
				check.addEventListener("change", function () {
					// One in the corner changes what is shown, not the setting
					// that is playing.
					var goOn = c.corner && playing;
					pause();
					var target = {};
					target[c.id] = check.checked ? 1 : 0;
					if (goOn) { state[c.id] = aim[c.id] = target[c.id]; update(); play(); }
					else glide(target);
				});
				syncs.push(function () { check.checked = aim[c.id] > 0; });
				row.appendChild(check);
			}
			if (c.key) {
				var key = document.createElement("button");
				key.type = "button";
				key.className = "fig-key";
				key.textContent = localized(c.key);
				key.setAttribute("aria-label", localized(c.label || c.key));
				key.addEventListener("click", function () {
					pause();
					var target = {};
					target[c.id] = aim[c.id] > 0 ? 0 : full;
					glide(target);
				});
				syncs.push(function () { key.setAttribute("aria-pressed", aim[c.id] > 0 ? "true" : "false"); });
				row.appendChild(key);
			}
			var label = document.createElement("label");
			label.textContent = localized(c.label || "");
			if (c.check) label.htmlFor = check.id;
			if (c.label) row.appendChild(label);
			if (c.max !== undefined) {
				var slider = document.createElement("input");
				slider.type = "range";
				slider.className = "hero-slider";
				slider.min = c.min; slider.max = c.max; slider.step = c.step;
				slider.id = "fig-" + root.dataset.figure + "-" + c.id;
				label.htmlFor = slider.id;
				slider.addEventListener("input", function () {
					pause();
					state[c.id] = aim[c.id] = Number(slider.value);
					update();
				});
				var value = document.createElement("output");
				value.className = "fig-value";
				syncs.push(function () {
					slider.value = state[c.id];
					value.textContent = c.format(state[c.id]);
				});
				row.append(slider, value);
			}
			if (c.corner) row.classList.add("fig-control-corner");
			(c.corner ? root.querySelector(".fig-panes") : controls).appendChild(row);
		});
		var toggle = document.createElement("button");
		toggle.type = "button";
		toggle.className = "fig-play";
		toggle.addEventListener("click", function () { if (playing) pause(); else play(); });
		root.classList.toggle("fig-untitled", settings.every(function (c) { return c.hidden; }));
		if (def.tour.length) controls.appendChild(toggle);
		else controls.remove();

		function update() {
			syncs.forEach(function (sync) { sync(); });
			paint();
		}

		/* Playing: glide to the tour’s next stop, hold, go on. */
		var playing = false, visible = false, stop = 0, raf = 0, timer = 0;
		function glide(target, done) {
			cancelAnimationFrame(raf);
			var from = Object.assign({}, state), begun = null;
			// With whatever a glide cut short was still heading for.
			target = Object.assign({}, Object.assign(aim, target));
			syncs.forEach(function (sync) { sync(); });
			function land() {
				Object.assign(state, target);
				update();
				if (done) done();
			}
			if (reducedMotion) { land(); return; }
			raf = requestAnimationFrame(function step(now) {
				if (begun === null) begun = now;
				var t = (now - begun) / MOVE;
				if (t >= 1) { land(); return; }
				Object.keys(target).forEach(function (id) { state[id] = mix(from[id], target[id], ease(t)); });
				update();
				raf = requestAnimationFrame(step);
			});
		}
		function next() {
			var here = stop;
			var holds = def.relay && sideBySide() ? def.relay : def.hold;
			function then() { timer = setTimeout(next, holds ? holds[here] : HOLD); }
			stop = (stop + 1) % def.tour.length;
			// A gesture starts over at once instead of running backwards.
			if (def.gesture && here === 0) { Object.assign(state, def.tour[0]); update(); then(); return; }
			glide(def.tour[here], then);
		}
		function sideBySide() {
			var item = root.parentNode, other = item.nextElementSibling || item.previousElementSibling;
			return !!other && other.offsetTop === item.offsetTop;
		}
		function halt() { cancelAnimationFrame(raf); clearTimeout(timer); }
		function setPlaying(on) {
			playing = on;
			toggle.innerHTML = on ? PAUSE : PLAY;
			toggle.setAttribute("aria-label", localized(on ? "Pause" : "Play"));
		}
		function pause() { halt(); setPlaying(false); }
		function play() { halt(); setPlaying(true); next(); }

		setPlaying(!reducedMotion);
		// Standing still, a gesture shows the hand halfway.
		if (def.gesture && reducedMotion) state.t = def.still || 1.6;
		update();
		new ResizeObserver(paint).observe(root);
		if (!def.tour.length) return;
		// It plays while it is in view – in a carousel, while its turn lasts.
		var inView = false;
		function look() {
			var now = inView && !root.closest("[inert]");
			if (now === visible) return;
			visible = now;
			halt();
			// In a showcase, an action is shown from its beginning.
			if (visible && playing && root.closest(".showcase")) { stop = 0; Object.assign(state, aim, def.tour[0]); update(); }
			if (visible && playing) timer = setTimeout(next, def.gesture ? 0 : HOLD);
		}
		root.addEventListener("italify:turn", look);
		new IntersectionObserver(function (entries) {
			inView = entries[entries.length - 1].isIntersecting;
			look();
		}, { threshold: 0.4 }).observe(root);
	}

	/* ---- Windows to explore ---------------------------------------------
	   A wireframe whose parts explain themselves: pointing at one fades the
	   others and shows its text, which is in the page. `parts` are rows,
	   from one height to the next, `to` where one isn’t as wide as the
	   window. */

	var WINDOWS = {
		"filter-window": {
			size: [-24, 0, 294, 524],
			frame: function () {
				return box(-24, 0, 294, 524, 16, "b-face p-line") + words([123, 22], "Italify", "w-dim", "middle");
			},
			parts: {
				angle: { rows: [36, 72], draw: function () { return words([0, 60], "Angle") + WIRE.reset(150, 55.5) + WIRE.field(167, 44, 52, "10°") + WIRE.lock(238, 54); } },
				"generate-from": { rows: [72, 108], draw: function () { return WIRE.check(88, false, "Generate from") + WIRE.popup(130, 73, 116, "Regular", true); } },
				"save-for": { rows: [108, 188], draw: function () {
					return words([0, 134], "Using <tspan>Font</tspan> parameters.") + WIRE.more(238, 129) + WIRE.scope(149, "Font", "dim");
				} },
				"curve-correction": { rows: [188, 244], draw: function () { return words([0, 212], "Curve correction") + WIRE.slider(0, 230, 70); } },
				"keep-terminals": { rows: [244, 324], draw: function () {
					return words([0, 260], "Keep terminals") + words([0, 282], "Angle", "w-dim") + WIRE.slider(60, 278, 50) + words([0, 312], "Position", "w-dim") + WIRE.slider(60, 308, 100);
				} },
				"diagonal-correction": { rows: [324, 374], draw: function () { return words([0, 342], "Diagonal correction") + WIRE.slider(0, 360, 85); } },
				"stem-compensation": { rows: [374, 432], draw: function () { return words([0, 390], "Stem compensation") + WIRE.slider(0, 408, 0); } },
				"keep-extremes": { rows: [432, 472], draw: function () { return WIRE.check(457, true, "Keep nodes on extremes"); } },
				menu: { rows: [472, 524], to: 60, draw: function () { return WIRE.more(7.5, 493); } },
				"": { rows: [472, 524], draw: function () { return WIRE.rule(108) + WIRE.rule(188) + WIRE.rule(432) + WIRE.buttons(246, 482, [{ width: 66, content: "Cancel" }, { width: 66, content: "Apply", look: "main" }]).drawing; } },
			},
		},
	};

	function initExplore(root) {
		var def = WINDOWS[root.dataset.explore];
		if (!def || root.dataset.ready) return;
		root.dataset.ready = "true";
		var size = def.size, notes = {}, parts = {};
		root.querySelectorAll(".explore-note").forEach(function (note) { notes[note.dataset.part] = note; });
		root.querySelector(".explore-window").innerHTML = '<svg viewBox="' + [size[0] - 2, size[1] - 2, size[2] + 4, size[3] + 4].join(" ") + '" role="group">' + def.frame() +
			Object.keys(def.parts).map(function (id) {
				var p = def.parts[id], note = notes[id];
				return '<g class="explore-part"' + (note ? ' data-part="' + id + '" tabindex="0" role="button" aria-describedby="' + note.id + '" aria-label="' + note.querySelector(".explore-title").textContent + '"' : "") + ">" +
					(note ? tag("rect", { x: size[0] + 4, y: p.rows[0], width: (p.to === undefined ? size[0] + size[2] : p.to) - size[0] - 8, height: p.rows[1] - p.rows[0], rx: 8, "class": "explore-hit" }) : "") + p.draw() + "</g>";
			}).join("") + "</svg>";
		var svg = root.querySelector("svg"), column = root.querySelector(".explore-notes"), hint = root.querySelector(".explore-hint");
		svg.querySelectorAll("[data-part]").forEach(function (g) { parts[g.dataset.part] = g; });

		var shown = null, timer = 0;
		function show(id) {
			clearTimeout(timer);
			if (id === shown) return;
			shown = id;
			root.classList.toggle("is-exploring", !!id);
			if (hint) hint.hidden = !!id;
			Object.keys(notes).forEach(function (key) {
				notes[key].hidden = key !== id;
				if (parts[key]) parts[key].classList.toggle("is-active", key === id);
			});
			if (!id) return;
			// Level with its part, so that the pointer gets to the link
			// without crossing another one.
			var rows = def.parts[id].rows, middle = ((rows[0] + rows[1]) / 2 - size[1] + 2) / (size[3] + 4) * svg.clientHeight;
			notes[id].style.top = Math.round(Math.max(0, Math.min(column.clientHeight - notes[id].offsetHeight, middle - notes[id].offsetHeight / 2))) + "px";
		}
		function hide(delay) { clearTimeout(timer); timer = setTimeout(function () { show(null); }, delay); }
		function partOf(target) { var g = target.closest && target.closest("[data-part]"); return g ? g.dataset.part : null; }

		// The mouse: whatever it is over. On its way to the text it may
		// cross the gap.
		root.addEventListener("pointerover", function (event) {
			if (event.pointerType !== "mouse") return;
			var id = partOf(event.target);
			if (id) show(id);
			else hide(400);
		});
		root.addEventListener("pointerleave", function (event) { if (event.pointerType === "mouse") hide(150); });

		// Touch: a tap shows, another one hides.
		var before = null;
		svg.addEventListener("pointerdown", function () { before = shown; });
		svg.addEventListener("click", function (event) {
			if (event.pointerType === "mouse") return;
			var id = partOf(event.target);
			show(id === before ? null : id);
			if (!shown) return;
			// On a phone the text is a card over the window’s lower end.
			var part = parts[shown].getBoundingClientRect(), note = notes[shown].getBoundingClientRect(), hidden = part.bottom + 12 - note.top;
			if (hidden > 0 && note.left < part.right && note.right > part.left) window.scrollBy({ top: hidden, behavior: reducedMotion ? "auto" : "smooth" });
		});
		document.addEventListener("pointerdown", function (event) {
			if (event.pointerType !== "mouse" && !root.contains(event.target)) show(null);
		});

		// The keyboard: Tab goes from part to part, Return to the link.
		root.addEventListener("focusin", function (event) { var id = partOf(event.target); if (id) show(id); });
		root.addEventListener("focusout", function (event) { if (!root.contains(event.relatedTarget)) hide(150); });
		root.addEventListener("keydown", function (event) {
			var id = partOf(event.target), inNote = event.target.closest(".explore-note"), target = id && notes[id].querySelector(".explore-more a");
			if (event.key === "Escape") { if (inNote) parts[id].focus(); else show(null); }
			else if (inNote && event.key === "Tab") { parts[id].focus(); if (event.shiftKey) event.preventDefault(); }
			else if (!inNote && target && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); target.focus(); }
		});
	}

	/* ---- Showcase --------------------------------------------------------
	   A list of actions, and beside it the figure of the one pointed at. A
	   click follows its link; a tap shows it, and the link below the figure
	   leads on. Figures out of sight don’t play (see `look`). */

	function initShowcase(root) {
		if (root.dataset.ready) return;
		root.dataset.ready = "true";
		var items = Array.from(root.querySelectorAll(".showcase-item")), views = Array.from(root.querySelectorAll(".showcase-view"));
		function show(item) {
			items.forEach(function (other, i) {
				other.classList.toggle("is-active", other === item);
				views[i].classList.toggle("is-active", other === item);
			});
		}
		items.forEach(function (item) {
			var touched = false;
			item.addEventListener("pointerenter", function (event) { if (event.pointerType === "mouse") show(item); });
			item.addEventListener("pointerdown", function (event) { touched = event.pointerType !== "mouse"; });
			item.addEventListener("focusin", function () { show(item); });
			item.addEventListener("click", function (event) {
				show(item);
				if (touched) event.preventDefault();
				touched = false;
			});
		});
	}

	/* ---- Carousel --------------------------------------------------------
	   One item in the middle, the others faded, and no end: the items stand
	   in a row that scrolls by itself, and whenever it comes to rest they
	   are put in a new order (CSS `order`), the current one in the middle
	   of the row again. Everything stays where it is on the screen, and
	   since no item is copied, each keeps its state. */

	function initCarousel(root) {
		if (root.dataset.ready) return;
		root.dataset.ready = "true";
		var track = root.querySelector(".carousel-track"), items = Array.from(track.children);
		var count = items.length, middle = Math.floor(count / 2);
		var first = 0; // the item in the middle of the row
		var current = -1, nearest = -1, aim = 0, raf = 0, timer = 0, touching = false, width = 0;

		function wrap(i) { return ((i % count) + count) % count; }
		function place(i) { return wrap(i - first + middle); }
		function itemAt(place) { return wrap(place - middle + first); }
		function measure() { width = items[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap); }
		function position() { return track.scrollLeft / width; }

		function arrange(i, rest) {
			first = i;
			items.forEach(function (item, k) { item.style.order = place(k); });
			track.scrollLeft = (middle + rest) * width;
		}
		// The row in a new order around what is nearest to the middle.
		function recentre() {
			var at = position(), near = Math.max(0, Math.min(count - 1, Math.round(at)));
			if (near !== middle) arrange(itemAt(near), at - near);
		}
		function paint() {
			var at = position(), near = itemAt(Math.max(0, Math.min(count - 1, Math.round(at))));
			items.forEach(function (item, k) { item.style.opacity = n(1 - 0.78 * Math.min(1, Math.abs(place(k) - at))); });
			if (near === nearest) return;
			nearest = near;
			marks.forEach(function (dot, k) { if (k === near) dot.setAttribute("aria-current", "true"); else dot.removeAttribute("aria-current"); });
		}
		// At rest: only the item in the middle can be used, and plays.
		function settle() {
			recentre();
			paint();
			aim = nearest;
			if (current === nearest) return;
			current = nearest;
			items.forEach(function (item, k) {
				item.inert = k !== current;
				item.querySelectorAll(".fig").forEach(function (fig) { fig.dispatchEvent(new Event("italify:turn")); });
			});
		}
		function travel(i, forward) {
			cancelAnimationFrame(raf);
			clearTimeout(timer);
			track.style.scrollSnapType = "none";
			recentre();
			aim = wrap(i);
			var from = position(), to = place(aim), begun = null;
			// Several quick clicks may lead further than half the way round.
			if (forward && (to - from) * forward < 0) to += forward * count;
			to = Math.max(0, Math.min(count - 1, to));
			function land() {
				raf = 0;
				track.scrollLeft = to * width;
				settle();
				track.style.scrollSnapType = "";
			}
			if (reducedMotion) { land(); return; }
			raf = requestAnimationFrame(function step(now) {
				if (begun === null) begun = now;
				var t = Math.min(1, (now - begun) / 520);
				track.scrollLeft = mix(from, to, 1 - Math.pow(1 - t, 3)) * width;
				paint();
				if (t < 1) raf = requestAnimationFrame(step); else land();
			});
		}

		var nav = document.createElement("div"), dots = document.createElement("div");
		nav.className = "carousel-nav";
		dots.className = "carousel-dots";
		function arrow(label, d, by) {
			var button = document.createElement("button");
			button.type = "button";
			button.className = "carousel-arrow";
			button.setAttribute("aria-label", label);
			button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
			button.addEventListener("click", function () { travel(aim + by, by); });
			return button;
		}
		var marks = items.map(function (item, i) {
			var dot = document.createElement("button");
			dot.type = "button";
			dot.className = "carousel-dot";
			dot.setAttribute("aria-label", item.querySelector("h3").textContent);
			dot.addEventListener("click", function () { travel(i); });
			dots.appendChild(dot);
			return dot;
		});
		nav.append(arrow("Previous", "M14.5 6L8.5 12L14.5 18", -1), dots, arrow("Next", "M9.5 6L15.5 12L9.5 18", 1));
		root.appendChild(nav);

		// A click on a faded item brings it to the middle. (They are inert,
		// so it arrives at the track.)
		function placeUnder(event) {
			var box = track.getBoundingClientRect(), off = (event.clientX - (box.left + box.right) / 2) / width;
			return Math.round(off);
		}
		var pressed = 0;
		track.addEventListener("pointerdown", function (event) { pressed = placeUnder(event); });
		track.addEventListener("click", function (event) {
			var off = placeUnder(event);
			if (event.target === track && off && off === pressed) travel(itemAt(Math.round(position())) + off, Math.sign(off));
		});

		// Swiping and scrolling sideways: wait until it is over.
		function wait() {
			clearTimeout(timer);
			timer = setTimeout(function () { if (!raf && !touching) settle(); }, 140);
		}
		track.addEventListener("scroll", function () { if (!raf) { paint(); wait(); } }, { passive: true });
		track.addEventListener("touchstart", function () {
			touching = true;
			if (raf) { cancelAnimationFrame(raf); raf = 0; track.style.scrollSnapType = ""; }
		}, { passive: true });
		["touchend", "touchcancel"].forEach(function (type) { track.addEventListener(type, function () { touching = false; wait(); }, { passive: true }); });

		new ResizeObserver(function () {
			var before = width;
			measure();
			root.style.setProperty("--picture", items[0].querySelector(".fig").offsetHeight + "px");
			if (width === before) return;
			cancelAnimationFrame(raf);
			raf = 0;
			track.style.scrollSnapType = "";
			arrange(current < 0 ? 0 : current, 0);
			settle();
		}).observe(root);
	}

	/* ---- Boot ------------------------------------------------------------ */

	function init() {
		document.querySelectorAll("[data-icon]").forEach(function (el) { el.innerHTML = icon(el.dataset.icon); });
		document.querySelectorAll(".fig[data-figure]").forEach(initFigure);
		measurable.then(function () { document.querySelectorAll(".explore[data-explore]").forEach(initExplore); });
		document.querySelectorAll(".showcase").forEach(initShowcase);
		document.querySelectorAll(".carousel").forEach(initCarousel);
	}

	if (window.__italifyContentRendered) init();
	document.addEventListener("italify:rendered", init);
})();
