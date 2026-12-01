/* "See it first. Pay later." — the logo draws itself, one step at a time.
   Steps 1–4: the camera is zoomed in and follows the pen as each quarter of the ring is drawn.
   Step 5 ("You pay"): it zooms out, the cursor glides into the open spot and clicks the logo complete ("It’s yours.").
   The five steps underneath light up in sync. Tap the logo to play it again. */
(function () {
  "use strict";
  var fig = document.getElementById("pmark");
  var steps = document.getElementById("steps");
  if (!fig || !steps) return;
  var svg = fig.querySelector("svg");
  var q = function (s) { return svg.querySelector(s); };
  var reveal = q(".pm-reveal"), cut = q(".pm-cut"), nib = q(".pm-nib"), cursor = q(".pm-cursor"), ripple = q(".pm-ripple");
  var guide = q(".pm-guide"), ticks = q(".pm-ticks"), nums = svg.querySelectorAll(".pm-num");
  var capN = fig.querySelector(".pmark__n"), capT = fig.querySelector(".pmark__t"), yours = fig.querySelector(".pmark__yours"), pay = fig.querySelector(".pmark__pay");
  var items = steps.querySelectorAll("li"), bar = steps.querySelector(".steps__progress");

  var C = { x: 46.9, y: 46.1, r: 30.1 };           // centre line of the ring
  // The cursor's arrow head crosses the ring between about 126° and 152° (clockwise from the top). The ring is drawn
  // from one side of that spot all the way round to the other, leaving a small clean break for the cursor.
  var GAP_C = 139, GAP_W = 36;
  var START = GAP_C + GAP_W / 2, SPAN = 360 - GAP_W, FRAC = SPAN / 360;
  var FULL = { x: 47.5, y: 48.5, w: 92 };           // the whole logo in view
  var ZOOM_W = 46;                                  // zoomed-in view width
  var S = { p: 1, z: 0, cur: 1, click: 0 };          // drawn (0–1), zoom (0–1), cursor in (0–1), click (0–1)


  // set the geometry here (not in the HTML) so the drawing, the dot and the numbers always line up
  reveal.setAttribute("transform", "rotate(" + (START - 90) + " " + C.x + " " + C.y + ")");
  reveal.setAttribute("stroke-dasharray", "100 100");
  var ringPath = q(".pm-ring"); if (ringPath) ringPath.removeAttribute("mask");
  function pt(deg, rad) { var a = deg * Math.PI / 180; return [C.x + rad * Math.sin(a), C.y - rad * Math.cos(a)]; }
  nums.forEach(function (n) {
    var k = +n.getAttribute("data-k"), xy = pt(START + (k - .5) * SPAN / 4, 41);
    n.setAttribute("x", xy[0].toFixed(2)); n.setAttribute("y", (xy[1] + 1.2).toFixed(2));
  });
  ticks.innerHTML = "";
  for (var i = 0; i <= 4; i++) {
    var a1 = pt(START + i * SPAN / 4, 35.5), a2 = pt(START + i * SPAN / 4, 38);
    var l = document.createElementNS("http://www.w3.org/2000/svg", "line");
    l.setAttribute("x1", a1[0].toFixed(2)); l.setAttribute("y1", a1[1].toFixed(2)); l.setAttribute("x2", a2[0].toFixed(2)); l.setAttribute("y2", a2[1].toFixed(2));
    ticks.appendChild(l);
  }
  // the faint dotted guide follows the same arc, so the break for the cursor shows from the start
  var g0 = pt(START, C.r), g1 = pt(START + SPAN, C.r);
  var arc = document.createElementNS("http://www.w3.org/2000/svg", "path");
  arc.setAttribute("class", "pm-guide"); arc.setAttribute("fill", "none");
  arc.setAttribute("d", "M" + g0[0].toFixed(2) + " " + g0[1].toFixed(2) + " A" + C.r + " " + C.r + " 0 1 1 " + g1[0].toFixed(2) + " " + g1[1].toFixed(2));
  guide.parentNode.replaceChild(arc, guide); guide = arc;

  function lerp(a, b, t) { return a + (b - a) * t; }
  function render() {
    var deg = START + S.p * SPAN, a = deg * Math.PI / 180;
    var fx = C.x + C.r * .78 * Math.sin(a), fy = C.y - C.r * .78 * Math.cos(a);
    var w = lerp(FULL.w, ZOOM_W, S.z), cx = lerp(FULL.x, fx, S.z), cy = lerp(FULL.y, fy, S.z);
    svg.setAttribute("viewBox", (cx - w / 2).toFixed(2) + " " + (cy - w / 2).toFixed(2) + " " + w.toFixed(2) + " " + w.toFixed(2));
    reveal.setAttribute("stroke-dashoffset", (100 * (1 - S.p * FRAC)).toFixed(3));
    nib.setAttribute("transform", "rotate(" + deg.toFixed(2) + " " + C.x + " " + C.y + ")");
    // the cursor glides in from the lower right, then presses down on the click
    var off = (1 - S.cur) * 34, press = 1 - .12 * Math.sin(Math.min(S.click, 1) * Math.PI);
    cursor.setAttribute("transform", "translate(" + off.toFixed(2) + " " + off.toFixed(2) + ") translate(55.66 57.94) scale(" + press.toFixed(3) + ") translate(-55.66 -57.94)");
    cursor.style.opacity = S.cur;
    var rp = Math.max(0, Math.min(1, (S.click - .45) / .55));
    ripple.setAttribute("r", (3 + rp * 13).toFixed(2));
    ripple.style.opacity = rp > 0 && rp < 1 ? (1 - rp) * .9 : 0;
  }

  function caption(k) {
    var done = k > 5;
    capN.textContent = done ? "" : "0" + k;
    capT.textContent = done ? yours.textContent : k === 5 ? pay.textContent : (items[k - 1].querySelector("h3") || {}).textContent || "";
    fig.classList.toggle("is-yours", done);
  }
  function light(k) {           // k = current step (1–5), 6 = all done
    items.forEach(function (li, i) {
      li.classList.toggle("is-on", i < k);
      li.classList.toggle("is-now", i === k - 1);
    });
    nums.forEach(function (n) { n.classList.toggle("is-on", +n.getAttribute("data-k") <= Math.min(k, 4)); });
    if (bar) {
      var W = steps.clientWidth || 1, col = W / 5;
      var x = k > 5 ? W : (k - 1) * col + 44;
      if (window.gsap) gsap.to(bar, { scaleX: Math.min(1, x / W), duration: .9, ease: "power2.inOut" });
      else bar.style.transform = "scaleX(" + Math.min(1, x / W) + ")";
    }
  }

  function finalState() {
    S.p = 1; S.z = 0; S.cur = 1; S.click = 1; render();
    guide.style.opacity = 0; ticks.style.opacity = 0; nib.style.opacity = 0;
    nums.forEach(function (n) { n.style.opacity = 0; });
    steps.classList.remove("is-live");
    caption(6); light(6);
  }

  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !window.gsap) { finalState(); return; }

  var tl;
  function build() {
    if (tl) tl.kill();
    S.p = 0; S.z = 0; S.cur = 0; S.click = 0; render();
    guide.style.opacity = ""; ticks.style.opacity = ""; nib.style.opacity = 0;
    nums.forEach(function (n) { n.style.opacity = ""; });
    steps.classList.add("is-live"); fig.classList.remove("is-yours");
    light(0); caption(1);
    tl = gsap.timeline({ onUpdate: render, onComplete: function () { steps.classList.remove("is-live"); } });
    var STEP = 1.35, HOLD = .55;
    tl.call(function () { caption(1); light(1); }, null, 0)
      .to(S, { z: 1, duration: 1.1, ease: "power3.inOut" }, 0)
      .to(nib, { opacity: 1, duration: .4 }, .6);
    var t = 1.1;
    for (var k = 1; k <= 4; k++) {
      (function (k) {
        if (k > 1) tl.call(function () { caption(k); light(k); }, null, t - .15);
        tl.to(S, { p: k / 4, duration: STEP, ease: k === 4 ? "power2.inOut" : "sine.inOut" }, t);
      })(k);
      t += STEP + HOLD;
    }
    // step 5: zoom out, the cursor arrives and clicks the logo complete
    tl.call(function () { caption(5); light(5); }, null, t - .2)
      .to(nib, { opacity: 0, duration: .5 }, t - .2)
      .to(S, { z: 0, duration: 1.3, ease: "power3.inOut" }, t)
      .to([guide, ticks], { opacity: 0, duration: .9 }, t + .2)
      .to(nums, { opacity: 0, duration: .9 }, t + .5)
      .to(S, { cur: 1, duration: 1.1, ease: "power3.out" }, t + .7)
      .to(S, { click: 1, duration: .7, ease: "power1.out" }, t + 2)
      .call(function () { caption(6); light(6); }, null, t + 2.3);
  }

  var started = false;
  function start() { if (started) return; started = true; build(); }
  render(); S.p = 0; render();
  nib.style.opacity = 0;
  cursor.style.opacity = 0;
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); start(); }
    }, { threshold: .55 });
    io.observe(fig);
  } else start();
  fig.addEventListener("click", function () { started = true; build(); });
  // keep the progress line right when the window changes size
  addEventListener("resize", function () {
    var on = steps.querySelectorAll("li.is-on").length;
    if (on && bar) { var W = steps.clientWidth, x = on >= 5 && !steps.classList.contains("is-live") ? W : (on - 1) * W / 5 + 44; gsap.set(bar, { scaleX: Math.min(1, x / W) }); }
  });
})();
