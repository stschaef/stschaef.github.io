/* The site name never overflows: measured in whatever face, case and tracking the theme gives it,
   and scaled down to fit its column when it would run over (never up). On load, once the fonts
   are in, on resize, and when the scheme or layout changes. */
(function () {
  "use strict";
  var doc = document;
  function fit() {
    doc.querySelectorAll(".folio-masthead-name, .helia-home-name").forEach(function (h) {
      if (!h.offsetParent) return;
      h.style.removeProperty("font-size");
      h.style.setProperty("white-space", "nowrap", "important");
      var cs = getComputedStyle(h), avail = h.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      var range = doc.createRange(); range.selectNodeContents(h);
      var after = getComputedStyle(h, "::after"), tail = /^(none|normal)$/.test(after.content) ? 0 : (parseFloat(after.width) || 0) + (parseFloat(after.marginLeft) || 0);
          var ink = range.getBoundingClientRect().width + tail;
      if (avail > 0 && ink > avail) h.style.setProperty("font-size", (parseFloat(cs.fontSize) * avail / ink * 0.985).toFixed(2) + "px", "important");
    });
  }
  var queued = false;
  function soon() { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; fit(); }); }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", soon); else soon();
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(soon);
  addEventListener("resize", soon);
  new MutationObserver(soon).observe(doc.documentElement, { attributes: true, attributeFilter: ["data-folio-scheme", "data-folio-layout", "data-folio-type", "class"] });
})();
