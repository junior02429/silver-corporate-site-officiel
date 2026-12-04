/* ============================================================
   SILVER CORPORATE — js/services.js
   Rendu du catalogue de prestations et des offres commerciales.
   Données : data/services.js et data/offers.js
   ============================================================ */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var S = window.SC, services = window.SC_SERVICES || [], offers = window.SC_OFFERS || [];

    function priceHtml(s) {
      return typeof s.price === "number"
        ? '<span class="price">' + S.money(s.price) + (s.unit ? ' <small>/ ' + S.esc(s.unit) + "</small>" : "") + "</span>"
        : '<span class="price-quote">Sur devis</span>';
    }

    function card(s) {
      return '<article class="card reveal in">' +
        '<div class="icon-tile">' + S.icon(s.icon) + "</div>" +
        '<div class="badge-row"><span class="badge badge-blue">' + S.esc(s.category) + "</span></div>" +
        "<h3>" + S.esc(s.name) + "</h3><p>" + S.esc(s.description) + "</p>" +
        (s.items && s.items.length ? '<ul style="padding-left:1.1rem;margin:0 0 .6rem;color:var(--muted);font-size:.92rem">' + s.items.map(function (x) { return "<li>" + S.esc(x) + "</li>"; }).join("") + "</ul>" : "") +
        '<div class="card-foot"><div class="card-actions">' + priceHtml(s) +
        '<span style="display:flex;gap:.4rem;flex-wrap:wrap">' +
        '<a class="btn btn-outline btn-sm" href="contact.html?objet=' + encodeURIComponent("Devis : " + s.name) + '#devis">Devis</a>' +
        '<button type="button" class="btn btn-primary btn-sm" data-add="' + S.esc(s.id) + '">Ajouter</button></span>' +
        "</div></div></article>";
    }

    // Aperçu accueil
    var home = document.getElementById("home-services");
    if (home) { var feat = services.filter(function (x) { return x.featured; }); home.innerHTML = (feat.length ? feat : services).slice(0, 6).map(card).join(""); }

    // Catalogue complet
    var grid = document.getElementById("service-grid");
    if (grid) {
      var cats = ["Toutes"]; services.forEach(function (s) { if (cats.indexOf(s.category) < 0) cats.push(s.category); });
      var chips = document.getElementById("service-chips"), input = document.getElementById("service-search");
      var current = "Toutes";
      chips.innerHTML = cats.map(function (c) { return '<button type="button" class="chip" aria-pressed="' + (c === current) + '" data-cat="' + S.esc(c) + '">' + S.esc(c) + "</button>"; }).join("");
      function draw() {
        var q = (input.value || "").trim().toLowerCase();
        var list = services.filter(function (s) {
          return (current === "Toutes" || s.category === current) && (!q || (s.name + " " + s.description).toLowerCase().indexOf(q) >= 0);
        });
        grid.innerHTML = list.length ? list.map(card).join("") : '<div class="empty" style="grid-column:1/-1">Aucune prestation ne correspond à votre recherche.</div>';
      }
      chips.addEventListener("click", function (e) {
        var b = e.target.closest("[data-cat]"); if (!b) return;
        current = b.getAttribute("data-cat");
        chips.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", c === b ? "true" : "false"); });
        draw();
      });
      input.addEventListener("input", draw);
      draw();
    }

    // Offres (packs)
    var og = document.getElementById("offer-grid");
    if (og) {
      var oc = document.getElementById("offer-chips"), ocur = "Tous";
      var fams = ["Tous"]; offers.forEach(function (o) { if (fams.indexOf(o.family) < 0) fams.push(o.family); });
      if (oc) oc.innerHTML = fams.map(function (c) { return '<button type="button" class="chip" data-fam="' + S.esc(c) + '" aria-pressed="' + (c === ocur) + '">' + S.esc(c) + "</button>"; }).join("");
      function offerCard(o) {
        var priced = typeof o.price === "number";
        var price = priced ? '<span class="price">' + S.money(o.price) + "</span>" : '<span class="price-quote">Sur devis</span>';
        var act = priced
          ? '<button type="button" class="btn btn-primary btn-sm" data-add="' + S.esc(o.id) + '">Ajouter</button>'
          : '<a class="btn btn-primary btn-sm" href="contact.html?objet=' + encodeURIComponent("Devis : Pack " + o.name) + '#devis">Demander un devis</a>';
        return '<article class="card reveal in"><div class="badge-row"><span class="badge badge-green">' + S.esc(o.family) + "</span></div>" +
          "<h3>" + S.esc(o.name) + "</h3><p>" + S.esc(o.content) + "</p>" +
          '<div class="card-foot"><div class="card-actions">' + price + act + "</div></div></article>";
      }
      function drawOffers() {
        og.innerHTML = offers.filter(function (o) { return ocur === "Tous" || o.family === ocur; }).map(offerCard).join("");
      }
      if (oc) oc.addEventListener("click", function (e) {
        var b = e.target.closest("[data-fam]"); if (!b) return;
        ocur = b.getAttribute("data-fam");
        oc.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", c === b ? "true" : "false"); });
        drawOffers();
      });
      drawOffers();
    }
  });
})();