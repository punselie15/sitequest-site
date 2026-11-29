/* =====================================================================
   Richer demo sites (2026-11-29).
   1. Every concept belongs to one of the four packages.
   2. The thinnest ones get their own hero layout.
   3. Every concept grows sections with its package:
        Basic      one calm page: hero, what they do, visit + one review
        Essential  + story, photo gallery, reviews
        Business   + numbers, how it works, prices, questions, booking form
        Signature  + full-screen story, moving type, team, journal, big footer
   Copy comes from concepts-content.js (CONTENT). Colours and fonts come from
   each concept, so every site keeps its own look; "skins" add its character.
   ===================================================================== */
(function () {
  const TIERS = {
    Basic: "portfolio cleaning personal tattoo therapist yoga translator plumber movers icecream tacos barber foodblog farm physio books community driving nails fiesta",
    Essential: "sushi beauty bakery dental construction education photo pets records cinema fridge garage daycare dance podcast florist bnb garden vet pizza lingo nimbus rialto",
    Business: "restaurant finance realestate fitness travel shop legal gallery pocketly spa charity hirehaven shieldly arcade brewery solar cowork cocktail bikes skincare climbing cyber kaleido",
    Signature: "fashion hotel tech auto events interior architecture agency museum quill aurelia winery venue freight esports club audio floatly gilded",
  };
  Object.entries(TIERS).forEach(([pk, ids]) => ids.split(" ").forEach(id => { const s = SITES.find(x => x.id === id); if (s) s.pk = pk; }));
  const LEVEL = { Basic: 0, Essential: 1, Business: 2, Signature: 3 };

  const HEROES = {
    fashion: "maison", legal: "chambers",
    architecture: "monograph", interior: "monograph", photo: "monograph", portfolio: "monograph",
    realestate: "overlay", dental: "overlay", driving: "overlay",
    beauty: "arch", bakery: "arch", yoga: "arch", therapist: "arch",
    cleaning: "blocks", physio: "blocks", translator: "blocks", personal: "blocks",
    pets: "cluster", vet: "cluster", community: "cluster",
    construction: "poster", events: "poster", dance: "poster",
  };
  SITES.forEach(s => { if (HEROES[s.id]) s.layout = HEROES[s.id]; });
  Object.assign(LAYOUT_LABEL, { maison: "Fashion house", chambers: "Professional firm", monograph: "Studio portfolio", overlay: "Search first", arch: "Boutique", blocks: "Colour block", cluster: "Neighbourhood", poster: "Poster" });

  const SKIN = {
    "Editorial": "lux", "Luxury": "lux", "Art Deco": "lux",
    "Minimalist": "min", "Swiss": "min", "Scandinavian": "min",
    "Bold typography": "bold", "Brutalist": "bold", "Maximalist": "bold", "Retro": "bold",
    "Playful": "soft", "Y2K": "soft", "Organic": "soft", "Gradient": "soft",
    "Corporate": "tech", "Bento grid": "tech", "Futuristic": "tech", "Glassmorphism": "tech", "Neon / Dark mode": "tech",
    "Cinematic": "cine",
  };

  const hash = str => { let h = 7; for (const ch of str) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  const pick = (s, salt, n) => hash(s.id + salt) % n;
  const hasPhotos = s => typeof PHOTOS !== "undefined" && !!PHOTOS[s.id];

  // Every field has a fallback, so a concept without copy still renders.
  function copy(s) {
    const c = (typeof CONTENT !== "undefined" && CONTENT[s.id]) || {};
    const items = s.items || [];
    return Object.assign({
      word: s.name.split(" ")[0], intro: s.sub || "", story: [s.h2 || "How we work", s.aboutText || s.sub || ""],
      stats: [["12", "Years"], ["4.9", "Average rating"], ["2", "Day reply"], ["100%", "Care"]],
      steps: items.slice(0, 4).map(i => [i[0], i[1]]), reviews: [], faq: [], plans: [], team: [], journal: [],
      words: items.map(i => i[0]), visit: { address: s.city || "Amsterdam", hours: [["Mon – Fri", "09:00 – 18:00"], ["Saturday", "10:00 – 16:00"], ["Sunday", "Closed"]] },
      news: s.band || "Stay in the loop.",
    }, c);
  }

  /* ------------------------------------------------------------ shared bits */
  const links = (s, from = 0, to = 6) => {
    const n = s.nav || [];
    const all = [["s1", n[0] || "Services"], ["s2", n[1] || "About"], ["x-reviews", "Reviews"], ["x-prices", "Prices"], ["x-faq", "FAQ"], ["x-journal", "Journal"]];
    return all.slice(from, Math.min(to, [3, 4, 5, 6][LEVEL[s.pk]])).map(([id, t]) => `<a data-goto="${id}">${t}</a>`).join("");
  };
  const xnav = (s, cls = "") => `<nav class="m-nav x-nav ${cls}"><a class="m-logo" data-goto="top"><i></i>${s.name}</a><div class="m-links">${links(s)}</div><a class="m-btn" data-demo>${s.cta || "Get in touch"}</a><button class="m-burger" data-demo aria-label="Menu"><i></i><i></i><i></i></button></nav>`;
  const head = (kick, title, extra = "") => `<div class="x-head"><div><span class="x-kick">${kick}</span><h2 class="m-h2">${title}</h2></div>${extra}</div>`;
  const stars = `<span class="x-stars" aria-label="5 out of 5">★★★★★</span>`;
  const lines = t => String(t || "").split("|").join(" ");
  const price = (it, i, base) => it[2] || "€" + (base + i * 20);
  // giant words shrink with their length so they never run off the page
  const fit = (t, max, room = 80) => `font-size:${Math.min(max, room / (Math.max(3, String(t).length) * .76)).toFixed(2)}cqi`;

  /* ------------------------------------------------------------ hero layouts */
  Object.assign(LAYOUTS, {
    /* Fashion house: portrait pair around a giant name, a numbered lookbook and a dark atelier chapter. */
    maison: s => {
      const c = copy(s), [first, ...rest] = s.name.split(" ");
      return `
      <div class="mz" id="top">
        <div class="m-in mz-top"><div class="m-links">${links(s, 0, 3)}</div><a class="mz-logo" data-goto="top">${s.name}</a><div class="m-links mz-right"><a data-demo>${s.city || "Paris"}</a><a data-demo>Bag (2)</a></div><button class="m-burger" data-demo aria-label="Menu"><i></i><i></i><i></i></button></div>
        <header class="m-in mz-hero">
          <div class="mz-a">${A(s, 0)}<span class="mz-cap">Look 01 · ${s.items[0][0]}</span></div>
          <div class="mz-title"><span class="x-kick">${s.kicker || "Autumn / Winter"}</span><h1>${first}<em>${rest.join(" ")}</em></h1><p>${s.sub}</p><a class="m-btn" data-demo>${s.cta}</a></div>
          <div class="mz-b">${A(s, 1)}<span class="mz-cap">Look 02 · ${(s.items[1] || s.items[0])[0]}</span></div>
        </header>
        <div class="m-in mz-season"><span>Collection No. 08</span><i></i><span>${c.words.slice(0, 3).join(" · ")}</span><i></i><span>Made in small runs</span></div>
      </div>
      <section class="m-sec" id="s1"><div class="m-in">
        ${head("The lookbook", s.h2 || "A slower kind of good.", `<a class="x-more" data-demo>View all looks</a>`)}
        <div class="mz-look">${s.items.slice(0, 4).map((it, i) => `<figure data-demo>${A(s, i + 2)}<figcaption><i>${String(i + 1).padStart(2, "0")}</i><b>${it[0]}</b><span>${it[1]}</span><em>${price(it, i, 240)}</em></figcaption></figure>`).join("")}</div>
      </div></section>
      <section class="mz-dark" id="s2">
        <div class="mz-dark__img">${A(s, 6)}</div>
        <div class="mz-dark__txt"><span class="x-kick">The atelier</span><h2>${c.story[0]}</h2><p>${c.story[1]}</p><a class="x-more" data-demo>Visit the atelier</a></div>
      </section>
      <section class="m-sec" id="s3"><div class="m-in mz-edit">
        <div class="mz-edit__big" data-demo>${A(s, 3)}<div><b>${(s.items[2] || s.items[0])[0]}</b><span>${price(s.items[2] || s.items[0], 2, 240)}</span></div></div>
        <div class="mz-edit__side"><span class="x-kick">The edit</span><h2 class="m-h2">${c.word}</h2><p>${c.intro}</p>
          <div class="mz-edit__two">${[4, 5].map((p, i) => `<figure data-demo>${A(s, p)}<figcaption><b>${(s.items[i] || s.items[0])[0]}</b><span>${price(s.items[i] || s.items[0], i, 180)}</span></figcaption></figure>`).join("")}</div></div>
      </div></section>
      ${foot(s)}`;
    },

    /* Professional firm: a solid colour column with the promise, a tall photo and the practice areas as a ledger. */
    chambers: s => `
      <div id="top"><div class="m-in">${xnav(s)}</div>
        <header class="ch-hero">
          <div class="ch-panel"><span class="x-kick">${s.kicker || s.industry}</span><h1 class="m-h1">${lines(s.headline)}</h1><p>${s.sub}</p><div class="m-acts"><a class="m-btn" data-demo>${s.cta}</a><a class="x-more" data-goto="s1">Practice areas</a></div></div>
          <div class="ch-img">${A(s, 0)}</div>
        </header></div>
      <section class="m-sec" id="s1"><div class="m-in">${head("Practice areas", s.h2 || "Where we help")}
        <div class="ch-ledger">${s.items.slice(0, 4).map((it, i) => `<div data-demo><span>${["I", "II", "III", "IV"][i]}</span><b>${it[0]}</b><p>${it[1]}</p><em>→</em></div>`).join("")}</div></div></section>
      <section class="m-sec" id="s2" style="padding-top:0"><div class="m-in ch-two">${A(s, 1)}${A(s, 2)}<div class="ch-quote"><p>${copy(s).intro}</p><a class="x-more" data-demo>Meet the partners</a></div></div></section>
      <section id="s3"></section>${foot(s)}`,

    /* Studio portfolio: four arrangements, one per concept. */
    monograph: s => {
      const v = { architecture: "index", interior: "duo", photo: "film", portfolio: "wall" }[s.id] || "index";
      const cap = i => (s.items[i % s.items.length] || ["Project", ""]);
      const heroes = {
        index: `<header class="mg-index">${A(s, 0)}<div class="m-in"><h1>${s.name}</h1><p>${s.sub}</p></div></header>`,
        duo: `<header class="mg-duo">${A(s, 0)}${A(s, 1)}<div class="mg-card"><span class="x-kick">${s.kicker || s.industry}</span><h1>${lines(s.headline)}</h1><p>${s.sub}</p><a class="m-btn" data-demo>${s.cta}</a></div></header>`,
        film: `<header class="mg-film"><div class="mg-strip">${[0, 1, 2, 3, 4].map(i => A(s, i)).join("")}</div><div class="m-in mg-film__t"><h1>${lines(s.headline)}</h1><div><p>${s.sub}</p><a class="m-btn" data-demo>${s.cta}</a></div></div></header>`,
        wall: `<header class="mg-wall m-in"><h1>${s.name.split(" ").map(w => `<span>${w}</span>`).join("")}</h1><div><p>${lines(s.headline)} ${s.sub}</p><a class="m-btn" data-demo>${s.cta}</a></div></header>`,
      };
      return `
      <div id="top" class="mg mg--${v}"><div class="m-in">${xnav(s)}</div>${heroes[v]}</div>
      <section class="m-sec" id="s1"><div class="m-in">${head("Selected work", s.h2 && s.h2.length < 40 ? s.h2 : "Projects")}
        <div class="mg-grid">${[0, 1, 2, 3, 4].map(i => `<figure data-demo>${A(s, i + 2)}<figcaption><b>${cap(i)[0]}</b><span>${cap(i)[1]}</span><em>${2026 - (i % 3)}</em></figcaption></figure>`).join("")}</div></div></section>
      <section class="m-sec" id="s2" style="padding-top:0"><div class="m-in mg-table">${s.items.slice(0, 4).map((it, i) => `<div data-demo><span>${String(i + 1).padStart(2, "0")}</span><b>${it[0]}</b><span>${it[1]}</span><em>View</em></div>`).join("")}</div></section>
      <section id="s3"></section>${foot(s)}`;
    },

    /* Search first: full photo, headline, and a working-looking card that starts the visit. */
    overlay: s => {
      const f = {
        realestate: ["Area", "Budget", "Rooms", "Utrecht Oost", "Up to €450k", "3 or more"],
        dental: ["Treatment", "Day", "Time", "Check-up", "This week", "After 17:00"],
        driving: ["Lesson", "Gearbox", "Start", "Trial lesson", "Automatic", "Next week"],
      }[s.id] || ["What", "When", "Who", "Choose", "Soon", "Anyone"];
      return `
      <div class="ov" id="top">${A(s, 0)}<div class="m-in">${xnav(s, "on-photo")}<div class="ov-t"><span class="x-kick">${s.kicker || s.city || s.industry}</span><h1 class="m-h1">${lines(s.headline)}</h1><p>${s.sub}</p></div></div></div>
      <div class="m-in"><div class="ov-card">${[0, 1, 2].map(i => `<label data-demo><span>${f[i]}</span><b>${f[i + 3]}</b></label>`).join("")}<a class="m-btn" data-demo>${s.cta}</a></div></div>
      <section class="m-sec" id="s1"><div class="m-in">${head("What we do", s.h2 || "Everything in one place")}
        <div class="ov-cards">${s.items.slice(0, 3).map((it, i) => `<article data-demo>${A(s, i + 1)}<div><b>${it[0]}</b><p>${it[1]}</p><span>${it[2] || "Read more →"}</span></div></article>`).join("")}</div></div></section>
      <section id="s2"></section><section id="s3"></section>${foot(s)}`;
    },

    /* Boutique: centred headline, three arched windows and a price list set like a menu card. */
    arch: s => `
      <div class="m-in ar" id="top">${xnav(s)}
        <header class="ar-head"><span class="x-kick">${s.kicker || s.industry}</span><h1 class="m-h1">${lines(s.headline)}</h1><p class="m-lead">${s.sub}</p><div class="m-acts"><a class="m-btn" data-demo>${s.cta}</a><a class="m-btn o" data-goto="s1">See the list</a></div></header>
        <div class="ar-arches">${A(s, 1)}${A(s, 0)}${A(s, 2)}<span class="ar-seal"><b>${copy(s).stats[0][0]}</b><small>${copy(s).stats[0][1]}</small></span></div></div>
      <section class="m-sec" id="s1"><div class="m-in ar-list"><div>${A(s, 3)}</div><div><span class="x-kick">${s.h2 || "The list"}</span>
        <ul>${s.items.slice(0, 4).map((it, i) => `<li data-demo><div><b>${it[0]}</b><small>${it[1]}</small></div><i></i><em>${price(it, i, 18)}</em></li>`).join("")}</ul><a class="m-btn" data-demo>${s.cta}</a></div></div></section>
      <section id="s2"></section><section id="s3"></section>${foot(s)}`,

    /* Colour block: a confident colour half with checklist, photo half with proof chips. */
    blocks: s => {
      const c = copy(s);
      return `
      <div id="top"><div class="m-in">${xnav(s)}</div>
        <header class="bl-hero m-in"><div class="bl-block"><span class="x-kick">${s.kicker || s.industry}</span><h1 class="m-h1">${lines(s.headline)}</h1><p>${s.sub}</p>
            <ul>${s.items.slice(0, 3).map(it => `<li>${it[0]}</li>`).join("")}</ul><a class="m-btn" data-demo>${s.cta}</a></div>
          <div class="bl-img">${A(s, 0)}<span class="bl-chip bl-chip--a"><b>${c.stats[0][0]}</b>${c.stats[0][1]}</span><span class="bl-chip bl-chip--b"><b>${c.stats[1][0]}</b>${c.stats[1][1]}</span></div></header></div>
      <section class="m-sec" id="s1"><div class="m-in">${head("What we do", s.h2 || "Pick what you need")}
        <div class="bl-rows">${s.items.slice(0, 4).map((it, i) => `<article data-demo><span>${String(i + 1).padStart(2, "0")}</span>${A(s, i + 1)}<div><b>${it[0]}</b><p>${it[1]}</p></div><em>→</em></article>`).join("")}</div></div></section>
      <section id="s2"></section><section id="s3"></section>${foot(s)}`;
    },

    /* Neighbourhood: a friendly cluster of photos with a sticker, and rounded colour cards. */
    cluster: s => `
      <div class="m-in" id="top">${xnav(s)}
        <header class="cl-hero"><div><span class="x-kick">${s.kicker || s.city || s.industry}</span><h1 class="m-h1">${lines(s.headline)}</h1><p class="m-lead">${s.sub}</p><div class="m-acts"><a class="m-btn" data-demo>${s.cta}</a><a class="m-btn o" data-goto="s1">What we do</a></div></div>
          <div class="cl-pics">${A(s, 0)}${A(s, 1)}${A(s, 2)}<span class="cl-stk">${copy(s).words[0]}</span></div></header></div>
      <section class="m-sec" id="s1"><div class="m-in">${head("What we do", s.h2 || "Come and see")}
        <div class="cl-cards">${s.items.slice(0, 4).map((it, i) => `<article data-demo>${A(s, i + 3)}<b>${it[0]}</b><p>${it[1]}</p></article>`).join("")}</div></div></section>
      <section id="s2"></section><section id="s3"></section>${foot(s)}`,

    /* Poster: huge type on a full photo, a slanted tape of words and a line-up grid. */
    poster: s => {
      const words = String(s.headline).split(/\||(?<=\.)\s+/).filter(Boolean);
      return `
      <div class="po" id="top">${A(s, 0)}<div class="m-in">${xnav(s, "on-photo")}<h1>${words.map(w => `<span>${w}</span>`).join("")}</h1><div class="po-foot"><p>${s.sub}</p><a class="m-btn" data-demo>${s.cta}</a></div></div></div>
      <div class="po-tape"><div>${Array(2).fill(copy(s).words.map(w => `<span>${w}</span><span>✕</span>`).join("")).join("")}</div></div>
      <section class="m-sec" id="s1"><div class="m-in">${head(s.kicker || "The line-up", s.h2 || "What’s on")}
        <div class="po-grid">${s.items.slice(0, 4).map((it, i) => `<article data-demo>${A(s, i + 1)}<span>${String(i + 1).padStart(2, "0")}</span><div><b>${it[0]}</b><p>${it[1]}</p></div></article>`).join("")}</div></div></section>
      <section id="s2"></section><section id="s3"></section>${foot(s)}`;
    },
  });

  /* ------------------------------------------------------------ package sections */
  const T = (s, salt, list) => list[pick(s, salt, list.length)];

  const X = {
    intro(s, c) {
      const v = pick(s, "intro", 2);
      return v === 0
        ? `<section class="m-sec x-intro" id="x-story"><div class="m-in x-intro__split"><div class="x-intro__pic">${A(s, 4)}</div><div><span class="x-kick">${T(s, "ik", ["Our story", "Who we are", "The idea", "Behind the door"])}</span><h2 class="m-h2">${c.story[0]}</h2><p class="x-big">${c.intro}</p><p>${c.story[1]}</p><a class="x-more" data-demo>Read more</a></div></div></section>`
        : `<section class="m-sec x-intro" id="x-story"><div class="m-in x-intro__center"><span class="x-kick">${c.story[0]}</span><p class="x-state">${c.intro}</p><p>${c.story[1]}</p>${hasPhotos(s) ? `<div class="x-intro__pair">${A(s, 5)}${A(s, 6)}</div>` : ""}</div></section>`;
    },
    gallery(s, c) {
      if (!hasPhotos(s)) return "";
      const v = ["mosaic", "strip", "collage"][s.pk === "Signature" ? 1 : pick(s, "gal", 3)];
      const n = v === "mosaic" ? 6 : v === "strip" ? 5 : 3;
      return `<section class="m-sec x-gal x-gal--${v}" id="x-gallery"><div class="m-in">${head(T(s, "gk", ["Gallery", "In pictures", "Lately", "A closer look"]), c.word)}
        <div class="x-gal__grid">${Array.from({ length: n }, (_, i) => `<figure data-demo>${A(s, i + 2)}<figcaption>${c.words[i % c.words.length]}</figcaption></figure>`).join("")}</div></div></section>`;
    },
    stats(s, c) {
      return `<section class="x-stats x-stats--${pick(s, "st", 2)}"><div class="m-in">${c.stats.slice(0, 4).map(x => `<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div></section>`;
    },
    steps(s, c) {
      if (!c.steps.length) return "";
      const v = pick(s, "steps", 2) ? "line" : "cols";
      return `<section class="m-sec x-steps x-steps--${v}" id="x-steps"><div class="m-in">${head("How it works", T(s, "sk", ["From first hello to done", "Four simple steps", "What happens next", "Easy from the start"]))}
        <ol>${c.steps.slice(0, 4).map((x, i) => `<li><i>${i + 1}</i><b>${x[0]}</b><p>${x[1]}</p></li>`).join("")}</ol></div></section>`;
    },
    plans(s, c) {
      if (!c.plans.length) return "";
      const v = pick(s, "plans", 2) ? "table" : "cards";
      return `<section class="m-sec x-plans x-plans--${v}" id="x-prices"><div class="m-in">${head("Prices", T(s, "pk", ["Clear from the start", "Choose your way in", "Simple pricing", "No surprises"]))}
        <div class="x-plans__list">${c.plans.slice(0, 3).map((p, i) => `<article class="${i === 1 ? "is-top" : ""}"><div class="x-plans__top"><b>${p[0]}</b><strong>${p[1]}</strong></div><p>${p[2]}</p><ul>${(p[3] || []).map(f => `<li>${f}</li>`).join("")}</ul><a class="m-btn${i === 1 ? "" : " o"}" data-demo>${s.cta || "Choose"}</a></article>`).join("")}</div></div></section>`;
    },
    reviews(s, c) {
      if (!c.reviews.length) return "";
      const v = ["cards", "spot", "lines"][pick(s, "rev", 3)];
      return `<section class="m-sec x-rev x-rev--${v}" id="x-reviews"><div class="m-in">${head("Reviews", T(s, "rk", ["Kind words", "In their words", "What people say", "Word of mouth"]))}
        <div class="x-rev__list">${c.reviews.slice(0, 3).map(r => `<blockquote>${stars}<p>“${r[0]}”</p><footer><b>${r[1]}</b><span>${r[2]}</span></footer></blockquote>`).join("")}</div></div></section>`;
    },
    faq(s, c) {
      if (!c.faq.length) return "";
      return `<section class="m-sec x-faq x-faq--${pick(s, "faq", 2)}" id="x-faq"><div class="m-in">${head("Questions", T(s, "fk", ["Good to know", "Before you ask", "Asked often", "The practical bits"]))}
        <div class="x-faq__list">${c.faq.slice(0, 4).map((f, i) => `<details${i === 0 ? " open" : ""}><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("")}</div></div></section>`;
    },
    visit(s, c, compact) {
      const r = c.reviews[0];
      return `<section class="m-sec x-visit${compact ? " x-visit--compact" : ""}" id="x-visit"><div class="m-in">
        <div class="x-map" aria-hidden="true"><i></i></div>
        <div class="x-visit__info"><span class="x-kick">Visit</span><h2 class="m-h2">${c.visit.address}</h2>
          <dl>${c.visit.hours.map(h => `<div><dt>${h[0]}</dt><dd>${h[1]}</dd></div>`).join("")}</dl><a class="m-btn" data-demo>${s.cta || "Get in touch"}</a></div>
        ${compact && r ? `<blockquote class="x-visit__q" id="x-reviews">${stars}<p>“${r[0]}”</p><footer><b>${r[1]}</b><span>${r[2]}</span></footer></blockquote>` : ""}
      </div></section>`;
    },
    booking(s, c) {
      return `<section class="m-sec x-book" id="x-visit"><div class="m-in x-book__box">
        <div><span class="x-kick">Get in touch</span><h2 class="m-h2">${s.band || c.news}</h2><p>${c.visit.address}</p><dl>${c.visit.hours.map(h => `<div><dt>${h[0]}</dt><dd>${h[1]}</dd></div>`).join("")}</dl></div>
        <div class="x-form"><label>Your name<input placeholder="Name" aria-label="Your name"></label><label>Email<input placeholder="you@example.com" aria-label="Email"></label>
          <label class="is-wide">What can we do for you?<span class="x-opts">${c.words.slice(0, 4).map((w, i) => `<b class="${i === 0 ? "is-on" : ""}" data-demo>${w}</b>`).join("")}</span></label>
          <label class="is-wide">Message<textarea rows="3" placeholder="Tell us a little" aria-label="Message"></textarea></label><a class="m-btn is-wide" data-demo>${s.cta || "Send"}</a></div>
      </div></section>`;
    },
    cinema(s, c) {
      return `<section class="x-cine">${hasPhotos(s) ? A(s, 3) : A(s, 0)}<div class="m-in"><span class="x-kick">${c.story[0]}</span><b style="${fit(c.word, 17)}">${c.word}</b><p>${c.intro}</p><a class="x-more" data-demo>Watch the story</a></div></section>`;
    },
    marquee(s, c) {
      return `<div class="x-marq"><div>${Array(2).fill(c.words.map((w, i) => `<span class="${i % 2 ? "o" : ""}">${w}</span><i>✦</i>`).join("")).join("")}</div></div>`;
    },
    team(s, c) {
      if (!c.team.length) return "";
      return `<section class="m-sec x-team" id="x-team"><div class="m-in">${head("People", T(s, "tk", ["Who you’ll meet", "The team", "Our people", "Behind the work"]))}
        <div class="x-team__list">${c.team.slice(0, 3).map((p, i) => `<figure><div class="x-av" data-i="${p[0].split(" ").map(w => w[0]).join("").slice(0, 2)}">${hasPhotos(s) ? A(s, i + 5) : ""}</div><figcaption><b>${p[0]}</b><span>${p[1]}</span></figcaption></figure>`).join("")}</div></div></section>`;
    },
    journal(s, c) {
      if (!c.journal.length) return "";
      return `<section class="m-sec x-journal" id="x-journal"><div class="m-in">${head("Journal", T(s, "jk", ["Notes from us", "Latest writing", "Worth a read", "From the journal"]), `<a class="x-more" data-demo>All articles</a>`)}
        <div class="x-journal__list">${c.journal.slice(0, 3).map((j, i) => `<article data-demo>${A(s, i + 4)}<span>${j[1]} · ${j[2]}</span><b>${j[0]}</b></article>`).join("")}</div></div></section>`;
    },
    megafoot(s, c) {
      return `<footer class="x-foot"><div class="m-in"><div class="x-foot__news"><h2 class="m-h2">${c.news}</h2><div class="x-sub"><input placeholder="Your email" aria-label="Your email"><a class="m-btn" data-demo>Subscribe</a></div></div>
        <div class="x-foot__cols"><div><b>${s.name}</b><span>${c.visit.address}</span></div><div><b>Explore</b>${(s.nav || ["Services", "About", "Contact"]).map(n => `<a data-demo>${n}</a>`).join("")}</div><div><b>Open</b>${c.visit.hours.map(h => `<span>${h[0]} · ${h[1]}</span>`).join("")}</div><div><b>Follow</b><a data-demo>Instagram</a><a data-demo>LinkedIn</a><a data-demo>Pinterest</a></div></div>
        <div class="x-foot__word" style="${fit(s.name, 12.5, 92)}">${s.name}</div><small>© 2026 ${s.name} · fictional demo by SiteQuest Studio</small></div></footer>`;
    },
  };

  const PLAN = [
    ["visit-compact"],
    ["intro", "gallery", "reviews", "visit"],
    ["intro", "stats", "gallery", "steps", "plans", "reviews", "faq", "booking"],
    ["cinema", "intro", "gallery", "stats", "steps", "marquee", "team", "plans", "journal", "reviews", "faq", "booking", "megafoot"],
  ];

  const baseRender = renderSite;
  renderSite = function (s, opts = {}) {
    // headlines written for the "stack" layouts use | as a line break
    if (s.layout !== "stack" && s.layout !== "maximal" && s.layout !== "poster" && String(s.headline).includes("|")) s = Object.assign({}, s, { headline: lines(s.headline) });
    let html = baseRender(s, opts);
    const level = LEVEL[s.pk] ?? 1;
    const name = (opts.name || "").trim();
    const safe = name.replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
    const ss = Object.assign({}, s, { _w: opts.thumb ? 700 : 1400, c: Object.assign({}, s.c, opts.override || {}) });
    const c = copy(s);
    let plan = PLAN[level].slice();
    // not every site tells its story in the same order
    if (level === 1 && pick(s, "order", 2)) plan = ["gallery", "intro", "reviews", "visit"];
    if (level === 2 && pick(s, "order", 2)) plan = ["stats", "intro", "steps", "gallery", "reviews", "plans", "faq", "booking"];
    // cards only show the top of a page: build less for them
    if (opts.thumb) plan = plan.filter(k => k !== "megafoot").slice(0, 3);
    let extra = plan.map(k => (k === "visit-compact" ? X.visit(ss, c, true) : X[k](ss, c))).join("");
    if (safe) extra = extra.split(s.name).join(safe);
    const at = html.lastIndexOf('<div class="m-in m-foot"');
    if (at >= 0) {
      const mega = plan.includes("megafoot");
      const tail = html.slice(at);
      // Signature sites end with their own large footer instead of the small one
      html = html.slice(0, at) + extra + (mega ? "</div>" : tail);
    } else html = html.replace(/<\/div>$/, extra + "</div>");
    const skin = SKIN[s.style] || "min";
    return html.replace('class="ms ', `class="ms tier-${level} sk-${skin} x-${s.id} `);
  };
})();
