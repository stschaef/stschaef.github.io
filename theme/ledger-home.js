// The ledger home page's sections: entry titles that open their notes, and two columns that
// stay put when a section folds.
(function () {
  "use strict";
  var root = document.documentElement;
  var box = document.querySelector(".helia-home-sections");
  if (!box) return;

  // an entry's title opens its note (the slug link helia writes beside it, which the ledger hides);
  // the rest of the row (the bullet, the byline) still folds it
  box.querySelectorAll(".helia-transclusion-summary").forEach(function (s) {
    var slug = s.querySelector(":scope > .helia-transclusion-title > .helia-slug");
    var t = s.querySelector(":scope > .helia-transclusion-title > .helia-title");
    if (!slug || !t || t.closest("a")) return;
    var a = document.createElement("a");
    a.className = "ledger-entry-open"; a.href = slug.getAttribute("href");
    t.replaceWith(a); a.appendChild(t);
  });

  // Two columns, each section in whichever was shorter when the page was laid out (in page order),
  // and kept there: folding one shortens its own column and moves nothing else. The grid runs in
  // small rows (ledger.css) and each section spans as many as its height takes.
  var U = 4, cols = 0, assigned = false;
  var secs = Array.prototype.filter.call(box.children, function (e) { return e.matches(".helia-heading-section"); });
  function wanted() {
    return root.getAttribute("data-folio-layout") === "ledger" && box.clientWidth >= 46 * parseFloat(getComputedStyle(root).fontSize) ? 2 : 1;
  }
  function height(e) { return e.getBoundingClientRect().height + (parseFloat(getComputedStyle(e).marginBottom) || 0); }
  function layout() {
    var n = wanted();
    if (n !== cols) { cols = n; assigned = false; box.setAttribute("data-ledger-cols", n); }
    if (n < 2) { secs.forEach(function (e) { e.style.gridColumn = e.style.gridRow = ""; }); return; }
    if (!assigned) {
      var h = [0, 0];
      secs.forEach(function (e) { var c = h[0] <= h[1] ? 0 : 1; e._col = c; h[c] += height(e); });
      assigned = true;
    }
    var row = [1, 1];
    secs.forEach(function (e) {
      var span = Math.max(1, Math.ceil(height(e) / U));
      e.style.gridColumn = String(e._col + 1);
      e.style.gridRow = row[e._col] + " / span " + span;
      row[e._col] += span;
    });
  }
  layout();
  if (window.ResizeObserver) {
    var pending = false;
    var ro = new ResizeObserver(function () {
      if (pending) return; pending = true;
      requestAnimationFrame(function () { pending = false; layout(); });
    });
    secs.forEach(function (e) { ro.observe(e); });
    ro.observe(box);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { assigned = false; layout(); });
})();
