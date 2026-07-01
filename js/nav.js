// Injects the shared top banner nav into any page with a #site-nav mount point.
// Set <body data-nav="about-me|articles|philosophy|archive"> to highlight the active section.
(function () {
  var mount = document.getElementById("site-nav");
  if (!mount) return;

  fetch("/includes/nav.html")
    .then(function (res) { return res.text(); })
    .then(function (html) {
      mount.outerHTML = html;
      var current = document.body.getAttribute("data-nav");
      if (!current) return;
      var link = document.querySelector('.site-nav a[data-nav="' + current + '"]');
      if (link) link.setAttribute("aria-current", "page");
    });
})();
