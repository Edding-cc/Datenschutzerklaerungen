/* edding – Farben der Serverseiten für die Designs Neutral und Metro. ES5, läuft auch im IE11.
   Nach design.js im <head> einbinden. Die Regeln entstehen aus den von design.js berechneten Farben (UI.c),
   also aus Akzentfarbe und Hell/Dunkel, wie sie auf der Startseite gewählt wurden.
   Holo bekommt seine Farben über CSS-Variablen direkt in site.css bzw. start/holo.html. */
(function () {
  "use strict";
  var mix = UI.color.mix;
  UI.css(function (c) {
    var N = "html.d-neutral ", M = "html.d-metro ", s = "";
    if (c.design === "neutral") {
      var hov = mix(c.ac, c.bd, 0.6);
      s += N + "body{background:" + c.bg + ";color:" + c.tx + "}" +
        N + ".sitebar{border-bottom:1px solid " + c.bd + "}" + N + ".sitebar .back{color:" + c.link + "}" + N + ".sitebar .brand{color:" + c.tx + "}" +
        N + ".title .sub," + N + ".msg," + N + ".empty," + N + ".row .r," + N + ".sitefoot," + N + ".board h2," + N + ".ui-lbl," + N + ".ui-note{color:" + c.mu + "}" +
        N + ".pivot button{border:1px solid " + c.bd + ";background:" + c.sf + ";color:" + c.tx + "}" +
        N + ".pivot button.on{background:" + c.acs + ";border-color:" + c.ac + "}" +
        N + ".board{background:" + c.sf + ";border:1px solid " + c.bd + "}" + N + ".row{border-top:1px solid " + c.bd + "}" +
        N + ".row.first .r{color:" + c.link + "}" + N + ".sitefoot{border-top:1px solid " + c.bd + "}" +
        N + ".ui-switch{border:1px solid " + c.bd + ";background:" + c.sf + "}" + N + ".ui-switch button{color:" + c.tx + "}" +
        N + ".ui-switch button[aria-pressed=\"true\"]{background:" + c.acs + "}" +
        N + ".ui-sw[aria-pressed=\"true\"]{box-shadow:0 0 0 2px " + c.bg + ",0 0 0 4px " + c.tx + "}" +
        N + ".ui-own{background:" + c.sf2 + ";color:" + c.tx + "}" +
        N + ".doc h2{color:" + c.tx + "}" + N + ".userpage th," + N + ".userpage td{border:1px solid " + c.bd + "}" + N + ".userpage th{background:" + c.sf2 + "}" +
        N + ".userpage blockquote{border-left:3px solid " + c.ac + ";color:" + c.mu + "}" + N + ".userpage pre," + N + ".userpage code{background:" + c.sf2 + "}" + N + ".userpage hr{background:" + c.bd + "}" +
        N + ".inh-code input[type=text]{background:" + c.bg + ";color:" + c.tx + ";border-color:" + c.bd + "}" + N + ".inh-code button{background:" + c.ac + ";color:" + c.onac + "}" +
        N + ".inh-code button.alt," + N + ".inh-mine{background:" + c.acs + ";color:" + c.tx + "}" + N + ".inh-mine .n{background:" + c.ac + ";color:" + c.onac + "}" + N + ".inh-err{color:" + c.err + "}" + N + ".inh-banner{color:" + c.link + "}" + N + ".doc a," + N + ".legal a{color:" + c.link + "}" + N + ".doc .stand{color:" + c.mu + "}" +
        N + ".err-code{color:" + c.link + "}" + N + ".err-actions a{background:" + c.ac + ";color:" + c.onac + "}" +
        N + ".err-actions a.alt{background:" + c.acs + ";color:" + c.tx + "}" +
        /* Startseite Neutral */
        N + ".top{background:" + c.bg + "}" + N + ".top.scrolled{border-bottom-color:" + c.bd + "}" +
        N + ".logo{background:" + c.ac + ";color:" + c.onac + "}" + N + ".intro," + N + "h2.grp," + N + ".tool span," + N + ".lbrow .g{color:" + c.mu + "}" +
        N + ".chips li{background:" + c.sf2 + ";color:" + c.mu + "}" + N + ".chips b{color:" + c.tx + "}" + N + ".chips .dot{background:" + c.ok + "}" +
        N + ".tool," + N + ".card{background:" + c.sf + ";border-color:" + c.bd + ";color:" + c.tx + "}" +
        N + ".tool:hover," + N + ".tool:focus{border-color:" + hov + "}" +
        N + ".tool .ic{background:" + c.acs + ";color:" + c.link + "}" + N + ".tool .chev{stroke:" + c.mu + "}" +
        N + ".lbrow{border-top-color:" + c.bd + "}" + N + ".more{color:" + c.link + "}" + N + ".hint{background:" + c.sf2 + ";color:" + c.mu + "}";
    }
    if (c.design === "metro") {
      var line = mix(c.tx, c.bg, 0.16), dim = mix(c.tx, c.bg, 0.38), desc = mix(c.onac, c.ac, 0.85);
      s += M + "body{background:" + c.bg + ";color:" + c.tx + "}" + M + "a{color:" + c.tx + "}" +
        M + ".sitebar .back," + M + ".sitebar .brand," + M + ".title .sub," + M + ".msg," + M + ".empty," + M + ".sitefoot," + M + ".ui-lbl," + M + ".ui-note," +
        M + ".row .r," + M + ".pano p," + M + ".hint{color:" + c.mu + "}" +
        M + ".pivot button{color:" + dim + "}" + M + ".pivot button.on{color:" + c.tx + "}" +
        M + ".board h2," + M + ".row.first .r," + M + ".err-code{color:" + c.ac + "}" + M + ".row{border-bottom:1px solid " + line + "}" +
        M + ".sitefoot h2{color:" + c.tx + "}" + M + ".doc a," + M + ".legal a{color:" + c.link + "}" + M + ".doc .stand{color:" + c.mu + "}" + M + ".userpage th," + M + ".userpage td{border:1px solid " + line + "}" +
        M + ".userpage blockquote{border-left:3px solid " + c.ac + "}" + M + ".userpage hr{background:" + line + "}" + M + ".userpage pre," + M + ".userpage code{background:" + line + "}" +
        M + ".inh-code input[type=text]{background:" + c.bg + ";color:" + c.tx + ";border-color:" + c.tx + "}" + M + ".inh-code button{background:" + c.ac + ";color:" + c.onac + "}" +
        M + ".inh-code button.alt," + M + ".inh-mine{background:transparent;border:2px solid " + c.tx + ";color:" + c.tx + "}" + M + ".inh-mine .n{background:" + c.ac + ";color:" + c.onac + "}" + M + ".inh-err{color:" + c.err + "}" + M + ".inh-banner{color:" + c.ac + "}" +
        M + ".ui-switch button{background:transparent;border:2px solid " + c.tx + ";color:" + c.tx + "}" +
        M + ".ui-switch button[aria-pressed=\"true\"]{background:" + c.ac + ";border-color:" + c.ac + ";color:" + c.onac + "}" +
        M + ".ui-sw[aria-pressed=\"true\"]{box-shadow:inset 0 0 0 3px " + c.tx + "}" + M + ".ui-own{background:" + line + ";color:" + c.tx + "}" +
        M + ".err-actions a{border:2px solid " + c.tx + ";color:" + c.tx + "}" +
        M + ".err-actions a:first-child{background:" + c.ac + ";border-color:" + c.ac + ";color:" + c.onac + "}" +
        /* Startseite Metro: alle Kacheln in der Akzentfarbe, wie unter Windows Phone */
        M + ".tile{background:" + c.ac + ";color:" + c.onac + "}" + M + ".tile svg{stroke:" + c.onac + "}" + M + ".tile .desc{color:" + desc + "}";
    }
    return s;
  });
})();
