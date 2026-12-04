/* ============================================================
   SILVER CORPORATE — js/projects.js
   Bibliothèque de projets (filtre par état d'avancement + fiche détaillée).
   Données : data/projects.js
   ============================================================ */
(function () {
  "use strict";
  var STATUS = {
    "realise": { label: "Réalisé", cls: "badge-green" },
    "en-cours": { label: "En cours", cls: "badge-blue" },
    "preparation": { label: "En préparation", cls: "badge-gray" },
    "long-terme": { label: "À long terme", cls: "badge-gray" }
  };

  document.addEventListener("DOMContentLoaded", function () {
    var S = window.SC, projects = window.SC_PROJECTS || [];

    function media(p) {
      return '<div class="media">' + (p.image ? '<img src="' + S.esc(p.image) + '" alt="' + S.esc(p.title) + '" loading="lazy">' : S.icon("folder")) + "</div>";
    }
    function card(p) {
      var st = STATUS[p.status] || STATUS["preparation"];
      return '<article class="card reveal in">' + media(p) +
        '<div class="badge-row"><span class="badge ' + st.cls + '">' + st.label + '</span><span class="badge badge-gray">' + S.esc(p.type || "") + "</span>" +
        (p.demo ? '<span class="badge badge-demo">Démonstration</span>' : "") + "</div>" +
        "<h3>" + S.esc(p.title) + "</h3><p>" + S.esc(p.summary) + "</p>" +
        '<div class="card-foot"><button type="button" class="btn btn-outline btn-sm" data-project="' + S.esc(p.id) + '">Voir la fiche</button></div></article>';
    }
    function detail(p) {
      var st = STATUS[p.status] || STATUS["preparation"];
      var rows = [["Présentation", p.summary], ["Objectifs", p.objectives], ["Problématique", p.problem], ["Solution envisagée", p.solution],
        ["État d'avancement", p.progress], ["Calendrier prévisionnel", p.timeline], ["Partenaires", p.partners], ["Perspectives", p.perspectives], ["Possibilités de collaboration", p.collaboration]];
      var dl = rows.filter(function (r) { return r[1]; }).map(function (r) { return "<dt>" + r[0] + "</dt><dd>" + S.esc(r[1]) + "</dd>"; }).join("");
      return '<div class="badge-row"><span class="badge ' + st.cls + '">' + st.label + '</span><span class="badge badge-gray">' + S.esc(p.type || "") + "</span>" +
        (p.demo ? '<span class="badge badge-demo">Contenu de démonstration</span>' : "") + "</div>" +
        "<h2>" + S.esc(p.title) + "</h2><dl>" + dl + "</dl>" +
        '<a class="btn btn-primary" href="contact.html?objet=' + encodeURIComponent("Collaboration : " + p.title) + '#collaboration">Collaborer sur ce projet</a>';
    }

    var home = document.getElementById("home-projects");
    if (home) home.innerHTML = projects.filter(function (p) { return !p.demo; }).concat(projects.filter(function (p) { return p.demo; })).slice(0, 3).map(card).join("");

    var grid = document.getElementById("project-grid");
    if (grid) {
      var chips = document.getElementById("project-chips"), current = "tous";
      var opts = [["tous", "Tous"]].concat(Object.keys(STATUS).map(function (k) { return [k, STATUS[k].label]; }));
      chips.innerHTML = opts.map(function (o) { return '<button type="button" class="chip" data-status="' + o[0] + '" aria-pressed="' + (o[0] === current) + '">' + o[1] + "</button>"; }).join("");
      function draw() {
        var list = projects.filter(function (p) { return current === "tous" || p.status === current; });
        grid.innerHTML = list.length ? list.map(card).join("") : '<div class="empty" style="grid-column:1/-1">Aucun projet dans cette catégorie pour le moment.</div>';
      }
      chips.addEventListener("click", function (e) {
        var b = e.target.closest("[data-status]"); if (!b) return;
        current = b.getAttribute("data-status");
        chips.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", c === b ? "true" : "false"); });
        draw();
      });
      draw();
    }

    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-project]"); if (!b) return;
      var p = projects.filter(function (x) { return x.id === b.getAttribute("data-project"); })[0];
      if (p) S.openDetail(detail(p));
    });
  });
})();