(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var navLinks = nav ? nav.querySelectorAll("a[href^='#']") : [];

  function setNavOpen(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    nav.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      setNavOpen(!expanded);
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.matchMedia("(max-width: 879px)").matches) {
        setNavOpen(false);
      }
    });
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 880) {
      setNavOpen(false);
    }
  });

  var form = document.getElementById("signup-form");
  var statusEl = document.getElementById("form-status");

  if (form && statusEl) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      statusEl.classList.remove("is-error", "is-success");
      var name = form.elements.namedItem("name");
      var phone = form.elements.namedItem("phone");
      var nameVal = name && name.value ? name.value.trim() : "";
      var phoneVal = phone && phone.value ? phone.value.trim() : "";
      if (!nameVal || !phoneVal) {
        statusEl.textContent = "請填寫姓名與電話，方便我們與您聯繫。";
        statusEl.classList.add("is-error");
        return;
      }
      statusEl.textContent =
        "已收到您的資料，我們將盡快透過 LINE 或電話與您聯繫。Namaste 🙏";
      statusEl.classList.add("is-success");
      form.reset();
    });
  }
})();
