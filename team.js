/* ============================================================
   SILVER CORPORATE — js/team.js
   Affiche l'équipe (page Groupe : #team-grid ; accueil : #home-team).
   Données : data/team.js
   ============================================================ */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var S = window.SC, team = (window.SC_TEAM || []).filter(function (m) { return m && m.name; });

    function initials(name) {
      return name.split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w.charAt(0).toUpperCase(); }).join("");
    }
    function isUrl(u) { return /^https?:\/\//.test(u || ""); }
    function card(m) {
      var avatar = m.photo
        ? '<div class="avatar"><img src="' + S.esc(m.photo) + '" alt="Photo de ' + S.esc(m.name) + '" loading="lazy"></div>'
        : '<div class="avatar" aria-hidden="true">' + S.esc(initials(m.name)) + "</div>";
      var links = "";
      if (m.email) links += '<a class="icon-btn" href="mailto:' + S.esc(m.email) + '" aria-label="E-mail de ' + S.esc(m.name) + '">' + S.icon("mail") + "</a>";
      if (isUrl(m.linkedin)) links += '<a class="icon-btn" href="' + S.esc(m.linkedin) + '" target="_blank" rel="noopener" aria-label="LinkedIn de ' + S.esc(m.name) + '">' + S.icon("linkedin") + "</a>";
      return '<article class="card team-card reveal in">' + avatar +
        "<h3>" + S.esc(m.name) + "</h3>" +
        (m.role ? '<div class="team-role">' + S.esc(m.role) + "</div>" : "") +
        (m.branch ? '<div class="badge-row" style="justify-content:center"><span class="badge badge-blue">' + S.esc(m.branch) + "</span></div>" : "") +
        (m.bio ? "<p>" + S.esc(m.bio) + "</p>" : "") +
        (links ? '<div class="team-links">' + links + "</div>" : "") + "</article>";
    }

    var grid = document.getElementById("team-grid");
    if (grid) {
      grid.innerHTML = team.length
        ? team.map(card).join("")
        : '<div class="notice" style="grid-column:1/-1">La présentation de l\'équipe sera disponible prochainement.</div>';
    }

    var home = document.getElementById("home-team");
    if (home && team.length) {
      home.innerHTML = team.slice(0, 4).map(card).join("");
      var sec = document.getElementById("home-team-section");
      if (sec) sec.hidden = false;
    }
  });
})();