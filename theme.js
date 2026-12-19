(function () {
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var system = window.matchMedia("(prefers-color-scheme: dark)");
  var imgs = document.querySelectorAll(".ship-name, .ship-show");

  // dark versions sit in /dark/ next to the normal ones
  imgs.forEach(function (img) {
    var path = img.getAttribute("src");
    img.dataset.light = path;
    img.dataset.dark = path.replace(/\/images\/(ships|shows)\//, "/images/$1/dark/");
  });

  function apply(theme) {
    root.dataset.theme = theme;
    toggle.checked = theme === "dark";
    imgs.forEach(function (img) {
      var want = img.dataset[theme];
      if (img.getAttribute("src") !== want) img.setAttribute("src", want);
    });
  }

  apply(root.dataset.theme);

  toggle.addEventListener("change", function () {
    var theme = toggle.checked ? "dark" : "light";
    try { localStorage.setItem("theme", theme); } catch (e) {}
    apply(theme);
  });

  system.addEventListener("change", function (e) {
    var saved = null;
    try { saved = localStorage.getItem("theme"); } catch (e2) {}
    if (!saved) apply(e.matches ? "dark" : "light");
  });
})();
