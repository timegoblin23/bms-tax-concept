/* BMS Tax — interface behaviour */
(function () {
  "use strict";

  var nav = document.getElementById("nav");
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");

  /* sticky header shadow */
  var onScroll = function () {
    nav.classList.toggle("is-stuck", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* mobile menu */
  function closeMenu() {
    links.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* restrained entrance: section heads, media and list rows */
  var targets = document.querySelectorAll(
    ".section-head, .about-body, .service-list li, .steps li, " +
    ".deadline, .faq-head, .contact-body, .contact-form-wrap, .strip-item"
  );
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function revealAll() {
    targets.forEach(function (el) { el.classList.add("is-in"); });
  }
  if (!reduce && "IntersectionObserver" in window) {
    targets.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = Array.prototype.slice.call(el.parentNode.children).indexOf(el);
        el.style.transitionDelay = Math.min(siblings, 5) * 55 + "ms";
        el.classList.add("is-in");
        io.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    targets.forEach(function (el) { io.observe(el); });
    /* fail-safe: never leave content invisible if the observer doesn't fire */
    setTimeout(revealAll, 2600);
    window.addEventListener("load", function () { setTimeout(revealAll, 1200); });
  }

  /* contact form — composes an email, no server needed */
  var form = document.getElementById("contactForm");
  var note = document.getElementById("formNote");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var data = new FormData(form);
      var subject = "Website enquiry — " + (data.get("service") || "General");
      var body =
        "Name: " + (data.get("name") || "") + "\n" +
        "Email: " + (data.get("email") || "") + "\n" +
        "Phone: " + (data.get("phone") || "") + "\n" +
        "Service: " + (data.get("service") || "") + "\n\n" +
        (data.get("message") || "");
      window.location.href = "mailto:hello@bmstax.co.za?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      note.textContent = "Your email app should open with the message ready to send. If it doesn't, email hello@bmstax.co.za directly.";
      note.classList.add("is-success");
    });
  }

  /* footer year */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
