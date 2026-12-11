// =====================================================================
//  GALERIE : agrandit une photo quand on clique dessus, avec des flèches
//  pour passer à la photo suivante de la même année.
//  Ne rien modifier ici : les photos se rangent dans gallery.html.
// =====================================================================
$(function () {
	$(".galerie").each(function () {
		$(this).find("img").each(function () {
			$(this).wrap('<a href="' + this.getAttribute("src") + '"></a>');
		});
		$(this).magnificPopup({ delegate: "a", type: "image", gallery: { enabled: true, tCounter: "%curr% sur %total%" } });
	});
});
