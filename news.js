/* ============================================================
   SILVER CORPORATE — js/news.js
   Actualités (accueil + page dédiée) et opportunités.
   Données : data/news.js et data/opportunities.js
   ============================================================ */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var S = window.SC;
    var news = (window.SC_NEWS || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    var opps = window.SC_OPPORTUNITIES || [];

    function newsCard(n) {
      return '<article class="card reveal in"><div class="media">' + (n.image ? '<img src="' + S.esc(n.image) + '" alt="' + S.esc(n.title) + '" loading="lazy">' : S.icon("news")) + "</div>" +
        '<div class="badge-row"><span class="badge badge-green">' + S.esc(n.category) + "</span>" + (n.demo ? '<span class="badge badge-demo">Démonstration</span>' : "") + "</div>" +
        '<div class="meta">' + S.formatDate(n.date) + "</div><h3>" + S.esc(n.title) + "</h3><p>" + S.esc(n.excerpt) + "</p>" +
        '<div class="card-foot"><button type="button" class="btn btn-outline btn-sm" data-news="' + S.esc(n.id) + '">Lire la suite</button></div></article>';
    }
    function newsDetail(n) {
      return '<div class="badge-row"><span class="badge badge-green">' + S.esc(n.category) + "</span>" + (n.demo ? '<span class="badge badge-demo">Contenu de démonstration</span>' : "") + "</div>" +
        '<div class="meta">' + S.formatDate(n.date) + "</div><h2>" + S.esc(n.title) + "</h2>" +
        (n.image ? '<img src="' + S.esc(n.image) + '" alt="' + S.esc(n.title) + '" style="border-radius:12px;margin:0 0 1rem">' : "") +
        (n.content || []).map(function (p) { return "<p>" + S.esc(p) + "</p>"; }).join("") +
        (n.source ? '<p class="meta">Source : ' + (/^https?:\/\//.test(n.sourceUrl || "") ? '<a href="' + S.esc(n.sourceUrl) + '" target="_blank" rel="noopener">' + S.esc(n.source) + "</a>" : S.esc(n.source)) + "</p>" : "");
    }
    /* ---------- Opportunités / événements ---------- */
    var OWN = "SILVER CORPORATE";
    function orgOf(o) { return (o.organisation || "").trim() || OWN; }
    function isOwn(o) { return orgOf(o).toUpperCase() === OWN; }
    function safeUrl(u) { return /^https?:\/\//i.test(u || "") ? u : ""; }
    function telHref(p) { var d = String(p || "").replace(/[^\d+]/g, ""); return d.replace(/\D/g, "").length >= 6 ? "tel:" + d : ""; }
    function mailOk(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e || ""); }

    function contactButtons(o) {
      var h = "";
      if (safeUrl(o.link)) h += '<a class="btn btn-primary btn-sm" href="' + S.esc(o.link) + '" target="_blank" rel="noopener noreferrer">Voir l\'offre</a>';
      if (telHref(o.phone)) h += '<a class="btn btn-outline btn-sm" href="' + S.esc(telHref(o.phone)) + '">Appeler</a>';
      if (mailOk(o.email)) h += '<a class="btn btn-outline btn-sm" href="mailto:' + S.esc(o.email) + '">Écrire</a>';
      if (!h) {
        h = isOwn(o)
          ? '<a class="btn btn-primary btn-sm" href="contact.html?objet=' + encodeURIComponent("Candidature : " + o.title) + '#candidature">Postuler / contacter</a>'
          : '<a class="btn btn-primary btn-sm" href="contact.html?objet=' + encodeURIComponent("Renseignement : " + o.title) + '#contact">Nous contacter</a>';
      }
      return h;
    }
    function oppMeta(o) {
      return [o.location, o.date ? S.formatDate(o.date) : "", o.deadline ? "Date limite : " + o.deadline : ""].filter(Boolean).map(function (x) { return S.esc(x); }).join(" · ");
    }
    function oppBadges(o) {
      return '<div class="badge-row"><span class="badge badge-blue">' + S.esc(o.type) + "</span>" +
        '<span class="badge ' + (isOwn(o) ? "badge-green" : "badge-gray") + '">' + S.esc(orgOf(o)) + "</span>" +
        (o.demo ? '<span class="badge badge-demo">Démonstration</span>' : "") + "</div>";
    }
    function oppCard(o) {
      var meta = oppMeta(o);
      return '<article class="card reveal in">' + oppBadges(o) +
        "<h3>" + S.esc(o.title) + "</h3>" + (meta ? '<div class="meta">' + meta + "</div>" : "") +
        "<p>" + S.esc(o.summary) + '</p><div class="card-foot">' +
        '<div class="card-actions" style="justify-content:flex-start;margin-bottom:.6rem"><button type="button" class="btn btn-outline btn-sm" data-opp="' + S.esc(o.id) + '">Voir la fiche</button></div>' +
        '<div class="card-actions" style="justify-content:flex-start">' + contactButtons(o) + "</div></div></article>";
    }
    function oppDetail(o) {
      var meta = oppMeta(o), coords = "";
      if (telHref(o.phone)) coords += '<li>Téléphone : <a href="' + S.esc(telHref(o.phone)) + '">' + S.esc(o.phone) + "</a></li>";
      if (mailOk(o.email)) coords += '<li>E-mail : <a href="mailto:' + S.esc(o.email) + '">' + S.esc(o.email) + "</a></li>";
      if (safeUrl(o.link)) coords += '<li>Lien : <a href="' + S.esc(o.link) + '" target="_blank" rel="noopener noreferrer">' + S.esc(o.link) + "</a></li>";
      return oppBadges(o) + "<h2>" + S.esc(o.title) + "</h2>" + (meta ? '<div class="meta">' + meta + "</div>" : "") +
        "<p>" + S.esc(o.summary) + "</p>" +
        (o.details && o.details.length ? "<ul>" + o.details.map(function (d) { return "<li>" + S.esc(d) + "</li>"; }).join("") + "</ul>" : "") +
        (coords ? '<h3 style="font-size:1.05rem">Contact</h3><ul>' + coords + "</ul>" : "") +
        (isOwn(o) ? "" : '<p class="notice notice-warn" style="margin:1rem 0">Cette fiche est publiée à titre d\'information pour le compte de « ' + S.esc(orgOf(o)) + " ». SILVER CORPORATE n'est pas l'organisateur de cette offre : vérifiez les informations directement auprès de l'organisme.</p>") +
        '<div class="card-actions" style="justify-content:flex-start">' + contactButtons(o) + "</div>";
    }

    var home = document.getElementById("home-news");
    if (home) home.innerHTML = news.slice(0, 3).map(newsCard).join("");

    var grid = document.getElementById("news-grid");
    if (grid) {
      var chips = document.getElementById("news-chips"), current = "Toutes";
      var cats = ["Toutes"]; news.forEach(function (n) { if (cats.indexOf(n.category) < 0) cats.push(n.category); });
      chips.innerHTML = cats.map(function (c) { return '<button type="button" class="chip" data-cat="' + S.esc(c) + '" aria-pressed="' + (c === current) + '">' + S.esc(c) + "</button>"; }).join("");
      function draw() {
        var list = news.filter(function (n) { return current === "Toutes" || n.category === current; });
        grid.innerHTML = list.length ? list.map(newsCard).join("") : '<div class="empty" style="grid-column:1/-1">Aucune actualité dans cette catégorie.</div>';
      }
      chips.addEventListener("click", function (e) {
        var b = e.target.closest("[data-cat]"); if (!b) return;
        current = b.getAttribute("data-cat");
        chips.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", c === b ? "true" : "false"); });
        draw();
      });
      draw();
    }

    var og = document.getElementById("opp-grid");
    if (og) {
      var oc = document.getElementById("opp-chips"), orig = document.getElementById("opp-origin"), ocur = "Toutes", scur = "toutes";
      var types = ["Toutes"]; opps.forEach(function (o) { if (types.indexOf(o.type) < 0) types.push(o.type); });
      oc.innerHTML = types.map(function (c) { return '<button type="button" class="chip" data-type="' + S.esc(c) + '" aria-pressed="' + (c === ocur) + '">' + S.esc(c) + "</button>"; }).join("");
      var sources = [["toutes", "Toutes les sources"], ["own", "SILVER CORPORATE"], ["other", "Autres sociétés"]];
      if (orig) orig.innerHTML = sources.map(function (c) { return '<button type="button" class="chip" data-origin="' + c[0] + '" aria-pressed="' + (c[0] === scur) + '">' + c[1] + "</button>"; }).join("");
      function drawO() {
        var list = opps.filter(function (o) {
          return (ocur === "Toutes" || o.type === ocur) && (scur === "toutes" || (scur === "own") === isOwn(o));
        });
        og.innerHTML = list.length ? list.map(oppCard).join("") : '<div class="empty" style="grid-column:1/-1">Aucune opportunité ne correspond à ce filtre pour le moment.</div>';
      }
      oc.addEventListener("click", function (e) {
        var b = e.target.closest("[data-type]"); if (!b) return;
        ocur = b.getAttribute("data-type");
        oc.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", c === b ? "true" : "false"); });
        drawO();
      });
      if (orig) orig.addEventListener("click", function (e) {
        var b = e.target.closest("[data-origin]"); if (!b) return;
        scur = b.getAttribute("data-origin");
        orig.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", c === b ? "true" : "false"); });
        drawO();
      });
      drawO();
    }

    document.addEventListener("click", function (e) {
      var n = e.target.closest("[data-news]");
      if (n) { var item = news.filter(function (x) { return x.id === n.getAttribute("data-news"); })[0]; if (item) S.openDetail(newsDetail(item)); return; }
      var o = e.target.closest("[data-opp]");
      if (o) { var op = opps.filter(function (x) { return x.id === o.getAttribute("data-opp"); })[0]; if (op) S.openDetail(oppDetail(op)); }
    });
  });
})();