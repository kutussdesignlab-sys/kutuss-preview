/* Encryption shared by the client portal and the add-client tool.
   PBKDF2-SHA256 turns the password into a key; AES-GCM locks the record. */
(function () {
  "use strict";

  var ITERATIONS = 600000;
  var encoder = new TextEncoder();

  function toBase64(buffer) { return btoa(String.fromCharCode.apply(null, new Uint8Array(buffer))); }
  function fromBase64(text) { return Uint8Array.from(atob(text), function (c) { return c.charCodeAt(0); }); }

  async function idFor(username) {
    var hash = await crypto.subtle.digest("SHA-256", encoder.encode("kutuss-portal:" + username));
    return Array.from(new Uint8Array(hash), function (b) { return b.toString(16).padStart(2, "0"); }).join("");
  }

  async function keyFor(password, salt) {
    var base = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: salt, iterations: ITERATIONS },
      base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }

  window.KDLCrypto = {
    async seal(username, password, details) {
      var salt = crypto.getRandomValues(new Uint8Array(16));
      var iv = crypto.getRandomValues(new Uint8Array(12));
      var data = await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, await keyFor(password, salt),
        encoder.encode(JSON.stringify(details)));
      return { id: await idFor(username), salt: toBase64(salt), iv: toBase64(iv), data: toBase64(data) };
    },

    /* Resolves to the client's details, or null if the username or password is wrong. */
    async open(records, username, password) {
      var id = await idFor(username);
      var record = records.find(function (r) { return r.id === id; });
      if (!record) return null;
      try {
        var plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: fromBase64(record.iv) },
          await keyFor(password, fromBase64(record.salt)), fromBase64(record.data));
        return JSON.parse(new TextDecoder().decode(plain));
      } catch (e) {
        return null;
      }
    }
  };
})();
