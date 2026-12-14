// =====================================================================
//  PIED DE PAGE DU SITE : logo, adresse de contact, réseaux sociaux
//  Ce fichier est utilisé par TOUTES les pages : une modification ici
//  change le pied de page partout.
// =====================================================================

var CONTACT = "contact@acne-cine.com";

// ---------------------------------------------------------------------
//  Ne rien modifier en dessous de cette ligne
//  (les liens des réseaux sociaux sont dans entete.js, même dossier)
// ---------------------------------------------------------------------
(function () {
	var script = document.currentScript;
	var racine = script.src.replace(/technique_ne_pas_toucher\/js\/pied-de-page\.js(\?.*)?$/, "");

	script.insertAdjacentHTML("beforebegin",
		'<footer class="footer-area">' +
			'<div class="container"><div class="row">' +
				'<div class="col-12 col-sm-6 col-xl-8"><div class="footer-widget mb-70">' +
					'<a href="' + racine + 'index.html" class="foo-logo d-block mb-4"><img src="' + racine + 'img/core-img/acne_logo_prev_ui.png" alt="ACNE"></a>' +
					"<p>Association des cinéphages de Nevers</p>" +
				"</div></div>" +
				'<div class="col-12 col-sm-6 col-xl-4"><div class="footer-widget mb-70">' +
					'<h6 class="widget-title">Nous contacter</h6>' +
					'<div class="contact-address"><a href="mailto:' + CONTACT + '">' + CONTACT + "</a></div>" +
					'<div class="footer-social-area">' +
						'<a href="' + RESEAUX.facebook + '" target="_blank" class="facebook"><i class="fa fa-facebook"></i></a>' +
						'<a href="' + RESEAUX.twitter + '" target="_blank" class="twitter"><i class="fa fa-twitter"></i></a>' +
						'<a href="' + RESEAUX.instagram + '" target="_blank" class="instagram"><i class="fa fa-instagram"></i></a>' +
					"</div>" +
				"</div></div>" +
			"</div></div>" +
			'<div class="copywrite-area"><div class="container"><div class="row align-items-center"><div class="col-12">' +
				// Le lien vers Colorlib est obligatoire : licence CC BY 3.0 du modèle graphique
				'<p class="copywrite-text">Copyright &copy; ACNE ' + new Date().getFullYear() +
				' — Tous droits réservés | This template is made with <i class="fa fa-heart-o" aria-hidden="true"></i> by ' +
				'<a href="https://colorlib.com" target="_blank">Colorlib</a></p>' +
			"</div></div></div></div>" +
		"</footer>"
	);
})();
