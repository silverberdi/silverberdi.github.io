(function () {
  var container = document.querySelector("[data-articles-filter]");
  if (!container) return;

  var buttons = container.querySelectorAll("[data-filter-tag]");
  var rows = document.querySelectorAll("[data-article-tags]");
  var emptyState = document.querySelector("[data-articles-empty]");

  function applyFilter(tag) {
    var visibleCount = 0;

    buttons.forEach(function (btn) {
      var isMatch = btn.getAttribute("data-filter-tag") === tag;
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });

    rows.forEach(function (row) {
      if (tag === "all") {
        row.hidden = false;
        visibleCount++;
        return;
      }
      var tags = (row.getAttribute("data-article-tags") || "")
        .split(",")
        .map(function (t) {
          return t.trim().toLowerCase();
        });
      var show = tags.indexOf(tag.toLowerCase()) !== -1;
      row.hidden = !show;
      if (show) visibleCount++;
    });

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyFilter(btn.getAttribute("data-filter-tag"));
    });
  });
})();
