/* Italify docs – Markdown loader.
   Fetches the page’s .md file (the <main data-source> attribute),
   expands the authoring conventions documented in AUTHORING.md, and
   renders with marked (vendored in vendor/marked.min.js). */

(function () {
	"use strict";

	function escapeHtml(text) {
		return text
			.replace(/&/g, "&amp;")
			.replace(/</g, "&lt;")
			.replace(/>/g, "&gt;")
			.replace(/"/g, "&quot;");
	}

	/* ---- Languages ----------------------------------------------------
	   The handbook exists in several languages: content/handbook/ holds the
	   English chapters, content/handbook/<code>/ their translations, and
	   italify-strings.js the words that aren’t in the Markdown. The language
	   comes from the address (?lang=de) or, without that, is the one chosen
	   last. The other pages are in English only. */
	const LANGUAGES = [["en", "English"], ["fr", "Français"], ["es", "Español"], ["de", "Deutsch"]];
	const inHandbook = !!document.querySelector('main[data-source*="content/handbook/"]');
	const language = inHandbook ? findLanguage() : "en";

	function isLanguage(code) {
		return LANGUAGES.some(function (l) { return l[0] === code; });
	}
	function storedLanguage() {
		try { return localStorage.getItem("italify-language"); } catch (e) { return null; }
	}
	function storeLanguage(code) {
		try { localStorage.setItem("italify-language", code); } catch (e) {}
	}
	function findLanguage() {
		const asked = new URLSearchParams(location.search).get("lang"), stored = storedLanguage();
		// Going back to a page, the choice made since then counts.
		const visit = performance.getEntriesByType("navigation")[0];
		const returning = !!visit && visit.type === "back_forward";
		const code = [returning ? stored : asked, stored, asked].find(isLanguage) || "en";
		if (asked) storeLanguage(code);
		return code;
	}
	// This page’s address in a language, for sharing.
	function addressIn(code) {
		const url = new URL(location.href);
		if (code === "en") url.searchParams.delete("lang");
		else url.searchParams.set("lang", code);
		return url;
	}

	// A text of the page or the figures in the reader’s language. `context`
	// tells apart what is one word in English only.
	function localized(text, context) {
		const strings = window.ITALIFY_STRINGS;
		if (language === "en" || !strings) return text;
		const entry = strings.texts[context ? text + " (" + context + ")" : text];
		return entry ? entry[strings.languages.indexOf(language)] || text : text;
	}
	window.italifyLocalized = localized; // for italify-figures.js

	// The header, the footer and the title, which the page has in English.
	function localizePage() {
		if (language === "en") return;
		document.documentElement.lang = language;
		document.title = document.title.split(" – ").map(function (part) { return localized(part); }).join(" – ");
		document.querySelectorAll("header.site, footer").forEach(function (root) {
			const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
			while (walker.nextNode()) {
				const text = walker.currentNode.nodeValue.trim();
				if (text) walker.currentNode.nodeValue = walker.currentNode.nodeValue.replace(text, localized(text));
			}
			root.querySelectorAll("[aria-label]").forEach(function (el) {
				el.setAttribute("aria-label", localized(el.getAttribute("aria-label")));
			});
		});
	}

	function inline(md) {
		return marked.parseInline(md);
	}

	/* ---- Custom fenced blocks ---------------------------------------
	   ```screenshot [wide|tall]   placeholder (tag/desc/caption) or
	                               real image (img/alt/caption)
	   ```buttons                  one markdown link per line,
	                               optionally followed by "primary"
	   ```cards                    "## Title" lines split the cards
	   ```steps                    "## Title" lines split the steps
	   ```figure <id>              live figure (italify-figures.js)
	   ```tiles                    "## Title | icon | key" pictogram tiles
	   ```showcase                 "## Title | figure | key" list of actions
	   ```facts                    "Label: text" reference strip
	   ```more Title               closed disclosure
	   ```toc                      markdown list, wrapped in the TOC box */

	function parseKeyValues(body) {
		const data = {};
		let key = null;
		for (const line of body.split("\n")) {
			const m = line.match(/^(\w+):\s*(.*)$/);
			if (m) {
				key = m[1];
				data[key] = m[2];
			} else if (key && line.trim()) {
				data[key] += " " + line.trim();
			}
		}
		return data;
	}

	function splitTitledChunks(body) {
		const chunks = [];
		let current = null;
		for (const line of body.split("\n")) {
			const m = line.match(/^##\s+(.*)$/);
			if (m) {
				current = { title: m[1], body: [] };
				chunks.push(current);
			} else if (current && line.trim()) {
				current.body.push(line);
			}
		}
		return chunks;
	}

	const customFences = {
		screenshot(body, modifier) {
			const data = parseKeyValues(body);
			const aspect = modifier ? ' data-aspect="' + escapeHtml(modifier) + '"' : "";
			const caption = data.caption
				? "<figcaption>" + inline(data.caption) + "</figcaption>"
				: "";
			if (data.img) {
				const alt = data.alt ? escapeHtml(data.alt) : "";
				return '<figure class="shot"' + aspect + '><img src="' + escapeHtml(data.img) +
					'" alt="' + alt + '">' + caption + "</figure>";
			}
			return '<figure class="shot"' + aspect + '><div class="shot-frame">' +
				'<span class="shot-tag">' + inline(data.tag || "Screenshot") + "</span>" +
				'<p class="shot-desc">' + inline(data.desc || "") + "</p>" +
				"</div>" + caption + "</figure>";
		},

		buttons(body) {
			const links = [];
			for (const line of body.split("\n")) {
				const m = line.match(/^\[([^\]]+)\]\(([^)]+)\)\s*(primary)?\s*$/);
				if (m) {
					const cls = m[3] ? "button-primary" : "button-secondary";
					links.push('<a class="' + cls + '" href="' + escapeHtml(m[2]) + '">' +
						inline(m[1]) + "</a>");
				}
			}
			return '<div class="actions">' + links.join("") + "</div>";
		},

		cards(body) {
			const cards = splitTitledChunks(body).map(function (c) {
				return '<div class="card"><h4>' + inline(c.title) + "</h4><p>" +
					inline(c.body.join(" ")) + "</p></div>";
			});
			return '<div class="card-row">' + cards.join("") + "</div>";
		},

		// ```steps plain``` drops the numbered circles (used for the
		// handbook’s chapter list, which is an index, not a sequence) and
		// makes the titles h2s (set in regular weight by styles.css), like
		// the Glyphs handbook’s contents. `## Title | step-prepare` puts that
		// figure (italify-figures.js) above the step, and the steps side by
		// side.
		steps(body, modifier) {
			const plain = modifier === "plain";
			if (/^##.*\|/m.test(body)) {
				return '<ol class="steps steps-figures">' + splitTitledChunks(body).map(function (c) {
					const parts = c.title.split("|").map(function (p) { return p.trim(); });
					return '<li><figure class="fig fig-gesture" data-figure="' + escapeHtml(parts[1]) + '" data-alt="' + escapeHtml(parts[0]) + '">' +
						'<div class="fig-panes"></div><div class="fig-controls"></div></figure>' +
						"<h3>" + inline(parts[0]) + "</h3><p>" + inline(c.body.join(" ")) + "</p></li>";
				}).join("") + "</ol>";
			}
			const tag = plain ? "h2" : "h4";
			const items = splitTitledChunks(body).map(function (c) {
				return "<li><" + tag + ">" + inline(c.title) + "</" + tag + "><p>" +
					inline(c.body.join(" ")) + "</p></li>";
			});
			const cls = plain ? "steps steps-plain" : "steps";
			return '<ol class="' + cls + '">' + items.join("") + "</ol>";
		},

		// A hand-written "On this page" box. Handbook chapters don’t use
		// this – they get the whole-handbook TOC built by
		// buildHandbookToc(), whose section list is derived from the page’s
		// own headings.
		toc(body) {
			return '<div class="toc">' + marked.parse(body) + "</div>";
		},

		// The landing hero (index page): the first screen, a grid-paper
		// field holding wordmark, title, lede and buttons over the
		// interactive slant/correction demo and its control bar. Markup
		// only – behaviour and the outline data live in italify-demos.js,
		// which boots on the `italify:rendered` event. Body: `key: value`
		// lines (wordmark, eyebrow, title, lede, caption – all optional)
		// plus button lines written exactly as in a ```buttons fence.
		"italify-hero"(body) {
			const lines = body.split("\n");
			const isButton = function (line) { return /^\s*\[/.test(line); };
			const data = parseKeyValues(lines.filter(function (l) { return !isButton(l); }).join("\n"));
			const buttonLines = lines.filter(isButton);
			function check(cls, label, checked) {
				return '<label class="demo-toggle ' + cls + '"><input type="checkbox"' +
					(checked ? " checked" : "") + "><span>" + escapeHtml(label) + "</span></label>";
			}
			const intro =
				(data.wordmark ? '<img class="hero-wordmark" src="' + escapeHtml(data.wordmark) + '" alt="Italify">' : "") +
				(data.eyebrow ? '<p class="eyebrow">' + inline(data.eyebrow) + "</p>" : "") +
				(data.title ? '<h1 class="hero-title">' + inline(data.title) + "</h1>" : "") +
				(data.lede ? '<p class="hero-lede">' + inline(data.lede) + "</p>" : "") +
				(buttonLines.length ? customFences.buttons(buttonLines.join("\n")) : "");
			const caption = data.caption
				? '<p class="hero-caption">' + inline(data.caption) + "</p>"
				: "";
			// Font metrics of the hero word, in its own (y-down) units:
			// cap height 0, x-height 192 (the flat top of the w),
			// baseline 702 – drawn as faint guides like Glyphs’ edit view.
			const guides = [0, 192, 702].map(function (y) {
				return '<line x1="-60" x2="3523" y1="' + y + '" y2="' + y + '"></line>';
			}).join("");
			return '<div class="italify-hero" data-italify-hero data-own-section>' +
				'<div class="hero-inner">' +
				'<div class="hero-intro">' + intro + "</div>" +
				'<div class="hero-stage">' +
				// The outline spans 0…3463 × 0…712; the viewBox margin keeps
				// node circles and handles clear of the canvas edge.
				'<div class="hero-canvas"><svg viewBox="-60 -30 3583 772" role="img" ' +
				'aria-label="Interactive interpolation between the upright and the Italify-corrected oblique">' +
				'<g class="hero-guides">' + guides + "</g>" +
				'<path class="hero-outline demo-outline"></path></svg></div>' +
				caption + "</div>" +
				'<div class="hero-controls">' +
				check("hero-slant", "Slant", false) +
				'<label class="hero-correction"><span>Correction</span>' +
				'<input class="hero-slider" type="range" min="0" max="100" value="0" disabled>' +
				'<output class="hero-value">0%</output></label>' +
				check("hero-nodes-toggle", "Show nodes", true) +
				"</div></div></div>";
		},

		// The capabilities (index page): a carousel with one figure per
		// demo, its title and text below. Chunk titles carry the demo id
		// after a pipe – `## Overlap-agnostic | overlap` – and the body is
		// the description (inline Markdown). Drawing, controls and the
		// carousel’s arrows come from italify-figures.js.
		demos(body) {
			const items = splitTitledChunks(body).map(function (c) {
				const parts = c.title.split("|").map(function (p) { return p.trim(); });
				return '<li><figure class="fig" data-figure="demo-' + escapeHtml(parts[1]) + '" data-alt="' + escapeHtml(parts[0]) + '">' +
					'<div class="fig-panes"></div><div class="fig-controls"></div></figure>' +
					"<h3>" + inline(parts[0]) + "</h3><p>" + inline(c.body.join(" ")) + "</p></li>";
			});
			return '<div class="carousel"><ul class="carousel-track">' + items.join("") + "</ul></div>";
		},

		// A live figure: the tagger on the left, the filter’s result on the
		// right, controls below. ```figure fix-point``` names it; the body
		// is `caption: …`, or `alt: …` where the page shows none. Drawing,
		// data and ids live in italify-figures.js.
		figure(body, id) {
			const data = parseKeyValues(body);
			return '<figure class="fig" data-figure="' + escapeHtml(id) + '"' + (data.alt ? ' data-alt="' + escapeHtml(data.alt) + '"' : "") + '>' +
				'<div class="fig-panes"></div><div class="fig-controls"></div>' +
				(data.caption ? "<figcaption>" + inline(data.caption) + "</figcaption>" : "") +
				"</figure>";
		},

		// A row of small one-pane figures showing a gesture each:
		// `id: caption` lines.
		gestures(body) {
			return '<div class="fig-row">' + body.split("\n").map(function (line) {
				const m = line.match(/^([a-z-]+):\s+(.*)$/);
				return m ? '<figure class="fig fig-gesture" data-figure="' + m[1] + '"><div class="fig-panes"></div>' +
					'<div class="fig-controls"></div><figcaption>' + inline(m[2]) + "</figcaption></figure>" : "";
			}).join("") + "</div>";
		},

		// Steps of precedence, strongest first: `Layer | Glyph | …`, an
		// optional `caption: …` below.
		chain(body) {
			const lines = body.split("\n").filter(function (l) { return l.trim(); });
			const caption = lines.filter(function (l) { return /^caption:/.test(l); })[0];
			const links = lines.filter(function (l) { return l !== caption; }).join("|").split("|");
			return '<figure class="chain"><ol>' + links.map(function (l) { return "<li>" + inline(l.trim()) + "</li>"; }).join("") + "</ol>" +
				(caption ? "<figcaption>" + inline(caption.replace(/^caption:\s*/, "")) + "</figcaption>" : "") + "</figure>";
		},

		// A window to explore: the wireframe `id` on the right (drawn by
		// italify-figures.js), and on the left what the part under the
		// pointer does. `hint: … | …` for mouse and touch, then
		// `## Title | part` and its text; a link on a line of its own comes
		// last, as a line of its own.
		explore(body, id) {
			const hint = body.match(/^hint:\s+(.*)$/m);
			const notes = splitTitledChunks(body).map(function (c) {
				const parts = c.title.split("|").map(function (p) { return p.trim(); });
				const lines = c.body.filter(function (l) { return l.trim(); });
				const more = /^\[[^\]]+\]\([^)]+\)$/.test(lines[lines.length - 1] || "") ? lines.pop() : "";
				return '<div class="explore-note" id="explore-' + escapeHtml(parts[1]) + '" data-part="' + escapeHtml(parts[1]) + '" hidden>' +
					'<p class="explore-title">' + inline(parts[0]) + "</p><p>" + inline(lines.join(" ")) + "</p>" +
					(more ? '<p class="explore-more">' + inline(more) + "</p>" : "") + "</div>";
			});
			return '<div class="explore" data-explore="' + escapeHtml(id) + '"><div class="explore-notes">' +
				(hint ? '<p class="explore-hint">' + hint[1].split("|").map(function (text, i) {
					return '<span class="' + (i ? "for-touch" : "for-mouse") + '">' + inline(text.trim()) + "</span>";
				}).join("") + "</p>" : "") + notes.join("") +
				'</div><div class="explore-window"></div></div>';
		},

		// Pictogram tiles: `## Title | icon | key` + one line of text. The
		// title may be a link (the whole tile then follows it), the key is
		// optional and can be a button (`icon:button-direction`). Icons are
		// named in italify-figures.js.
		tiles(body) {
			const tiles = splitTitledChunks(body).map(function (c) {
				const parts = c.title.split("|").map(function (p) { return p.trim(); });
				return '<div class="tile"><span class="tile-icon" data-icon="' + escapeHtml(parts[1] || "") + '"></span>' +
					'<p class="tile-title">' + inline(parts[0]) + (parts[2] ? " [[" + escapeHtml(parts[2]) + "]]" : "") + "</p>" +
					"<p>" + inline(c.body.join(" ")) + "</p></div>";
			});
			return '<div class="tiles">' + tiles.join("") + "</div>";
		},

		// Actions as a list of single lines, with the figure of the one
		// pointed at beside it: `## [Title](link) | figure-id | key` and a
		// line of text, which goes under the figure. The first one is shown
		// to begin with (initShowcase in italify-figures.js).
		showcase(body) {
			const items = splitTitledChunks(body).map(function (c, i) {
				const parts = c.title.split("|").map(function (p) { return p.trim(); });
				const link = parts[0].match(/^\[(.+)\]\(([^)]+)\)$/), title = link ? link[1] : parts[0];
				const active = i ? "" : " is-active";
				return {
					row: '<li class="showcase-item' + active + '"><p>' + inline(parts[0]) + (parts[2] ? " [[" + escapeHtml(parts[2]) + "]]" : "") + "</p></li>",
					view: '<div class="showcase-view' + active + '"><figure class="fig fig-gesture" data-figure="' + escapeHtml(parts[1]) + '" data-alt="' + escapeHtml(title) + '">' +
						'<div class="fig-panes"></div><div class="fig-controls"></div><figcaption>' + inline(c.body.join(" ")) +
						(link ? ' <a class="showcase-more" href="' + escapeHtml(link[2]) + '">→ ' + inline(title) + "</a>" : "") + "</figcaption></figure></div>",
				};
			});
			return '<div class="showcase"><ul class="showcase-list">' + items.map(function (i) { return i.row; }).join("") + "</ul>" +
				'<div class="showcase-stage">' + items.map(function (i) { return i.view; }).join("") + "</div></div>";
		},

		// The reference strip under a figure: `Label: text` lines.
		facts(body) {
			const rows = [];
			for (const line of body.split("\n")) {
				const m = line.match(/^(\S[^:]*):\s+(.*)$/);
				if (m) rows.push([m[1], m[2]]);
				else if (rows.length && line.trim()) rows[rows.length - 1][1] += " " + line.trim();
			}
			return '<dl class="facts">' + rows.map(function (row) {
				return "<div><dt>" + inline(row[0]) + "</dt><dd>" + inline(row[1]) + "</dd></div>";
			}).join("") + "</dl>";
		},

		// Testimonials: `## Name | Affiliation | https://…` + quote body.
		quotes(body) {
			const items = splitTitledChunks(body).map(function (c) {
				const parts = c.title.split("|").map(function (p) { return p.trim(); });
				const name = parts[0] || "";
				const affiliation = parts[1] || "";
				const url = parts[2] || "";
				const source = url
					? '<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer">' +
						escapeHtml(affiliation) + "</a>"
					: escapeHtml(affiliation);
				return '<figure class="quote"><blockquote>' + inline(c.body.join(" ")) +
					"</blockquote><figcaption>– " + escapeHtml(name) +
					(affiliation ? ", " + source : "") + "</figcaption></figure>";
			});
			return '<div class="quote-row">' + items.join("") + "</div>";
		},

		// Image on the right, notes on the left at percentage heights of
		// the image: `note 34%: **Curve correction** – …`
		annotated(body) {
			const data = {};
			const notes = [];
			let current = null;
			for (const line of body.split("\n")) {
				const note = line.match(/^note\s+([\d.]+)\s*%?\s*:\s*(.*)$/);
				if (note) {
					current = { note: true, top: parseFloat(note[1]), text: note[2] };
					notes.push(current);
					continue;
				}
				const kv = line.match(/^(\w+):\s*(.*)$/);
				if (kv) {
					current = { note: false, key: kv[1] };
					data[kv[1]] = kv[2];
					continue;
				}
				if (current && line.trim()) {
					if (current.note) current.text += " " + line.trim();
					else data[current.key] += " " + line.trim();
				}
			}
			const noteHtml = notes.map(function (n) {
				return '<p class="annotated-note" style="top:' + n.top + '%">' +
					inline(n.text) + "</p>";
			}).join("");
			const caption = data.caption
				? "<figcaption>" + inline(data.caption) + "</figcaption>"
				: "";
			const alt = data.alt ? escapeHtml(data.alt) : "";
			return '<figure class="shot annotated"><div class="annotated-row">' +
				'<div class="annotated-notes">' + noteHtml + "</div>" +
				'<img src="' + escapeHtml(data.img || "") + '" alt="' + alt + '">' +
				"</div>" + caption + "</figure>";
		},
	};

	/* ---- Line directives (outside fences) ----------------------------
	   @lede TEXT                  large grey intro paragraph
	   #### Title | chip | chip    parameter heading with chips */

	function transformLine(line) {
		let m = line.match(/^@lede\s+(.*)$/);
		if (m) {
			return '<p class="lede">' + inline(m[1]) + "</p>";
		}
		m = line.match(/^####\s+(.+?)\s*\|\s*(.+)$/);
		if (m) {
			const chips = m[2].split("|").map(function (chip) {
				return '<span class="chip">' + escapeHtml(chip.trim()) + "</span>";
			});
			const id = m[1].match(/^(.*?)\s*\{#([A-Za-z0-9_-]+)\}$/);
			return '<h4 class="param-title"' + (id ? ' id="' + id[2] + '"' : "") + ">" +
				inline(id ? id[1] : m[1]) + " " + chips.join(" ") + "</h4>";
		}
		return line;
	}

	function preprocess(src) {
		const lines = src.split("\n");
		const out = [];
		let i = 0;
		while (i < lines.length) {
			// ```more Title``` – a closed disclosure for the rarely needed.
			const more = lines[i].match(/^```more\s+(.+?)\s*$/);
			const open = lines[i].match(/^```(\S*)\s*(\S*)\s*$/);
			if (more) {
				let j = i + 1;
				while (j < lines.length && !/^```\s*$/.test(lines[j])) j++;
				out.push('<details class="more"><summary>' + inline(more[1]) + "</summary>" +
					marked.parse(lines.slice(i + 1, j).join("\n")).replace(/\n+/g, " ") + "</details>");
				i = j + 1;
			} else if (open) {
				let j = i + 1;
				while (j < lines.length && !/^```\s*$/.test(lines[j])) j++;
				const handler = customFences[open[1]];
				if (handler) {
					out.push(handler(lines.slice(i + 1, j).join("\n"), open[2]));
				} else {
					out.push(lines.slice(i, Math.min(j + 1, lines.length)).join("\n"));
				}
				i = j + 1;
			} else {
				out.push(transformLine(lines[i]));
				i++;
			}
		}
		return out.join("\n");
	}

	// The release notes the plugin ships, for the changelog page. They begin
	// with the newest release: the file’s preamble and the unreleased notes
	// aren’t for the reader. `## [0.38.1] – 2026-12-25` becomes a heading with
	// an anchor (#v0-38-1), and every version gets a line in the contents.
	function releaseNotes(src) {
		const contents = [];
		const notes = src.slice(src.search(/^## \[\d/m)).replace(/^## \[([\d.]+)\]\D*([\d-]+)\s*$/gm, function (line, version, date) {
			const id = "v" + version.replace(/\./g, "-");
			const day = new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
			contents.push("- [" + version + "](#" + id + ")");
			return "## " + version + ' <span class="chip">' + day + "</span> {#" + id + "}\n";
		});
		return "\n```toc\n" + contents.join("\n") + "\n```\n\n" + notes;
	}

	/* ---- DOM post-processing ---------------------------------------- */

	// "## Heading {#anchor}" → id on the heading element.
	function applyHeadingIds(root) {
		root.querySelectorAll("h1, h2, h3, h4").forEach(function (h) {
			const m = h.innerHTML.match(/\s*\{#([A-Za-z0-9_-]+)\}\s*$/);
			if (m) {
				h.id = m[1];
				h.innerHTML = h.innerHTML.replace(/\s*\{#([A-Za-z0-9_-]+)\}\s*$/, "");
			}
		});
	}

	// [[X]] → <kbd>X</kbd> in prose (never inside code samples), and
	// [[icon:name]] → a pictogram (drawn by italify-figures.js).
	function applyKbd(root) {
		const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
			acceptNode: function (node) {
				if (node.parentElement.closest("pre, code, kbd, script, style")) {
					return NodeFilter.FILTER_REJECT;
				}
				return /\[\[[^\]]+\]\]/.test(node.nodeValue)
					? NodeFilter.FILTER_ACCEPT
					: NodeFilter.FILTER_SKIP;
			},
		});
		const nodes = [];
		while (walker.nextNode()) nodes.push(walker.currentNode);
		nodes.forEach(function (node) {
			const parts = node.nodeValue.split(/\[\[([^\]]+)\]\]/);
			const frag = document.createDocumentFragment();
			parts.forEach(function (part, index) {
				if (index % 2 === 1 && part.startsWith("icon:")) {
					const span = document.createElement("span");
					span.className = "inline-icon";
					span.dataset.icon = part.slice(5);
					frag.appendChild(span);
				} else if (index % 2 === 1) {
					const kbd = document.createElement("kbd");
					kbd.textContent = part;
					frag.appendChild(kbd);
				} else if (part) {
					frag.appendChild(document.createTextNode(part));
				}
			});
			node.parentNode.replaceChild(frag, node);
		});
	}

	// “100 %” stays on one line.
	function joinPercent(root) {
		const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
		while (walker.nextNode()) {
			const node = walker.currentNode;
			if (/\d %/.test(node.nodeValue) && !node.parentElement.closest("pre, code, script, style")) {
				node.nodeValue = node.nodeValue.replace(/(\d) %/g, "$1\u00A0%");
			}
		}
	}

	// Wrap each chip-carrying h4 and its following content in div.param.
	function wrapParams(root) {
		root.querySelectorAll("h4.param-title").forEach(function (h) {
			const members = [h];
			let el = h.nextElementSibling;
			while (el && !/^H[1-6]$/.test(el.tagName)) {
				members.push(el);
				el = el.nextElementSibling;
			}
			const wrap = document.createElement("div");
			wrap.className = "param";
			h.parentNode.insertBefore(wrap, h);
			members.forEach(function (member) {
				wrap.appendChild(member);
			});
		});
	}

	// On the Python API page, group each "**`func(...)`**" entry – its
	// name plus the description and Parameters/Returns blocks that follow
	// – into div.api-entry, so the name reads as a header and the rest
	// indents beneath it. A function header is a paragraph whose sole
	// content is `<strong><code>…</code></strong>`.
	function wrapApiEntries(main) {
		if (!/python-api/.test(main.dataset.source || "")) return;

		function isApiName(el) {
			if (!el || el.tagName !== "P" || el.children.length !== 1) return false;
			const strong = el.firstElementChild;
			if (strong.tagName !== "STRONG" || strong.children.length !== 1) return false;
			const code = strong.firstElementChild;
			return code.tagName === "CODE" &&
				el.textContent.trim() === code.textContent.trim();
		}

		function isLabel(el) {
			return el && el.tagName === "P" && el.children.length === 1 &&
				el.firstElementChild.tagName === "EM" &&
				/^(Parameters|Returns):$/.test(el.textContent.trim());
		}

		Array.from(main.querySelectorAll("p")).filter(isApiName).forEach(function (name) {
			name.classList.add("api-name");
			const entry = document.createElement("div");
			entry.className = "api-entry";
			name.parentNode.insertBefore(entry, name);
			entry.appendChild(name);

			const body = document.createElement("div");
			body.className = "api-body";
			let el = entry.nextElementSibling;
			while (el && !/^H[1-6]$/.test(el.tagName) && !isApiName(el)) {
				const next = el.nextElementSibling;
				if (isLabel(el)) el.classList.add("api-label");
				body.appendChild(el);
				el = next;
			}
			if (body.children.length) entry.appendChild(body);
		});
	}

	/* ---- Handbook chapter navigation --------------------------------
	   The handbook is one page per chapter (shells in handbook/, sources
	   in content/handbook/). This ordered manifest drives the prev/next
	   links appended to every chapter page – keep it in sync with the
	   chapter list in content/handbook/index.md when chapters are added,
	   removed or reordered. */
	var HANDBOOK_CHAPTERS = [
		{ slug: "installation", title: "Installation" },
		{ slug: "workflow", title: "A typical workflow" },
		{ slug: "filter", title: "The filter" },
		{ slug: "tagger", title: "The tagger" },
		{ slug: "diagonals", title: "Diagonals" },
		{ slug: "tags", title: "Tags" },
		{ slug: "anchor-links", title: "Anchor links" },
		{ slug: "groups", title: "Glyph groups" },
		{ slug: "sync-masters", title: "Working across masters" },
		{ slug: "glyph-menu", title: "The Glyph → Italify menu" },
		{ slug: "settings", title: "Settings and licences" },
		{ slug: "tips", title: "Tips" },
		{ slug: "shortcuts", title: "Keyboard reference" },
	];

	// The handbook slug of the page being rendered, or null for anything
	// else (index page included – its content is the chapter list already).
	function chapterSlug(main) {
		var m = (main.dataset.source || "").match(/content\/handbook\/([\w-]+)\.md$/);
		return m && m[1] !== "index" ? m[1] : null;
	}

	// Build the handbook’s table of contents: every chapter, with the
	// current one’s own sections nested underneath it. This replaces the
	// per-page "On this page" box on chapter pages, so a reader can reach
	// any chapter from any chapter instead of only stepping prev/next.
	// The section list is derived from the rendered h2s, so it never drifts
	// from the page (call this after applyHeadingIds, before wrapSections).
	function buildHandbookToc(main) {
		var slug = chapterSlug(main);
		if (!slug) return;
		var ext = /\.html$/.test(location.pathname) ? ".html" : "";

		var nav = document.createElement("nav");
		nav.className = "toc handbook-toc";
		nav.setAttribute("aria-label", localized("Handbook contents"));
		var home = document.createElement("a");
		home.className = "toc-home";
		home.href = "./";
		home.textContent = localized("Contents");
		nav.appendChild(home);

		var list = document.createElement("ol");
		HANDBOOK_CHAPTERS.forEach(function (chapter) {
			var li = document.createElement("li");
			var a = document.createElement("a");
			a.href = chapter.slug + ext;
			a.textContent = localized(chapter.title);
			li.appendChild(a);
			if (chapter.slug === slug) {
				li.className = "toc-current";
				a.setAttribute("aria-current", "page");
				var sections = document.createElement("ul");
				main.querySelectorAll("h2[id]").forEach(function (h) {
					var item = document.createElement("li");
					var link = document.createElement("a");
					link.href = "#" + h.id;
					link.textContent = h.textContent.trim();
					item.appendChild(link);
					sections.appendChild(item);
				});
				if (sections.children.length) li.appendChild(sections);
			}
			list.appendChild(li);
		});
		nav.appendChild(list);

		// Chapters written before this was generated may still carry a
		// hand-written ```toc``` box; the generated one takes its place.
		// Otherwise the nav goes after the lede, where that box used to sit.
		var existing = main.querySelector(".toc");
		if (existing) {
			existing.parentNode.replaceChild(nav, existing);
			return;
		}
		var anchor = main.querySelector("p.lede") || main.querySelector("h1");
		if (anchor) anchor.parentNode.insertBefore(nav, anchor.nextSibling);
		else main.insertBefore(nav, main.firstChild);
	}

	// Append prev/next chapter links to every handbook chapter page.
	// Served locally the pages carry their .html extension, published
	// they are extensionless – mirror whatever the current URL uses.
	function addChapterNav(main) {
		var slug = chapterSlug(main);
		if (!slug) return;
		var index = -1;
		HANDBOOK_CHAPTERS.forEach(function (c, i) {
			if (c.slug === slug) index = i;
		});
		if (index < 0) return;
		var ext = /\.html$/.test(location.pathname) ? ".html" : "";
		function link(chapter, cls, label) {
			if (!chapter) return "<span></span>";
			return '<a class="' + cls + '" href="' + chapter.slug + ext + '">' +
				'<span class="page-nav-label">' + label + "</span>" +
				escapeHtml(localized(chapter.title)) + "</a>";
		}
		var nav = document.createElement("nav");
		nav.className = "page-nav";
		nav.setAttribute("aria-label", localized("Chapter navigation"));
		nav.innerHTML =
			link(HANDBOOK_CHAPTERS[index - 1], "page-nav-prev", localized("← Previous")) +
			link(HANDBOOK_CHAPTERS[index + 1], "page-nav-next", localized("Next →"));
		main.appendChild(nav);
	}

	// Group top-level content into <section>s, splitting at every h2.
	// An element marked data-own-section (the landing hero) gets a
	// section to itself. On the landing page (<main class="landing">)
	// each section is further split: the h2, then .section-body with the
	// running text, then the wide blocks (figures, the demo list,
	// testimonials) at full width – styles.css lays these out stacked, or
	// in two columns for #overview.
	var WIDE_BLOCKS = "figure.shot, .carousel, .quote-row, .steps-figures";

	function wrapSections(main) {
		const landing = main.classList.contains("landing");
		const groups = [];
		let current = [];
		Array.from(main.children).forEach(function (el) {
			const own = el.hasAttribute("data-own-section");
			if (el.tagName === "H2" || own) {
				if (current.length) groups.push(current);
				current = [el];
				if (own) {
					groups.push(current);
					current = [];
				}
			} else {
				current.push(el);
			}
		});
		if (current.length) groups.push(current);
		main.textContent = "";
		groups.forEach(function (group) {
			const section = document.createElement("section");
			const heading = group.find(function (el) { return /^H[12]$/.test(el.tagName); });
			if (heading && heading.id) {
				section.dataset.section = heading.id;
			}
			if (group[0].hasAttribute("data-own-section")) {
				section.className = "section-own";
			}
			if (landing && !section.className) {
				const body = document.createElement("div");
				body.className = "section-body";
				const wide = [];
				group.forEach(function (el) {
					if (el.tagName === "H2") section.appendChild(el);
					else if (el.matches(WIDE_BLOCKS)) {
						el.classList.add("section-wide");
						wide.push(el);
					} else body.appendChild(el);
				});
				if (body.children.length) section.appendChild(body);
				wide.forEach(function (el) { section.appendChild(el); });
			} else {
				group.forEach(function (el) { section.appendChild(el); });
			}
			main.appendChild(section);
		});
	}

	// Where there is no room for the contents column (styles.css, up to
	// 1000px), a button at the bottom edge takes its place: it names the
	// section being read and opens the contents as a sheet – the page's
	// sections first, then the handbook's chapters.
	function addTocSheet(main, heading, toc) {
		if (!window.HTMLDialogElement) return;
		const sections = Array.from(toc.querySelectorAll('a[href^="#"]'));
		const chapters = Array.from(toc.querySelectorAll("ol > li > a")).filter(function (a) { return !sections.includes(a); });
		const home = toc.querySelector(".toc-home");

		const button = document.createElement("button");
		button.type = "button";
		button.className = "toc-button";
		button.setAttribute("aria-haspopup", "dialog");
		button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6.5H20M9 12H20M9 17.5H20M4.5 6.5H4.51M4.5 12H4.51M4.5 17.5H4.51"/></svg><span></span>';

		const sheet = document.createElement("dialog");
		sheet.className = "toc-sheet";
		sheet.setAttribute("aria-label", localized("Contents"));
		function list(links) {
			const ul = document.createElement("ul");
			if (links.length > 8) ul.className = "is-long";
			links.forEach(function (link) {
				const li = document.createElement("li");
				li.appendChild(link.cloneNode(true));
				ul.appendChild(li);
			});
			return ul;
		}
		function title(content) {
			const p = document.createElement("p");
			p.className = "toc-sheet-title";
			p.append(content);
			return p;
		}
		const top = document.createElement("div");
		top.className = "toc-sheet-top";
		const h1 = heading.querySelector("h1");
		top.appendChild(title(h1 ? h1.textContent.trim() : localized("Contents")));
		const close = document.createElement("button");
		close.type = "button";
		close.className = "toc-sheet-close";
		close.setAttribute("aria-label", localized("Close"));
		close.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5"/></svg>';
		close.addEventListener("click", function () { sheet.close(); });
		top.appendChild(close);
		const body = document.createElement("div");
		body.className = "toc-sheet-body";
		if (sections.length) body.appendChild(list(sections));
		if (chapters.length) {
			const all = home.cloneNode(false);
			all.textContent = localized("All chapters");
			body.append(title(all), list(chapters));
		}
		sheet.append(top, body);
		document.body.append(button, sheet);

		button.addEventListener("click", function () {
			sync();
			sheet.showModal();
			body.scrollTop = 0;
		});
		// A click beside the sheet lands on the dialog itself. A link closes
		// it first, so that the page can scroll to the section.
		sheet.addEventListener("click", function (event) {
			if (event.target === sheet || event.target.closest("a")) sheet.close();
		});
		window.matchMedia("(min-width: 1001px)").addEventListener("change", function (event) {
			if (event.matches && sheet.open) sheet.close();
		});

		// The section being read: the last one whose heading has come up to
		// the upper third of the window.
		const label = button.querySelector("span");
		const links = Array.from(body.querySelectorAll('a[href^="#"]'));
		const targets = links.map(function (link) { return main.querySelector("#" + CSS.escape(link.hash.slice(1))); });
		let ticking = false;
		function sync() {
			ticking = false;
			let here = -1;
			targets.forEach(function (target, i) {
				if (target && target.getBoundingClientRect().top <= window.innerHeight / 3) here = i;
			});
			if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) here = links.length - 1;
			links.forEach(function (link, i) {
				if (i === here) link.setAttribute("aria-current", "location"); else link.removeAttribute("aria-current");
			});
			const name = here < 0 ? localized("Contents") : links[here].textContent;
			if (label.textContent === name) return;
			label.textContent = name;
			button.setAttribute("aria-label", here < 0 ? name : localized("Contents") + ": " + name);
		}
		function schedule() {
			if (ticking) return;
			ticking = true;
			requestAnimationFrame(sync);
		}
		window.addEventListener("scroll", schedule, { passive: true });
		window.addEventListener("resize", schedule);
		document.addEventListener("italify:rendered", schedule);
	}

	// Documentation pages (<main class="doc">: the handbook, the Python
	// API, the licence terms) get the landing page's wide layout: the
	// title and lede move into a grid-paper intro band, and below it the
	// page's table of contents (the generated handbook TOC or a
	// hand-written ```toc``` box) is pinned in a left column beside the
	// text. A page without a TOC gets the text column alone. Runs after
	// wrapSections and addChapterNav, so it only rearranges finished
	// sections – ids, anchors and section data stay as they are.
	function layoutDoc(main) {
		if (!main.classList.contains("doc")) return;
		const first = main.querySelector("section");
		const heading = document.createElement("div");
		heading.className = "doc-heading";
		if (first) {
			Array.from(first.children).forEach(function (el) {
				if (el.tagName === "H1" || (el.tagName === "P" && el.classList.contains("lede"))) {
					heading.appendChild(el);
				}
			});
		}
		const toc = main.querySelector(".toc");

		const intro = document.createElement("div");
		intro.className = "doc-intro";
		const introInner = document.createElement("div");
		introInner.className = "doc-grid";
		introInner.appendChild(heading);
		intro.appendChild(introInner);

		const layout = document.createElement("div");
		layout.className = "doc-grid doc-layout";
		const article = document.createElement("div");
		article.className = "doc-article";
		if (toc) {
			const side = document.createElement("div");
			side.className = "doc-side";
			side.appendChild(toc);
			layout.appendChild(side);
			addTocSheet(main, heading, toc);
		} else {
			introInner.classList.add("no-side");
			layout.classList.add("no-side");
		}
		Array.from(main.children).forEach(function (el) {
			// The first section may be left empty by the moves above.
			if (el === first && !el.children.length) return;
			article.appendChild(el);
		});
		layout.appendChild(article);
		main.textContent = "";
		main.appendChild(intro);
		main.appendChild(layout);
	}

	// Syntax-highlight fenced code with Prism, where it’s loaded (only the
	// Python API page pulls in vendor/prism.min.js). marked emits
	// `<code class="language-python">`, which Prism tokenises in place;
	// the token colours live in styles.css, not a vendored Prism theme.
	function highlightCode(main) {
		if (typeof Prism !== "undefined") Prism.highlightAllUnder(main);
	}

	// Clipboard + check glyphs for the copy button (Feather-style line icons,
	// inheriting currentColor so the button’s CSS controls them).
	var COPY_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
	var CHECK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

	function copyText(text) {
		if (navigator.clipboard && navigator.clipboard.writeText) {
			return navigator.clipboard.writeText(text);
		}
		// Fallback for non-secure contexts without the async Clipboard API.
		return new Promise(function (resolve, reject) {
			var ta = document.createElement("textarea");
			ta.value = text;
			ta.style.position = "fixed";
			ta.style.opacity = "0";
			document.body.appendChild(ta);
			ta.select();
			try { document.execCommand("copy"); resolve(); }
			catch (err) { reject(err); }
			finally { document.body.removeChild(ta); }
		});
	}

	// Give each Python sample a "Copy to clipboard" button. The <pre> is
	// wrapped in a positioned .code-block so the button stays pinned to the
	// corner regardless of horizontal scroll; clicking copies the raw code
	// and briefly swaps the clipboard glyph for a check.
	function addCopyButtons(main) {
		main.querySelectorAll("pre > code.language-python").forEach(function (code) {
			var pre = code.parentElement;
			if (pre.parentElement && pre.parentElement.classList.contains("code-block")) return;
			var wrap = document.createElement("div");
			wrap.className = "code-block";
			pre.parentNode.insertBefore(wrap, pre);
			wrap.appendChild(pre);

			var btn = document.createElement("button");
			btn.type = "button";
			btn.className = "copy-btn";
			btn.setAttribute("aria-label", "Copy to clipboard");
			btn.innerHTML = COPY_ICON;
			var timer;
			btn.addEventListener("click", function () {
				copyText(code.textContent.replace(/\n+$/, "")).then(function () {
					btn.classList.add("copied");
					btn.innerHTML = CHECK_ICON;
					btn.setAttribute("aria-label", "Copied");
					clearTimeout(timer);
					timer = setTimeout(function () {
						btn.classList.remove("copied");
						btn.innerHTML = COPY_ICON;
						btn.setAttribute("aria-label", "Copy to clipboard");
					}, 1600);
				});
			});
			wrap.appendChild(btn);
		});
	}

	/* ---- Theme switch -------------------------------------------------
	   The initial theme is set before paint by the inline script in each
	   page’s <head> (reads localStorage, else the OS preference). Here we
	   only wire the header button: flip <html data-theme>, persist the
	   choice, and keep the button’s labels in sync. */
	function initThemeToggle() {
		var btn = document.getElementById("theme-toggle");
		if (!btn) return;
		var root = document.documentElement;

		function sync() {
			var dark = root.getAttribute("data-theme") === "dark";
			var label = localized(dark ? "Switch to light mode" : "Switch to dark mode");
			btn.setAttribute("aria-label", label);
			btn.setAttribute("title", label);
			btn.setAttribute("aria-pressed", dark ? "true" : "false");
		}

		sync();
		btn.addEventListener("click", function () {
			var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
			root.setAttribute("data-theme", next);
			try { localStorage.setItem("italify-theme", next); } catch (e) {}
			sync();
		});
	}

	/* ---- Boot --------------------------------------------------------- */

	// To the section in the address – and to it again while the figures above
	// it arrive and take up their room, until the reader takes over.
	function scrollToSection(main) {
		const target = document.getElementById(location.hash.slice(1));
		if (!target) return;
		target.scrollIntoView();
		if (!window.ResizeObserver) return;
		const observer = new ResizeObserver(function () { target.scrollIntoView(); });
		function stop() { observer.disconnect(); }
		observer.observe(main);
		["wheel", "touchstart", "pointerdown", "keydown"].forEach(function (type) {
			window.addEventListener(type, stop, { once: true, passive: true });
		});
		setTimeout(stop, 3000);
	}

	async function render() {
		const main = document.querySelector("main[data-source]");
		if (!main) return;
		try {
			// no-cache: always revalidate so edits to the .md show on reload
			let response = await fetch(main.dataset.source.replace(/handbook\/(?=[\w-]+\.md$)/, language === "en" ? "$&" : "$&" + language + "/"), { cache: "no-cache" });
			// A chapter that isn’t translated yet is shown in English.
			if (response.status === 404 && language !== "en") {
				response = await fetch(main.dataset.source, { cache: "no-cache" });
				main.lang = "en";
			}
			if (!response.ok) throw new Error(response.status + " " + response.statusText);
			let markdown = await response.text();
			if (main.dataset.releaseNotes) {
				const notes = await fetch(main.dataset.releaseNotes, { cache: "no-cache" });
				if (!notes.ok) throw new Error(notes.status + " " + notes.statusText);
				markdown += releaseNotes(await notes.text());
			}
			main.innerHTML = marked.parse(preprocess(markdown));
			applyHeadingIds(main);
			wrapParams(main);
			wrapApiEntries(main);
			buildHandbookToc(main);
			wrapSections(main);
			addChapterNav(main);
			layoutDoc(main);
			applyKbd(main);
			joinPercent(main);
			highlightCode(main);
			addCopyButtons(main);
			// Let widget scripts (italify-demos.js) boot against the
			// freshly rendered DOM, whichever load order won.
			window.__italifyContentRendered = true;
			document.dispatchEvent(new CustomEvent("italify:rendered"));
			scrollToSection(main);
		} catch (error) {
			main.innerHTML =
				"<section><h1>Couldn’t load the page content.</h1>" +
				"<p>This site loads its text from Markdown files, which requires a web server. " +
				"If you opened the file directly, serve the folder instead, e.g.:</p>" +
				"<pre><code>python3 -m http.server --directory docs</code></pre>" +
				"<p><code>" + escapeHtml(String(error)) + "</code></p></section>";
		}
	}

	// The grid-paper bands slide up under the sticky header by its
	// height (--header-height in styles.css) – measured, rather than
	// trusting the stylesheet's figure.
	// The room the header takes in the page: its height less the
	// negative margin that hides the extra height of the taller bar at
	// the top (styles.css, .is-top) – the same figure in both states.
	function syncHeaderHeight() {
		var header = document.querySelector("header.site");
		if (!header) return;
		function set() {
			var room = header.getBoundingClientRect().height +
				(parseFloat(getComputedStyle(header).marginBottom) || 0);
			document.documentElement.style.setProperty("--header-height", Math.round(room) + "px");
		}
		set();
		if ("ResizeObserver" in window) new ResizeObserver(set).observe(header);
		else window.addEventListener("resize", set);
	}

	// Taller bar while the page sits at the very top, compact once it
	// scrolls (styles.css, .is-top). On the home page the bar's small
	// wordmark fades in only once the hero's big one has gone under the
	// bar (.wordmark-shown) – or, without a hero wordmark, once the page
	// leaves the top. Transitions switch on after the first frame, so the
	// initial state doesn't animate in.
	function initHeaderScroll() {
		var header = document.querySelector("header.site");
		if (!header || !document.body.classList.contains("page-landing")) return;
		var home = document.body.classList.contains("page-home");
		var ticking = false;
		function sync() {
			ticking = false;
			var atTop = window.scrollY <= 4;
			header.classList.toggle("is-top", atTop);
			if (!home) return;
			var heroMark = document.querySelector(".hero-wordmark");
			header.classList.toggle("wordmark-shown", heroMark
				? heroMark.getBoundingClientRect().bottom <= header.getBoundingClientRect().bottom
				: !atTop);
		}
		function schedule() {
			if (!ticking) {
				ticking = true;
				requestAnimationFrame(sync);
			}
		}
		sync();
		window.addEventListener("scroll", schedule, { passive: true });
		if (home) {
			window.addEventListener("resize", schedule);
			// The hero is rendered from Markdown after boot.
			document.addEventListener("italify:rendered", schedule);
		}
		requestAnimationFrame(function () {
			requestAnimationFrame(function () { header.classList.add("is-ready"); });
		});
	}

	// On a narrow screen the nav links are a menu dropping from the bar
	// (styles.css, .nav-toggle). It closes on Escape, on a tap beside it,
	// on a link, when the focus leaves it and when the window gets wide
	// enough for the row of links.
	function initNavMenu() {
		var btn = document.getElementById("nav-toggle");
		var nav = document.getElementById("site-nav");
		if (!btn || !nav) return;

		function setOpen(open) {
			nav.classList.toggle("is-open", open);
			btn.setAttribute("aria-expanded", open ? "true" : "false");
		}
		function outside(target) {
			return !target || !(nav.contains(target) || btn.contains(target));
		}

		btn.addEventListener("click", function () {
			setOpen(!nav.classList.contains("is-open"));
		});
		nav.addEventListener("click", function (event) {
			if (event.target.closest("a")) setOpen(false);
		});
		nav.addEventListener("focusout", function (event) {
			if (event.relatedTarget && outside(event.relatedTarget)) setOpen(false);
		});
		document.addEventListener("pointerdown", function (event) {
			if (outside(event.target)) setOpen(false);
		});
		document.addEventListener("keydown", function (event) {
			if (event.key !== "Escape" || !nav.classList.contains("is-open")) return;
			setOpen(false);
			btn.focus();
		});
		window.matchMedia("(max-width: 700px)").addEventListener("change", function () {
			setOpen(false);
		});
	}

	// The handbook’s languages, beside the wordmark: small capitals as high
	// as its x-height (styles.css, .lang-switch). Only the handbook has them.
	// The switch fades in on the way into it, and out on the way to another
	// page.
	function initLanguageSwitch() {
		const mark = document.querySelector("header.site .wordmark");
		if (!mark) return;
		let cameFromHandbook = false;
		try { cameFromHandbook = sessionStorage.getItem("italify-from-handbook") === "yes"; } catch (e) {}
		window.addEventListener("pagehide", function () {
			try { sessionStorage.setItem("italify-from-handbook", inHandbook ? "yes" : "no"); } catch (e) {}
		});
		if (!inHandbook && !cameFromHandbook) return;

		const shown = inHandbook ? language : [storedLanguage()].find(isLanguage) || "en";
		const root = document.createElement("div");
		root.className = "lang-switch" + (inHandbook && !cameFromHandbook ? " is-away" : "");
		const button = document.createElement("button");
		button.type = "button";
		button.className = "lang-button";
		button.setAttribute("aria-expanded", "false");
		button.setAttribute("aria-controls", "lang-menu");
		const menu = document.createElement("ul");
		menu.className = "lang-menu";
		menu.id = "lang-menu";
		LANGUAGES.forEach(function (l) {
			// The button names the language shown, the menu the others.
			if (l[0] === shown) {
				button.innerHTML = '<span>' + l[0] + '</span><svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1L5 5L9 1"/></svg>';
				button.setAttribute("aria-label", localized("Language") + ": " + l[1]);
				return;
			}
			const item = document.createElement("li"), link = document.createElement("a");
			link.href = addressIn(l[0]);
			link.lang = link.hreflang = l[0];
			link.textContent = l[0];
			link.setAttribute("aria-label", l[1]);
			link.addEventListener("click", function (event) {
				if (event.metaKey || event.ctrlKey || event.shiftKey) return;
				event.preventDefault();
				setOpen(false);
				switchTo(l[0]);
			});
			item.appendChild(link);
			menu.appendChild(item);
		});
		root.append(button, menu);
		mark.after(root);
		// Two frames on, so that the change is a transition.
		requestAnimationFrame(function () {
			requestAnimationFrame(function () { root.classList.toggle("is-away", !inHandbook); });
		});
		if (!inHandbook) {
			root.inert = true;
			setTimeout(function () { root.remove(); }, 600);
			return;
		}

		function setOpen(open) {
			root.classList.toggle("is-open", open);
			button.setAttribute("aria-expanded", open ? "true" : "false");
		}
		// The same page in the other language, at the section being read.
		function switchTo(code) {
			storeLanguage(code);
			const url = addressIn(code);
			url.hash = Array.from(document.querySelectorAll("main :is(h2, h3, h4)[id]")).reduce(function (here, heading) {
				return heading.getBoundingClientRect().top <= window.innerHeight / 3 ? heading.id : here;
			}, "");
			location.replace(url);
		}
		button.addEventListener("click", function () { setOpen(!root.classList.contains("is-open")); });
		root.addEventListener("focusout", function (event) {
			if (event.relatedTarget && !root.contains(event.relatedTarget)) setOpen(false);
		});
		document.addEventListener("pointerdown", function (event) {
			if (!root.contains(event.target)) setOpen(false);
		});
		document.addEventListener("keydown", function (event) {
			if (event.key !== "Escape" || !root.classList.contains("is-open")) return;
			setOpen(false);
			button.focus();
		});
		// Kept in the browser’s memory while another language was chosen.
		window.addEventListener("pageshow", function (event) {
			const stored = storedLanguage();
			if (event.persisted && isLanguage(stored) && stored !== language) location.replace(addressIn(stored));
		});
	}

	// Hand-written documentation pages (<main class="doc"> without a
	// data-source: the trial and purchase pages) get the same layout as
	// the Markdown ones, straight away.
	function layoutStaticDoc() {
		var main = document.querySelector("main.doc:not([data-source])");
		if (main) layoutDoc(main);
	}

	function boot() {
		localizePage();
		if (inHandbook) history.replaceState(history.state, "", addressIn(language));
		initLanguageSwitch();
		initThemeToggle();
		initNavMenu();
		initHeaderScroll();
		syncHeaderHeight();
		layoutStaticDoc();
		render();
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", boot);
	} else {
		boot();
	}
})();
