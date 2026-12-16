(function () {
  var toggle = document.querySelector("[data-nav-toggle]");
  var drawer = document.getElementById("mobile-nav");
  if (!toggle || !drawer) return;

  var iconOpen = toggle.querySelector("[data-icon-open]");
  var iconClose = toggle.querySelector("[data-icon-close]");

  function setMenuOpen(open, restoreFocus) {
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu"
    );
    drawer.hidden = !open;

    if (iconOpen && iconClose) {
      iconOpen.hidden = open;
      iconClose.hidden = !open;
    }

    if (!open && restoreFocus) {
      toggle.focus();
    }
  }

  toggle.addEventListener("click", function () {
    var isOpen = toggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen, false);
  });

  document.addEventListener("keydown", function (event) {
    if (
      event.key === "Escape" &&
      toggle.getAttribute("aria-expanded") === "true"
    ) {
      setMenuOpen(false, true);
    }
  });

  window.addEventListener("resize", function () {
    if (
      window.innerWidth >= 768 &&
      toggle.getAttribute("aria-expanded") === "true"
    ) {
      setMenuOpen(false, false);
    }
  });
})();
