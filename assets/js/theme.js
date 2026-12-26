// Light/dark theme toggle. The initial theme is set by an inline script in <head>
// so the page never flashes the wrong colours.
(function () {
  var btn = document.querySelector("[data-theme-toggle]");
  if (!btn) return;
  btn.addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
})();
