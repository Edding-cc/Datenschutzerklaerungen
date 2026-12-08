/* edding – Farben der Datenschutzerklärungen im IE11 (Windows Phone 8.1), der keine CSS-Variablen kennt.
   Nach design.js im <head> einbinden. Neue Browser nehmen die Variablen aus designs.css. */
(function () {
  "use strict";
  if (!window.UI || !UI.legacy) { return; }
  /* Alle Regeln mit "html.dev-legacy" davor, damit sie die Variablen-Regeln aus designs.css sicher schlagen */
  function pre(css) {
    return css.replace(/(^|\})([^{}]+)\{/g, function (m, b, sel) {
      var parts = sel.split(","), i;
      for (i = 0; i < parts.length; i++) { parts[i] = "html.dev-legacy " + parts[i].replace(/^\s+/, ""); }
      return b + parts.join(",") + "{";
    });
  }
  UI.css(function (c) {
    return pre("body{background:" + c.bg + ";color:" + c.tx + ";font-family:'Segoe UI','Segoe WP',sans-serif}" +
      ".header{background:" + (c.design === "metro" ? c.bg : c.sf) + ";border-color:" + c.bd + "}" +
      ".card{background:" + (c.design === "metro" ? c.sf2 : c.sf) + ";border:" + (c.design === "metro" ? "0" : "1px solid " + c.bd) + "}" +
      "a,.file-item a,.tp-name{color:" + c.tx + "}.card a,.contact-row a{color:" + c.link + "}" +
      ".eyebrow,.hero-sub,#status,footer,.backlink,.partner-eyebrow,.tp-desc,.card p,.card li,.design-box,.doc-num,.doc-arrow,.partner-name{color:" + c.mu + "}" +
      ".header-brand,.card h2{color:" + c.link + "}" +
      ".file-item,.sk-item,.tp-item,.rights-list li,.contact-row,footer{border-color:" + c.bd + "}" +
      ".lang-toggle,.ui-switch{background:" + c.sf2 + ";border-color:" + c.bd + "}" +
      ".lang-btn,.ui-switch button{background:transparent;color:" + c.tx + "}" +
      ".lang-btn.active,.ui-switch button[aria-pressed=\"true\"]{background:" + c.ac + ";color:" + c.onac + "}" +
      ".badge{background:" + c.sf2 + ";color:" + c.tx + "}");
  });
})();
