(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var toggle = document.querySelector(".nav-toggle");
  var panel = document.getElementById("nav-panel");
  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      var open = panel.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      panel.hidden = !open;
    });
    panel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        panel.classList.remove("is-open");
        panel.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var form = document.getElementById("trial-form");
  var success = document.getElementById("form-success");
  var resetBtn = document.getElementById("form-reset");

  function showSuccess() {
    if (form) form.hidden = true;
    if (success) {
      success.hidden = false;
      success.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function showForm() {
    if (success) success.hidden = true;
    if (form) {
      form.hidden = false;
      form.reset();
    }
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var submitBtn = form.querySelector(".btn-submit");
      if (submitBtn) {
        submitBtn.disabled = true;
      }

      window.setTimeout(function () {
        showSuccess();
        if (submitBtn) {
          submitBtn.disabled = false;
        }
      }, 380);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", showForm);
  }
})();
