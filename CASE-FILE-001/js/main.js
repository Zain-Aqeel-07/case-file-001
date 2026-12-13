/*
  Shared behavior for every page.
  Marks the navigation link that matches the page currently open.
*/

(function () {
  const path = window.location.pathname;
  const links = document.querySelectorAll(".site-nav a");

  links.forEach(function (link) {
    const href = link.getAttribute("href");
    const onHome = href === "index.html" && (path.endsWith("/") || path.endsWith("index.html"));
    if (onHome || path.endsWith("/" + href) || path.endsWith(href)) {
      link.setAttribute("aria-current", "page");
    }
  });
})();
