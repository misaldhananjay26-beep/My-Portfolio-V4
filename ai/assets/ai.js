(function(){
  "use strict";
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Paper difficulty filter */
  var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var papers = Array.prototype.slice.call(document.querySelectorAll("#paperGrid .paper"));
  var count = document.getElementById("paperCount");
  function applyFilter(level){
    var shown = 0;
    papers.forEach(function(card){
      var show = level === "all" || card.getAttribute("data-level") === level;
      card.style.display = show ? "" : "none";
      if (show) shown += 1;
    });
    buttons.forEach(function(btn){
      btn.setAttribute("aria-pressed", btn.getAttribute("data-filter") === level ? "true" : "false");
    });
    if (count) count.textContent = "Showing " + shown + " of " + papers.length + " papers.";
  }
  buttons.forEach(function(btn){
    btn.addEventListener("click", function(){ applyFilter(btn.getAttribute("data-filter")); });
  });
  applyFilter("all");

  /* Scroll reveal, respecting reduced motion */
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealEls = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function(el){ el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(function(el){ io.observe(el); });
  }
})();
