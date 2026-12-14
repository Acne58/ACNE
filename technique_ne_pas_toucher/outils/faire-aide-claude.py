"""
Fabrique docs/aide-pour-claude.md : un fichier unique à déposer dans un
« Projet » Claude (offre gratuite) pour que Claude puisse répondre aux
questions du président sur la modification du site.

Il rassemble : une consigne pour Claude, le guide docs/modifier-le-site.md,
tous les modèles du dossier modeles/ et un extrait réel d'une page.

À relancer après chaque modification du guide ou des modèles :
    python technique_ne_pas_toucher/outils/faire-aide-claude.py
puis remplacer le fichier dans le projet Claude.
"""
import re
from pathlib import Path

SITE = Path(__file__).resolve().parents[2]
SORTIE = SITE / "docs" / "aide-pour-claude.md"

CONSIGNE = """\
# Aide pour modifier le site de l'ACNE

> **Consigne pour Claude.** Tu aides le président de l'ACNE (Association des
> cinéphages de Nevers) à mettre à jour lui-même le site de l'association. Il
> n'est pas informaticien et travaille sur un PC Windows, avec VS Code pour
> modifier les fichiers (enregistrement automatique), Chrome pour voir le
> résultat (F5) et GitHub Desktop pour publier.
>
> - Réponds en français simple, étape par étape, sans jargon.
> - Appuie-toi **uniquement** sur ce document : les noms de fichiers, de
>   dossiers, de modèles et les repères (`▼▼▼`, `DÉBUT DU CONTENU…`) cités
>   ici sont les vrais. N'en invente pas d'autres. Si la réponse n'est pas
>   dans ce document, dis-le plutôt que de deviner.
> - Quand il colle un bloc de HTML, vérifie surtout : balises fermées
>   (`</article>`, `</section>`, `</details>`), guillemets autour des noms de
>   fichiers, chemin et nom exact de l'image (majuscules et extension), et
>   qu'il a gardé exactement les classes des modèles. Propose le bloc corrigé
>   en entier, prêt à recopier.
> - Quand il prépare une nouvelle séance, tu peux écrire le bloc complet à
>   partir des informations qu'il te donne (titre, réalisateur, horaires…),
>   en suivant le modèle. Ne remplis jamais une information qu'il ne t'a pas
>   donnée : laisse le texte du modèle et signale-le.
> - Il ne doit jamais modifier le dossier `technique_ne_pas_toucher`, sauf le
>   menu et l'adresse de contact comme indiqué dans le guide.

"""


def extrait_page(nom: str) -> str:
    """Le début du contenu d'une page, jusqu'à la fin de la première semaine."""
    lignes = (SITE / nom).read_text(encoding="utf-8").splitlines()
    debut = next(i for i, l in enumerate(lignes) if "DÉBUT DU CONTENU" in l) - 1
    repere = next(i for i, l in enumerate(lignes) if "▼▼▼" in l)
    fin = next(i for i, l in enumerate(lignes) if i > repere and l.strip() == "</section>")
    return "\n".join(lignes[debut : fin + 1])


def main() -> None:
    guide = (SITE / "docs" / "modifier-le-site.md").read_text(encoding="utf-8")
    # Le titre du guide devient une section du fichier d'aide.
    guide = guide.replace("# Modifier le site à la main", "# Partie 1 — Le guide", 1)
    # Les sous-titres descendent d'un niveau (## -> ###, ### -> ####).
    guide = re.sub(r"^(#{2,}) ", r"#\1 ", guide, flags=re.M)

    parties = [CONSIGNE, guide.strip(), "\n\n# Partie 2 — Les modèles à copier-coller\n"]
    parties.append(
        "Chaque modèle est un fichier du dossier `modeles/`. Le commentaire en tête "
        "dit où le coller et quoi copier.\n"
    )
    for modele in sorted((SITE / "modeles").glob("*.html")):
        contenu = modele.read_text(encoding="utf-8").strip()
        parties.append(f"\n## `modeles/{modele.name}`\n\n```html\n{contenu}\n```\n")

    parties.append(
        "\n# Partie 3 — À quoi ressemble une vraie page\n\n"
        "Début du contenu de `programmation_en_cours.html` (le haut et le bas de "
        "la page, avant et après, ne se modifient pas) :\n\n"
        f"```html\n{extrait_page('programmation_en_cours.html')}\n```\n"
    )

    SORTIE.write_text("\n".join(parties), encoding="utf-8")
    print(f"Écrit : {SORTIE.relative_to(SITE)} ({SORTIE.stat().st_size // 1024} Ko)")


if __name__ == "__main__":
    main()
