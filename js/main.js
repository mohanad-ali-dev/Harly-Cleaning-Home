(function () {
  "use strict";

  var config = window.HARLY_CONFIG || {};
  var form = document.getElementById("quote-form");
  var status = document.getElementById("form-status");

  function configured(value) {
    return typeof value === "string" && value.trim() !== "" &&
      !/^(YOUR_|ADD_|REPLACE_)/i.test(value.trim());
  }

  function validEndpoint(value) {
    return typeof value === "string" &&
      /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/i.test(value.trim()) &&
      !/(YOUR|FORM_?ID|EXAMPLE|PLACEHOLDER)/i.test(value);
  }

  document.querySelectorAll("[data-service-area]").forEach(function (node) {
    if (configured(config.serviceArea)) node.textContent = config.serviceArea;
  });

  // Optional contact actions are rendered only when real values are configured.
  var contact = document.getElementById("contact-actions");
  var contactMarkup = "";
  if (configured(config.displayPhone)) {
    var tel = config.displayPhone.trim();
    contactMarkup += '<a href="tel:' + tel.replace(/[^+\d]/g, "") + '">Call us</a>';
    contactMarkup += '<a href="sms:' + tel.replace(/[^+\d]/g, "") + '">Send a text</a>';
  }
  if (configured(config.companyEmail) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.companyEmail)) {
    contactMarkup += '<a href="mailto:' + config.companyEmail + '">Email us</a>';
  }
  var wa = configured(config.whatsappNumber) && /^\d{7,15}$/.test(config.whatsappNumber.trim());
  if (wa) {
    var waUrl = "https://wa.me/" + config.whatsappNumber.trim();
    var waButton = document.getElementById("wa-float");
    waButton.href = waUrl;
    waButton.hidden = false;
    contactMarkup += '<a href="' + waUrl + '" target="_blank" rel="noopener">WhatsApp</a>';
  }
  if (contact) contact.innerHTML = contactMarkup;

  // Owner-provided social profiles.
  var socialContainer = document.getElementById("social-links");
  if (socialContainer && config.socialLinks && typeof config.socialLinks === "object") {
    Object.keys(config.socialLinks).forEach(function (platform) {
      var url = config.socialLinks[platform];
      if (typeof url !== "string" || !/^https:\/\//i.test(url)) return;
      var link = document.createElement("a");
      link.href = url;
      link.textContent = platform;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      socialContainer.appendChild(link);
    });
  }

  // Mobile navigation.
  var menuButton = document.querySelector(".menu-toggle");
  var nav = document.getElementById("primary-nav");
  function closeMenu() {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    document.body.classList.remove("menu-open");
  }
  menuButton.addEventListener("click", function () {
    var expanded = menuButton.getAttribute("aria-expanded") === "true";
    if (expanded) closeMenu();
    else {
      nav.classList.add("open");
      menuButton.setAttribute("aria-expanded", "true");
      menuButton.setAttribute("aria-label", "Close navigation");
      document.body.classList.add("menu-open");
    }
  });
  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) closeMenu();
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 760) closeMenu();
  });

  // Accessible single-open FAQ accordion.
  var faqItems = [
    ["What cleaning services do you offer?", "Harly Cleaning Home presents four residential cleaning options: Regular Home Cleaning, Deep Cleaning, Move-in / Move-out Cleaning and One-Time Cleaning."],
    ["How do I request a quote?", "Complete the quote form with your contact details and the service you are interested in. The form will submit when a valid Formspree endpoint has been configured."],
    ["What information should I provide?", "Your name, email address, phone number and preferred service are required. Property type, preferred date and additional details are optional."],
    ["Can I request a one-time cleaning?", "Yes. Select One-Time Cleaning in the quote form and share any details that may help explain what you need."],
    ["Do you offer move-in and move-out cleaning?", "Move-in / Move-out Cleaning is one of the four services presented on this portfolio website."],
    ["How will you contact me?", "You can choose Phone Call, SMS, Email or WhatsApp as your preferred contact method in the quote form."]
  ];
  var faqList = document.getElementById("faq-list");
  faqItems.forEach(function (item, index) {
    var wrapper = document.createElement("article");
    wrapper.className = "faq-item";
    var button = document.createElement("button");
    var answer = document.createElement("div");
    button.className = "faq-question";
    button.type = "button";
    button.id = "faq-question-" + index;
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", "faq-answer-" + index);
    var questionText = document.createElement("span");
    questionText.textContent = item[0];
    var plus = document.createElement("span");
    plus.setAttribute("aria-hidden", "true");
    plus.textContent = "+";
    button.appendChild(questionText);
    button.appendChild(plus);
    answer.className = "faq-answer";
    answer.id = "faq-answer-" + index;
    answer.hidden = true;
    answer.setAttribute("role", "region");
    answer.setAttribute("aria-labelledby", button.id);
    answer.textContent = item[1];
    button.addEventListener("click", function () {
      var isOpen = button.getAttribute("aria-expanded") === "true";
      faqList.querySelectorAll(".faq-question").forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        other.nextElementSibling.hidden = true;
      });
      button.setAttribute("aria-expanded", String(!isOpen));
      answer.hidden = isOpen;
    });
    wrapper.appendChild(button);
    wrapper.appendChild(answer);
    faqList.appendChild(wrapper);
  });

  // Service cards preselect the requested service.
  document.querySelectorAll("[data-service]").forEach(function (link) {
    link.addEventListener("click", function () {
      var select = form.elements.service;
      if (select) select.value = link.getAttribute("data-service");
    });
  });

  // Validate the quote request and prepare it in WhatsApp.
  function showStatus(message, kind) {
    status.className = kind || "";
    status.textContent = message;
  }
  function clearErrors() {
    form.querySelectorAll(".field-error").forEach(function (node) { node.remove(); });
    form.querySelectorAll(".invalid").forEach(function (node) {
      node.classList.remove("invalid");
      node.removeAttribute("aria-invalid");
    });
  }
  function markInvalid(field, message) {
    field.classList.add("invalid");
    field.setAttribute("aria-invalid", "true");
    var error = document.createElement("small");
    error.className = "field-error";
    error.textContent = message;
    field.insertAdjacentElement("afterend", error);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors();
    showStatus("", "");
    var fields = form.elements;
    var firstInvalid = null;
    var valid = true;

    function check(field, condition, message) {
      if (!condition) {
        markInvalid(field, message);
        firstInvalid = firstInvalid || field;
        valid = false;
      }
    }

    check(fields.name, fields.name.value.trim().length > 1, "Please enter your full name.");
    check(fields.email, /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(fields.email.value.trim()), "Please enter a valid email address.");
    check(fields.phone, fields.phone.value.replace(/\\D/g, "").length >= 7, "Please enter a valid phone number.");
    check(fields.service, fields.service.value !== "", "Please choose a cleaning service.");

    if (!valid) {
      firstInvalid.focus();
      return;
    }

    var whatsappNumber = (config.whatsappNumber || "").replace(/\\D/g, "");
    if (!/^\\d{7,15}$/.test(whatsappNumber)) {
      showStatus("WhatsApp contact is temporarily unavailable. Please use the contact details in the footer.", "bad");
      return;
    }

    var labels = {
      name: "Name",
      email: "Email",
      phone: "Phone",
      service: "Cleaning service",
      property_type: "Property type",
      preferred_date: "Preferred date",
      contact_method: "Preferred contact method",
      details: "Additional details"
    };
    var lines = ["Hello Harly Cleaning Home, I'd like to request a quote.", ""];
    Object.keys(labels).forEach(function (key) {
      var value = fields[key].value.trim();
      if (value) lines.push(labels[key] + ": " + value);
    });
    lines.push("", "Please let me know the next steps. Thank you.");
    var whatsappUrl = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(lines.join("\\n"));

    var link = document.createElement("a");
    link.href = whatsappUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "form-whatsapp-link";
    link.textContent = "Open WhatsApp and send your request";
    status.className = "ok";
    status.replaceChildren(document.createTextNode("Your request is ready. WhatsApp will open with the details filled in. Review the message and tap Send to submit it. "), link);
    link.focus();
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
})();
