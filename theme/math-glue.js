// Inline math set against a word (Lambek^D, f(x),) wraps with that word: the math is an atomic box,
// and a line may otherwise break just before it. The touching word and any punctuation after go
// with it into one unbreakable span.
(function () {
  "use strict";
  function glue(root) {
    root.querySelectorAll(".helia-math-inline").forEach(function (m) {
      if (m.parentNode && m.parentNode.classList && m.parentNode.classList.contains("math-glue")) return;
      var before = m.previousSibling, after = m.nextSibling;
      var head = before && before.nodeType === 3 ? /\S+$/.exec(before.data) : null;
      var tail = after && after.nodeType === 3 ? /^[^\s]+/.exec(after.data) : null;
      if (!head && !tail) return;
      var g = document.createElement("span");
      g.className = "math-glue";
      g.style.whiteSpace = "nowrap";
      m.parentNode.insertBefore(g, m);
      if (head) { g.appendChild(document.createTextNode(head[0])); before.data = before.data.slice(0, head.index); }
      g.appendChild(m);
      if (tail) { g.appendChild(document.createTextNode(tail[0])); after.data = after.data.slice(tail[0].length); }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { glue(document); });
  else glue(document);
})();
