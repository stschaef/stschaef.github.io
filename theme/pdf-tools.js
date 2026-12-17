// An embedded PDF gets two ways out of its frame: "open in new tab", a plain link to the
// PDF (a browser's own viewer, or a buffer of its own in edom, where g P gives edom's PDF
// view), and "full screen", where the browser can put an element full screen.
(function () {
  "use strict";
  function tools(doc) {
    doc.querySelectorAll(".helia-pdf").forEach(function (box) {
      if (box.previousElementSibling && box.previousElementSibling.classList.contains("pdf-tools")) return;
      var obj = box.querySelector("object[data]"); if (!obj) return;
      var bar = doc.createElement("div"); bar.className = "pdf-tools";
      var open = doc.createElement("a");
      open.href = obj.getAttribute("data"); open.target = "_blank"; open.rel = "noopener";
      open.className = "pdf-tools-open"; open.textContent = "Open in new tab";
      bar.appendChild(open);
      var full = box.requestFullscreen || box.webkitRequestFullscreen;
      if (full && (doc.fullscreenEnabled || doc.webkitFullscreenEnabled)) {
        var btn = doc.createElement("button"); btn.type = "button";
        btn.className = "pdf-tools-full"; btn.textContent = "Full screen";
        btn.addEventListener("click", function () { full.call(box); });
        bar.appendChild(doc.createTextNode(" · ")); bar.appendChild(btn);
      }
      box.parentNode.insertBefore(bar, box);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { tools(document); });
  else tools(document);
})();
