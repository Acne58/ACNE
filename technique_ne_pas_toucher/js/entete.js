// =====================================================================
//  EN-TÊTE DU SITE : réseaux sociaux, logo et menu
//  Ce fichier est utilisé par TOUTES les pages : une modification ici
//  change le menu partout.
//
//  Pour ajouter, renommer ou retirer une entrée du menu, modifiez la
//  liste MENU ci-dessous. Chaque ligne : ["Texte affiché", "page.html"],
//  Une entrée avec un sous-menu : ["Texte", [ ...lignes du sous-menu... ]],
//  Attention aux guillemets " " et aux virgules en fin de ligne.
// =====================================================================

var MENU = [
	["Accueil", "index.html"],
	["Programmation", [
		["Actuellement", "programmation_en_cours.html"],
		["Courts métrages", "programmation_courts_métrages.html"],
		["Précédemment", "programmation_passee.html"],
	]],
	["Liens", "lien.html"],
	["Galerie", "gallery.html"],
	["Nous contacter", "contact.html"],
	["Lieux", "nous_situer.html"],
	["Adhésions", "pour_adhérer.html"],
	["Informations Pratiques", "nous_situer.html"],
];

var RESEAUX = {
	facebook: "https://www.facebook.com/acneasso/",
	twitter: "http://twitter.com/ACNEnevers",
	instagram: "https://www.instagram.com/acnenevers/",
};

// ---------------------------------------------------------------------
//  Ne rien modifier en dessous de cette ligne
// ---------------------------------------------------------------------
(function () {
	var script = document.currentScript;
	// Adresse du dossier du site (fonctionne aussi pour les pages du dossier films/)
	var racine = script.src.replace(/technique_ne_pas_toucher\/js\/entete\.js(\?.*)?$/, "");
	var pageActuelle = decodeURIComponent(location.pathname).split("/").pop() || "index.html";

	function estActive(entree) {
		var cible = entree[1];
		if (Array.isArray(cible)) return cible.some(estActive);
		return cible === pageActuelle;
	}

	function lien(entree, premier) {
		var texte = entree[0], cible = entree[1];
		var classe = estActive(entree) ? ' class="active"' : "";
		if (Array.isArray(cible)) {
			return "<li" + classe + '><a href="#">' + texte + '</a><ul class="dropdown">' +
				cible.map(function (e) { return '<li><a href="' + racine + e[1] + '">' + e[0] + "</a></li>"; }).join("") +
				"</ul></li>";
		}
		return "<li" + classe + "><a" + (premier ? ' class="font-15px"' : "") + ' href="' + racine + cible + '">' + texte + "</a></li>";
	}

	script.insertAdjacentHTML("beforebegin",
		'<header class="header-area">' +
			'<div class="top-header-area"><div class="container"><div class="row align-items-center">' +
				'<div class="col-12 col-md-6"></div>' +
				'<div class="col-12 col-md-6"><div class="top-meta-data d-flex align-items-center justify-content-end">' +
					'<div class="top-social-info">' +
						'<a href="' + RESEAUX.facebook + '" target="_blank"><i class="fa fa-facebook"></i></a>' +
						'<a href="' + RESEAUX.twitter + '" target="_blank"><i class="fa fa-twitter"></i></a>' +
						'<a href="' + RESEAUX.instagram + '" target="_blank"><i class="fa fa-instagram"></i></a>' +
					"</div>" +
					'<span class="login-btn"></span>' +
				"</div></div>" +
			"</div></div></div>" +
			'<div class="vizew-main-menu" id="sticker"><div class="classy-nav-container breakpoint-off"><div class="container">' +
				'<nav class="classy-navbar justify-content-between" id="vizewNav">' +
					'<a href="' + racine + 'index.html" class="nav-brand"><img src="' + racine + 'img/core-img/acne_logo_prev_ui.png" alt="ACNE"></a>' +
					'<div class="classy-navbar-toggler"><span class="navbarToggler"><span></span><span></span><span></span></span></div>' +
					'<div class="classy-menu">' +
						'<div class="classycloseIcon"><div class="cross-wrap"><span class="top"></span><span class="bottom"></span></div></div>' +
						'<div class="classynav"><ul>' + MENU.map(function (e, i) { return lien(e, i === 0); }).join("") + "</ul></div>" +
					"</div>" +
				"</nav>" +
			"</div></div></div>" +
		"</header>"
	);
})();
