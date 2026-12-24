/* Italify docs – the overview page’s hero.
   The word, slanted and corrected, with its slant switch, correction
   slider and node toggle. The two outlines are point-compatible (same
   font, same structure), which is what Italify guarantees, so a frame only
   lerps numbers. Colours come from CSS classes, so the theme toggle
   restyles it with no JS involvement.

   The demos below the hero (“Tested on real fonts”) are figures like the
   handbook’s: italify-figures.js, with their outlines in
   figures/demos.json.

   Markup contract (emitted by main.js’s `italify-hero` fence):
   [data-italify-hero]. Boots on the `italify:rendered` event. */

(function () {
	"use strict";

	var SVG_NS = "http://www.w3.org/2000/svg";

	/* ---- Outline data (from the retired standalone page) -------------- */

	var heroBase =
		"M0,702h281c168,0,267-74,267-197c0-84-47-142-127-166c73-34,109-87,109-158c0-114-95-181-253-181h-277ZM174,570v-159h106c60,0,89,26,89,80s-29,79-89,79ZM174,285v-153h93c58,0,86,25,86,76s-29,77-86,77ZM878,712c164,0,257-96,257-265s-93-265-257-265s-257,96-257,265s93,265,257,265ZM878,591c-59,0-82-41-82-144s24-144,82-144c59,0,82,41,82,144s-24,144-82,144ZM1299,702h180l51-191c14-53,26-111,34-171h-6c8,60,18,111,33,171l50,191h180l141-510h-162l-44,231c-10,51-16,100-22,171h5c-7-56-18-111-32-170l-58-232h-163l-59,233c-13,48-25,112-34,169h6c-5-71-10-107-22-171l-42-231h-172ZM2205,712c132,0,214-65,214-169c0-194-262-131-262-207c0-25,22-42,54-42c37,0,62,23,67,62l132-38c-23-86-95-134-203-134c-125,0-210,67-210,167c0,187,259,127,259,208c0,26-21,43-53,43c-39,0-65-26-65-66l-151,29c16,94,95,147,218,147ZM2736,712c113,0,183-50,218-141l-152-37c-8,41-33,63-70,63c-52,0-82-40-85-116h319c11-169-56-299-236-299c-162,0-254,101-254,262c0,166,96,268,260,268ZM2648,391c6-62,31-95,82-95c49,0,71,30,76,95ZM3039,702h170v-244c0-99,57-134,151-118l-1-157c-82-4-127,25-150,103v-94h-170Z";
	var heroFrom =
		"M0,702h281c168,0,282-74,306-197c17-84-18-142-93-166c79-34,126-87,140-158c23-114-59-181-217-181h-277ZM200,570l32-159h106c60,0,84,26,73,80s-45,79-105,79ZM257,285l31-153h93c58,0,81,25,71,76s-45,77-102,77ZM876,712c164,0,276-96,310-265s-40-265-204-265s-276,96-310,265s40,265,204,265ZM900,591c-59,0-74-41-53-144s53-144,111-144c59,0,74,41,53,144s-53,144-111,144ZM1299,702h180l89-191c25-53,48-111,68-171h-6c-4,60-4,111-1,171l12,191h180l243-510h-162l-90,231c-20,51-36,100-56,171h5c4-56,4-111,2-170l-12-232h-163l-106,233c-22,48-47,112-67,169h6c9-71,11-107,12-171l4-231h-172ZM2203,712c132,0,227-65,248-169c39-194-236-131-221-207c5-25,31-42,63-42c37,0,57,23,54,62l140-38c-6-86-68-134-176-134c-125,0-224,67-244,167c-37,187,234,127,218,208c-6,26-30,43-62,43c-39,0-60-26-52-66l-157,29c-2,94,66,147,189,147ZM2734,712c113,0,193-50,246-141l-144-37c-17,41-46,63-83,63c-52,0-74-40-62-116h319c45-169,4-299-176-299c-162,0-274,101-306,262c-34,166,42,268,206,268ZM2710,391c19-62,50-95,101-95c49,0,65,30,57,95ZM3039,702h170l49-244c20-99,84-134,174-118l31-157c-81-4-132,25-171,103l19-94h-170Z";
	var heroTo =
		"M0,702h313c148,0,248-66,270-176c18-86-14-147-86-178c75-29,119-78,133-146c25-127-66-202-243-202h-247ZM200,570l32-159h95c68,0,94,29,82,89c-9,47-40,70-92,70ZM257,285l31-153h83c65,0,90,27,79,85c-9,45-39,68-90,68ZM906,712c145,0,244-85,274-234c37-189-45-296-228-296c-145,0-244,85-274,234c-37,189,45,296,228,296ZM910,591c-66,0-83-46-60-161c19-92,46-127,98-127c66,0,83,46,60,161c-19,92-46,127-98,127ZM1299,702h180l89-191c25-53,48-111,68-171h-6c-4,60-4,111-1,171l12,191h180l243-510h-168l-90,231c-20,50-35,99-55,171h7c3-56,4-111,1-170l-12-232h-165l-106,233c-21,47-44,111-64,169h6c8-71,11-107,12-171l4-231h-169ZM2228,712c118,0,200-56,219-149c39-198-232-149-216-232c5-22,27-37,56-37c36,0,58,22,59,59l136-30c-11-90-79-139-196-139c-110,0-197,59-215,147c-38,189,229,150,213,233c-5,23-27,38-55,38c-38,0-60-24-59-62l-152,21c4,96,80,151,210,151ZM2763,712c105,0,178-48,223-136l-149-45c-12,43-40,66-75,66c-54,0-79-40-70-116h319c36-168-14-299-205-299c-145,0-244,89-272,231c-37,185,47,299,229,299ZM2709,391c16-62,44-95,93-95c52,0,71,30,65,95ZM3039,702h170l49-244c21-103,81-137,173-118l32-156c-79-8-131,18-169,93l17-85h-170Z";

	/* ---- Path parsing (once, at boot) ---------------------------------
	   Absolute-command path strings (M/L/H/V/C/S/Z, upper or lower) →
	   { types: ['M’,'C’,'L’,'Z’,…], coords: Float64Array } where every
	   M/L holds 2 numbers and every C holds 6, in command order. */

	function parsePath(d) {
		var tokens = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e[-+]?\d+)?/g) || [];
		var types = [];
		var coords = [];
		var i = 0, cmd = "", x = 0, y = 0, startX = 0, startY = 0;
		var prevCX = null, prevCY = null;

		function num() { return Number(tokens[i++]); }

		while (i < tokens.length) {
			var token = tokens[i++];
			if (/[a-zA-Z]/.test(token)) cmd = token;
			else i -= 1;

			switch (cmd) {
			case "M": case "m":
				if (cmd === "M") { x = num(); y = num(); } else { x += num(); y += num(); }
				startX = x; startY = y;
				types.push("M"); coords.push(x, y);
				prevCX = prevCY = null;
				cmd = cmd === "M" ? "L" : "l";
				break;
			case "L": x = num(); y = num(); types.push("L"); coords.push(x, y); prevCX = prevCY = null; break;
			case "l": x += num(); y += num(); types.push("L"); coords.push(x, y); prevCX = prevCY = null; break;
			case "H": x = num(); types.push("L"); coords.push(x, y); prevCX = prevCY = null; break;
			case "h": x += num(); types.push("L"); coords.push(x, y); prevCX = prevCY = null; break;
			case "V": y = num(); types.push("L"); coords.push(x, y); prevCX = prevCY = null; break;
			case "v": y += num(); types.push("L"); coords.push(x, y); prevCX = prevCY = null; break;
			case "C": case "c": {
				var rel = cmd === "c";
				var c1x = (rel ? x : 0) + num(), c1y = (rel ? y : 0) + num();
				var c2x = (rel ? x : 0) + num(), c2y = (rel ? y : 0) + num();
				x = (rel ? x : 0) + num(); y = (rel ? y : 0) + num();
				types.push("C"); coords.push(c1x, c1y, c2x, c2y, x, y);
				prevCX = c2x; prevCY = c2y;
				break;
			}
			case "S": case "s": {
				var srel = cmd === "s";
				var s1x = x, s1y = y;
				if (prevCX !== null) { s1x = 2 * x - prevCX; s1y = 2 * y - prevCY; }
				var s2x = (srel ? x : 0) + num(), s2y = (srel ? y : 0) + num();
				x = (srel ? x : 0) + num(); y = (srel ? y : 0) + num();
				types.push("C"); coords.push(s1x, s1y, s2x, s2y, x, y);
				prevCX = s2x; prevCY = s2y;
				break;
			}
			case "Z": case "z":
				types.push("Z");
				x = startX; y = startY;
				prevCX = prevCY = null;
				break;
			default:
				i = tokens.length; // unknown command: bail out of the loop
			}
		}
		return { types: types, coords: new Float64Array(coords) };
	}

	function sameStructure(a, b) {
		if (a.types.length !== b.types.length) return false;
		for (var i = 0; i < a.types.length; i++) {
			if (a.types[i] !== b.types[i]) return false;
		}
		return true;
	}

	/* A compiled morph: lerp two coordinate arrays over one shared
	   command skeleton, building the `d` string without re-parsing. */
	function compileMorph(fromD, toD) {
		var from = parsePath(fromD);
		var to = parsePath(toD);
		if (!sameStructure(from, to)) {
			console.warn("italify-demos: incompatible path pair; showing target statically");
			return { types: to.types, from: to.coords, to: to.coords, out: new Float64Array(to.coords.length) };
		}
		return { types: from.types, from: from.coords, to: to.coords, out: new Float64Array(from.coords.length) };
	}

	function lerpInto(morph, t) {
		var f = morph.from, o = morph.to, out = morph.out;
		for (var i = 0; i < f.length; i++) {
			out[i] = f[i] + (o[i] - f[i]) * t;
		}
		return out;
	}

	function r2(v) { return Math.round(v * 100) / 100; }

	function buildD(types, coords) {
		var parts = [];
		var k = 0;
		for (var i = 0; i < types.length; i++) {
			var type = types[i];
			if (type === "M" || type === "L") {
				parts.push(type, r2(coords[k]), ",", r2(coords[k + 1]));
				k += 2;
			} else if (type === "C") {
				parts.push("C", r2(coords[k]), ",", r2(coords[k + 1]), " ",
					r2(coords[k + 2]), ",", r2(coords[k + 3]), " ",
					r2(coords[k + 4]), ",", r2(coords[k + 5]));
				k += 6;
			} else {
				parts.push("Z");
			}
		}
		return parts.join("");
	}

	/* ---- Node overlay --------------------------------------------------
	   On-curve rings, off-curve dots and their handle lines, created
	   ONCE per skeleton and repositioned per frame from the same lerped
	   coordinate buffer the outline uses. Colours via CSS classes. */

	// `scale` enlarges node rings and dots (in outline units) for
	// a stage where the outline is drawn small relative to its units: the
	// hero word is 3500 units wide.
	function makeOverlay(svg, types, scale) {
		scale = scale || 1;
		var handleGroup = document.createElementNS(SVG_NS, "g");
		var nodeGroup = document.createElementNS(SVG_NS, "g");
		handleGroup.setAttribute("class", "demo-handles");
		nodeGroup.setAttribute("class", "demo-nodes");
		svg.appendChild(handleGroup);
		svg.appendChild(nodeGroup);

		var handles = [], dots = [], circles = [];

		function line(parent, cls) {
			var el = document.createElementNS(SVG_NS, "line");
			if (cls) el.setAttribute("class", cls);
			parent.appendChild(el);
			return el;
		}
		// On-curve points: rings; off-curve points: small filled dots.
		function circle(parent, r, cls) {
			var el = document.createElementNS(SVG_NS, "circle");
			el.setAttribute("r", String(r));
			if (cls) el.setAttribute("class", cls);
			parent.appendChild(el);
			return el;
		}

		// The skeleton is constant, so element counts are too.
		for (var i = 0; i < types.length; i++) {
			if (types[i] === "M" || types[i] === "L") {
				circles.push(circle(nodeGroup, 8 * scale));
			} else if (types[i] === "C") {
				handles.push(line(handleGroup), line(handleGroup));
				dots.push(circle(nodeGroup, 4.8 * scale, "demo-offcurve"),
					circle(nodeGroup, 4.8 * scale, "demo-offcurve"));
				circles.push(circle(nodeGroup, 8 * scale));
			}
		}

		function setLine(el, x1, y1, x2, y2) {
			el.setAttribute("x1", r2(x1)); el.setAttribute("y1", r2(y1));
			el.setAttribute("x2", r2(x2)); el.setAttribute("y2", r2(y2));
		}
		function setDot(el, x, y) {
			el.setAttribute("cx", r2(x));
			el.setAttribute("cy", r2(y));
		}

		return {
			handleGroup: handleGroup,
			nodeGroup: nodeGroup,
			update: function (coords) {
				var k = 0, h = 0, c = 0, n = 0;
				var curX = 0, curY = 0, startX = 0, startY = 0;
				for (var i = 0; i < types.length; i++) {
					var type = types[i];
					if (type === "M") {
						curX = startX = coords[k]; curY = startY = coords[k + 1];
						circles[n].setAttribute("cx", r2(curX));
						circles[n].setAttribute("cy", r2(curY));
						n++; k += 2;
					} else if (type === "L") {
						curX = coords[k]; curY = coords[k + 1];
						circles[n].setAttribute("cx", r2(curX));
						circles[n].setAttribute("cy", r2(curY));
						n++; k += 2;
					} else if (type === "C") {
						var c1x = coords[k], c1y = coords[k + 1];
						var c2x = coords[k + 2], c2y = coords[k + 3];
						var ex = coords[k + 4], ey = coords[k + 5];
						setLine(handles[h++], curX, curY, c1x, c1y);
						setLine(handles[h++], ex, ey, c2x, c2y);
						setDot(dots[c], c1x, c1y);
						setDot(dots[c + 1], c2x, c2y);
						c += 2;
						circles[n].setAttribute("cx", r2(ex));
						circles[n].setAttribute("cy", r2(ey));
						n++;
						curX = ex; curY = ey;
						k += 6;
					} else {
						curX = startX; curY = startY;
					}
				}
			},
			setVisible: function (visible) {
				handleGroup.style.display = visible ? "" : "none";
				nodeGroup.style.display = visible ? "" : "none";
			},
		};
	}

	var reducedMotion = window.matchMedia &&
		window.matchMedia("(prefers-reduced-motion: reduce)").matches;

	function easeInOutCubic(t) {
		return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
	}
	/* ---- Hero ------------------------------------------------------------
	   Slant toggle + correction slider + node toggle. No standing loop:
	   renders on input, with one 450 ms coordinate-space transition when
	   the slant is switched (numeric lerp between the current and target
	   coordinate buffers – everything shares the hero skeleton). */

	function initHero(root) {
		var svg = root.querySelector("svg");
		var path = root.querySelector(".hero-outline");
		var slantInput = root.querySelector(".hero-slant input");
		var slider = root.querySelector(".hero-slider");
		var nodesInput = root.querySelector(".hero-nodes-toggle input");
		var valueOut = root.querySelector(".hero-value");
		if (!svg || !path || !slantInput || !slider || !nodesInput) return;

		var base = parsePath(heroBase);
		var morph = compileMorph(heroFrom, heroTo);
		if (!sameStructure(base, { types: morph.types, coords: morph.from })) {
			console.warn("italify-demos: hero base incompatible with morph pair");
		}

		var overlay = makeOverlay(svg, morph.types, 2);
		var current = new Float64Array(base.coords); // what’s on screen now
		var scratch = new Float64Array(base.coords.length);
		var anim = 0;

		function targetCoords(into) {
			if (!slantInput.checked) {
				into.set(base.coords);
				return into;
			}
			var t = Number(slider.value) / 100;
			for (var i = 0; i < morph.from.length; i++) {
				into[i] = morph.from[i] + (morph.to[i] - morph.from[i]) * t;
			}
			return into;
		}

		function paint() {
			path.setAttribute("d", buildD(morph.types, current));
			var showNodes = nodesInput.checked;
			path.classList.toggle("demo-outline-filled", !showNodes);
			overlay.setVisible(showNodes);
			if (showNodes) overlay.update(current);
		}

		function syncValue() {
			if (valueOut) valueOut.textContent = slider.value + "%";
		}

		function jumpToTarget() {
			syncValue();
			targetCoords(current);
			paint();
		}

		function transitionToTarget() {
			if (anim) cancelAnimationFrame(anim);
			var fromSnapshot = new Float64Array(current);
			var target = targetCoords(new Float64Array(current.length));
			var startTime = null;
			var duration = 450;
			function stepFrame(now) {
				if (startTime === null) startTime = now;
				var progress = Math.min(1, (now - startTime) / duration);
				var eased = easeInOutCubic(progress);
				for (var i = 0; i < current.length; i++) {
					current[i] = fromSnapshot[i] + (target[i] - fromSnapshot[i]) * eased;
				}
				paint();
				anim = progress < 1 ? requestAnimationFrame(stepFrame) : 0;
			}
			anim = requestAnimationFrame(stepFrame);
		}

		function syncDisabled() {
			slider.disabled = !slantInput.checked;
			root.classList.toggle("hero-slant-on", slantInput.checked);
		}

		slantInput.addEventListener("change", function () {
			syncDisabled();
			if (reducedMotion) jumpToTarget(); else transitionToTarget();
		});
		slider.addEventListener("input", jumpToTarget);
		nodesInput.addEventListener("change", paint);

		syncDisabled();
		jumpToTarget();
	}

	/* ---- Boot ------------------------------------------------------------ */

	function init() {
		document.querySelectorAll("[data-italify-hero]").forEach(initHero);
	}

	if (window.__italifyContentRendered) init();
	document.addEventListener("italify:rendered", init);
})();
