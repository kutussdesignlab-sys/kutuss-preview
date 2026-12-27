/* Client portal sign-in. Everything happens in the visitor's browser. */
(function () {
  "use strict";

  var form = document.getElementById("loginForm");
  if (!form) return;

  var vault = document.querySelector(".vault");
  var message = document.getElementById("loginMessage");
  var login = document.getElementById("login-view");
  var dashboard = document.getElementById("dashboard-view");
  var button = form.querySelector("button[type=submit]");

  function fail(text) {
    message.textContent = text;
    vault.classList.remove("shake");
    void vault.offsetWidth;
    vault.classList.add("shake");
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    message.textContent = "";
    var records = window.KDL_CLIENTS || [];
    if (!records.length) return fail("Online accounts are not set up yet. Please contact us on WhatsApp.");
    if (!window.crypto || !crypto.subtle) return fail("Please open this page over https to sign in.");

    button.disabled = true;
    vault.classList.add("busy");
    var client = await window.KDLCrypto.open(records,
      document.getElementById("username").value.trim(),
      document.getElementById("password").value.trim());
    button.disabled = false;
    vault.classList.remove("busy");

    if (!client) return fail("Incorrect username or password.");

    document.getElementById("customer-name").textContent = client.name;
    var pay = document.getElementById("pay-now-btn");
    if (/^https:\/\//i.test(client.link)) pay.href = client.link;
    else pay.removeAttribute("href");
    form.reset();
    login.hidden = true;
    dashboard.hidden = false;
  });

  document.getElementById("logout").addEventListener("click", function () {
    document.getElementById("customer-name").textContent = "";
    document.getElementById("pay-now-btn").removeAttribute("href");
    dashboard.hidden = true;
    login.hidden = false;
    document.getElementById("username").focus();
  });
})();
