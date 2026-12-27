/* Shared top bar, dock navigation, footer and contact details.
   Change a phone number, email or menu item here once and every page updates. */
(function () {
  "use strict";

  var SITE = {
    email: "info@kutussdesignlab.com",
    whatsapp: "94778899312",
    whatsappText: "+94 77 88 99 312",
    landline: "0352267500",
    location: "Warakapola, Sri Lanka",
    facebook: "https://www.facebook.com/people/Kutuss-Design-Lab/61564503518397/",
    instagram: "https://www.instagram.com/kutuss_design_lab",
    tiktok: "https://www.tiktok.com/@kutuss_design_lab"
  };
  SITE.wa = function (message) {
    return "https://wa.me/" + SITE.whatsapp + (message ? "?text=" + encodeURIComponent(message) : "");
  };
  window.SITE = SITE;

  function icon(paths, extra) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || "") + ">" + paths + "</svg>";
  }

  var ICONS = {
    home: icon('<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>'),
    about: icon('<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M16 5a3.5 3.5 0 0 1 0 6.5M17 14c2.4.6 4 2.9 4 6"/>'),
    services: icon('<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>'),
    contact: icon('<path d="M21 12a8 8 0 0 1-8 8H4l1.5-3.2A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12.5 12h.01M16.5 12h.01"/>'),
    portal: icon('<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>'),
    cube: icon('<path d="M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/>'),
    iot: icon('<circle cx="12" cy="12" r="2.5"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2"/>'),
    smart: icon('<path d="M3 11l9-8 9 8M5 10v11h14V10"/><path d="M9 15a4 4 0 0 1 6 0M12 18h.01"/>'),
    book: icon('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM19 19v3H6M8 7h7M8 11h7"/>'),
    ai: icon('<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 8V4M9 13h.01M15 13h.01M9.5 16h5M2 12v3M22 12v3"/>'),
    drone: icon('<rect x="9" y="9" width="6" height="6" rx="1.5"/><path d="M9 9L6 6M15 9l3-3M9 15l-3 3M15 15l3 3"/><circle cx="5" cy="5" r="3"/><circle cx="19" cy="5" r="3"/><circle cx="5" cy="19" r="3"/><circle cx="19" cy="19" r="3"/>'),
    cad: icon('<path d="M3 21L21 3v18zM14 17h3v-3M7 17v1M10 14v1"/>'),
    leaf: icon('<path d="M11 20A7 7 0 0 1 4 13c0-6 6-8 16-9 0 9-3 16-9 16zM4 21c2-5 5-8 10-10"/>'),
    cctv: icon('<path d="M3 7l14-3 2 6-14 4zM8 13l1 4H3M19 8l2-.5M3 15v5"/><circle cx="14" cy="8" r="1"/>'),
    flask: icon('<path d="M9 3h6M10 3v6l-6 10a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7 15h10"/>'),
    plug: icon('<path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0zM12 17v5"/>'),
    bulb: icon('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5.9 1.2 1 2.1h5c.1-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'),
    mail: icon('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
    phone: icon('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
    pin: icon('<path d="M12 22s7-6.3 7-12a7 7 0 0 0-14 0c0 5.7 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>'),
    power: icon('<path d="M12 3v9M7 6a8 8 0 1 0 10 0"/>'),
    sun: icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', ' class="sun"'),
    moon: icon('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>', ' class="moon"'),
    left: icon('<path d="M15 5l-7 7 7 7"/>'),
    right: icon('<path d="M9 5l7 7-7 7"/>'),
    up: icon('<path d="M12 19V5M5 12l7-7 7 7"/>'),
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2c0 1.3.9 2.5 1.1 2.7.1.2 1.8 2.8 4.5 3.9 1.7.7 2.3.8 3.1.7.5-.1 1.5-.6 1.7-1.2s.2-1.1.2-1.2-.3-.2-.5-.3z"/></svg>'
  };
  window.ICONS = ICONS;

  var page = document.body.getAttribute("data-page");

  function logos() {
    return '<img class="logo-light" src="assets/logo-light.png" alt="Kutuss Design Lab (Pvt) Ltd" width="900" height="368">' +
           '<img class="logo-dark" src="assets/logo-dark.png" alt="Kutuss Design Lab (Pvt) Ltd" width="900" height="368">';
  }

  /* [id, file, full name, short dock label] */
  var MENU = [
    ["home", "index.html", "Home", "Home"],
    ["about", "about.html", "About Us", "About"],
    ["services", "services.html", "Services", "Services"],
    ["contact", "contact.html", "Contact Us", "Contact"]
  ];
  var PORTAL = ["portal", "pay.html", "Client Portal", "Portal"];

  function current(id) { return id === page ? ' aria-current="page"' : ""; }
  function list(items) {
    return items.map(function (m) {
      return '<li><a href="' + m[1] + '"' + current(m[0]) + ">" + m[2] + "</a></li>";
    }).join("");
  }

  var header = document.getElementById("site-header");
  if (header) {
    header.innerHTML =
      '<header class="top">' +
        '<a class="brand" href="index.html" aria-label="Kutuss Design Lab home">' + logos() + "</a>" +
        '<div class="tools">' +
          '<button class="icon-btn theme-toggle" type="button" aria-label="Switch between dark and light mode">' + ICONS.sun + ICONS.moon + "</button>" +
          '<a class="btn btn-primary btn-sm" href="contact.html">Get a Quote</a>' +
        "</div>" +
      "</header>" +
      '<nav class="dock" aria-label="Main">' +
        MENU.concat([PORTAL]).map(function (m) {
          return '<a href="' + m[1] + '"' + current(m[0]) + ' aria-label="' + m[2] + '">' + ICONS[m[0]] + "<span>" + m[3] + "</span></a>";
        }).join("") +
      "</nav>";
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML =
      '<footer class="footer">' +
        '<div class="giant" aria-hidden="true">KUTUSS</div>' +
        '<div class="container footer-grid">' +
          '<div><a class="footer-logo" href="index.html">' + logos() + "</a>" +
            "<p>Bringing innovation to life with smart, reliable, and creative tech solutions.</p></div>" +
          "<div><h4>Quick Links</h4><ul>" + list(MENU) + "</ul></div>" +
          "<div><h4>Legal</h4><ul>" +
            list([["refund", "refund-policy.html", "Refund Policy"], ["privacy", "privacy-policy.html", "Privacy Policy"], ["terms", "terms.html", "Terms and Conditions"]]) +
          "</ul></div>" +
          "<div><h4>Get in Touch</h4><ul>" +
            '<li><a href="mailto:' + SITE.email + '">' + SITE.email + "</a></li>" +
            '<li><a href="' + SITE.wa() + '" target="_blank" rel="noopener">' + SITE.whatsappText + "</a></li>" +
            '<li><a href="tel:' + SITE.landline + '">' + SITE.landline + "</a></li>" +
            "<li>" + SITE.location + "</li>" +
            '<li class="socials"><a href="' + SITE.facebook + '" target="_blank" rel="noopener">Facebook</a>' +
              '<a href="' + SITE.instagram + '" target="_blank" rel="noopener">Instagram</a>' +
              '<a href="' + SITE.tiktok + '" target="_blank" rel="noopener">TikTok</a></li>' +
          "</ul></div>" +
        "</div>" +
        '<div class="copyright container">© ' + Math.max(2026, new Date().getFullYear()) +
          " Kutuss Design Lab (Pvt) Ltd. All Rights Reserved.</div>" +
      "</footer>" +
      '<button class="fab fab-top" type="button" aria-label="Back to top">' + ICONS.up + "</button>" +
      '<a class="fab fab-wa" href="' + SITE.wa() + '" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">' + ICONS.wa + "</a>";
  }

  /* Elements written as <i data-icon="name"></i> in the pages get their SVG here. */
  Array.prototype.forEach.call(document.querySelectorAll("[data-icon]"), function (el) {
    el.outerHTML = ICONS[el.getAttribute("data-icon")] || "";
  });
})();
