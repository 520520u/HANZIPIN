(function () {
  var key = "hanzipin-lang";
  var saved = "en";
  try { saved = localStorage.getItem(key) || "en"; } catch (e) {}
  if (saved !== "es" && saved !== "en") saved = "en";

  function apply(lang) {
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);
    document.querySelectorAll("[data-set-lang]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-set-lang") === lang ? "true" : "false");
    });
    try { localStorage.setItem(key, lang); } catch (e) {}
  }

  document.querySelectorAll("[data-set-lang]").forEach(function (button) {
    button.addEventListener("click", function () {
      apply(button.getAttribute("data-set-lang"));
    });
  });

  apply(saved);
})();
