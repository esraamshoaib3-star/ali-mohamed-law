(function () {
  "use strict";

  // قائمة الموبايل
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("siteNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // نموذج طلب الاستشارة: للعرض فقط، لا يرسل ولا يخزن أي بيانات
  var form = document.getElementById("consultForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = document.getElementById("formStatus");
      if (status) {
        status.classList.add("show");
        status.textContent =
          "هذا النموذج للعرض فقط ولم يُرسل أي شيء. للتواصل الفعلي مع المكتب اتصل على 01033012509.";
        status.setAttribute("role", "status");
      }
      form.reset();
    });
  }

  // سنة التذييل
  var y = document.getElementById("year");
  if (y) {
    y.textContent = String(new Date().getFullYear());
  }
})();
