/* Google Analytics with a cookie choice (EU rules: nothing is measured until the visitor says yes).
   Off until GA_ID is filled in with the Measurement ID from Google Analytics (it looks like G-XXXXXXXXXX).
   The choice is remembered; "Cookie settings" links (data-cookie-settings) open the banner again. */
(function () {
  "use strict";
  var GA_ID = "G-YVCLWBJW3E";
  if (!GA_ID) return;
  var KEY = "sq:analytics";
  var get = function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  var set = function (v) { try { localStorage.setItem(KEY, v); } catch (e) {} };
  var t = function (s) { return window.SQ_i18n ? window.SQ_i18n.t(s) : s; };

  function load() {
    if (window.__gaOn) return; window.__gaOn = true;
    var s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID; document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { anonymize_ip: true });
  }

  function banner() {
    if (document.getElementById("sqCookie")) return;
    var b = document.createElement("div");
    b.id = "sqCookie"; b.className = "sq-cookie"; b.setAttribute("role", "dialog"); b.setAttribute("aria-label", t("Cookies"));
    b.innerHTML = '<p>' + t("We’d like to use Google Analytics to see which pages help visitors most. Nothing is tracked unless you agree.") + '</p>' +
      '<div><button type="button" class="sq-cookie__no">' + t("No thanks") + '</button><button type="button" class="sq-cookie__yes">' + t("Accept") + '</button></div>';
    document.body.appendChild(b);
    b.querySelector(".sq-cookie__yes").onclick = function () { set("yes"); b.remove(); load(); };
    b.querySelector(".sq-cookie__no").onclick = function () { set("no"); b.remove(); };
  }

  var css = document.createElement("style");
  css.textContent = ".sq-cookie{position:fixed;left:16px;right:16px;bottom:16px;z-index:150;max-width:460px;margin-left:auto;display:grid;gap:14px;padding:18px 20px;border-radius:6px;background:var(--surface,#1D1917);color:var(--ink,#EEE7DB);box-shadow:0 0 0 1px var(--line,rgba(238,231,219,.14)),0 24px 48px -20px rgba(0,0,0,.6);font:400 14px/1.5 var(--f-body,system-ui)}" +
    ".sq-cookie div{display:flex;gap:8px;justify-content:flex-end}.sq-cookie button{min-height:42px;padding:0 18px;border-radius:4px;border:1px solid currentColor;background:none;color:inherit;font:500 12px var(--f-body,system-ui);letter-spacing:.12em;text-transform:uppercase;cursor:pointer}" +
    ".sq-cookie .sq-cookie__yes{background:var(--ink,#EEE7DB);color:var(--bg,#100E0D);border-color:transparent}";
  document.head.appendChild(css);

  function start() {
    var c = get();
    if (c === "yes") load(); else if (c !== "no") banner();
    document.addEventListener("click", function (e) { if (e.target.closest("[data-cookie-settings]")) { e.preventDefault(); banner(); } });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
