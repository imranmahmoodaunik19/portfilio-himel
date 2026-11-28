/* ==========================================================================
   Academic Portfolio — page behaviour (plain JavaScript, no dependencies)
   1. Mobile menu open/close
   2. Highlight the nav link for the section you are reading
   3. Fade sections in as they scroll into view
   ========================================================================== */

(function () {
  "use strict";

  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("siteNav");
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
  var sections = links
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(function (section) {
      return section !== null;
    });

  /* 1. mobile menu ------------------------------------------------------- */
  function closeMenu() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    /* tapping a link in the mobile menu closes it again */
    links.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    /* Escape closes it too */
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }

  /* 2. active nav link --------------------------------------------------- */
  if ("IntersectionObserver" in window && sections.length) {
    var current = null;

    function markActive(id) {
      if (id === current) return;
      current = id;
      links.forEach(function (link) {
        link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
      });
    }

    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) markActive(entry.target.id);
        });
      },
      /* treat a section as "current" once it crosses the middle of the screen */
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      spy.observe(section);
    });
  }

  /* 3. reveal on scroll -------------------------------------------------- */
  var revealables = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealables.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var revealer = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
    );

    revealables.forEach(function (el) {
      revealer.observe(el);
    });
  }
})();
