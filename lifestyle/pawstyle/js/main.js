(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  var navLinks = document.querySelectorAll(".site-nav a");

  /* Mobile nav */
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 879px)").matches) {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
          toggle.setAttribute("aria-label", "開啟選單");
        }
      });
    });
  }

  /* Close mobile nav on resize to desktop */
  window.addEventListener("resize", function () {
    if (window.matchMedia("(min-width: 880px)").matches && nav && toggle) {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "開啟選單");
    }
  });

  /* Header shadow on scroll */
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Year in footer */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* Booking form */
  var form = document.getElementById("booking-form");
  var status = document.getElementById("form-status");

  if (form && status) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        status.textContent = "";
        return;
      }

      var fd = new FormData(form);
      var serviceLabel = {
        bath: "美容洗澡",
        spa: "精品 SPA",
        outfit: "寵物服飾",
        nutrition: "營養諮詢",
        combo: "綜合諮詢（多項）",
      };
      var svc = fd.get("service");
      var summary =
        "已收到預約資料：" +
        fd.get("petName") +
        "（" +
        fd.get("breed") +
        "），服務：" +
        (serviceLabel[svc] || svc) +
        "。我們將致電 " +
        fd.get("phone") +
        " 與您確認。";
      status.textContent = summary;
      form.reset();
      status.focus();
    });
  }
})();
