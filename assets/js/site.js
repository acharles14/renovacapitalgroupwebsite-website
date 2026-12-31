(function () {
  var header = document.querySelector(".site-header");
  var btn = document.querySelector(".menu-btn");
  var panel = document.querySelector(".menu-panel");
  if (btn && header && panel) {
    btn.addEventListener("click", function () {
      var open = header.classList.toggle("menu-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("menu-open")) {
        header.classList.remove("menu-open");
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-label", "Open menu");
        btn.focus();
      }
    });
  }

  var form = document.querySelector("form.form");
  if (!form) return;
  var address = "inquiries@renovacapitalgroup.com";

  function showErrors(errors) {
    ["reason", "name", "email", "message"].forEach(function (key) {
      var field = form.querySelector('[name="' + key + '"]');
      if (!field) return;
      var box = form.querySelector("#" + key + "-error");
      if (errors[key]) {
        field.setAttribute("aria-invalid", "true");
        if (box) { box.hidden = false; box.textContent = errors[key]; }
      } else {
        field.setAttribute("aria-invalid", "false");
        if (box) { box.hidden = true; box.textContent = ""; }
      }
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.elements.name.value;
    var email = form.elements.email.value;
    var message = form.elements.message.value;
    var reason = form.elements.reason ? form.elements.reason.value : "General inquiry";
    var errors = {};
    var n = name.trim();
    var em = email.trim();
    var msg = message.trim();
    if (!n) errors.name = "Please enter your name.";
    if (em) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) errors.email = "Please enter a valid email address.";
    } else {
      errors.email = "Please enter your email address.";
    }
    if (msg) {
      if (msg.length < 12) errors.message = "Please include a little more detail in your message.";
    } else {
      errors.message = "Please enter a message.";
    }
    showErrors(errors);
    if (Object.keys(errors).length) return;

    var subject = encodeURIComponent("Inquiry from " + n + " (" + reason + ")");
    var body = encodeURIComponent("Reason: " + reason + "\nName: " + n + "\nEmail: " + em + "\n\n" + msg);
    window.location.href = "mailto:" + address + "?subject=" + subject + "&body=" + body;

    var panel = document.createElement("div");
    panel.className = "confirm-panel";
    panel.setAttribute("role", "status");
    panel.setAttribute("aria-live", "polite");
    panel.innerHTML = '<p class="kicker">Inquiry prepared</p><h3>Thank you.</h3><p>Your message is ready to send to <a class="email-link" href="mailto:' + address + '">' + address + '</a>. If your email application did not open, please write to that address directly.</p><div class="form-actions"><button type="button" class="btn btn-secondary">Write another inquiry</button></div>';
    form.replaceWith(panel);
    panel.querySelector("button").addEventListener("click", function () {
      window.location.reload();
    });
  });
})();
