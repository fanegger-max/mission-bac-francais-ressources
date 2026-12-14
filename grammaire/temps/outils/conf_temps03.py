# Configuration du lot TEMPS-03 (valeurs du présent) pour generer_series.py.
import temps03_source as S
import temps03b_remplacements as RB
import temps03c_cascade as RC

LOT = "TEMPS-03"
TITRE = "Les valeurs du présent"
TP = "Présent"
DU = "du présent"
AUTP = "au <b>présent</b>"
CE = "ce présent"
PL = "présents"
AIDE_TEMPS = "Observe la terminaison et remplace le verbe par la même personne à l’imparfait : lequel des deux temps est employé ?"
BAREME = {"bleue": 36, "verte": 36, "violette": 72}

VALEURS = [
    ("enonciation", "Énonciation (au moment où l’on parle)"),
    ("habitude", "Habitude (action répétée)"),
    ("verite", "Vérité générale"),
    ("proche", "Passé ou futur proche"),
    ("narration", "Narration (récit de faits passés)"),
]
ERREUR_GENERIQUE = {
    "enonciation": "Le présent d’énonciation désigne ce qui se passe au moment où l’on parle. Vérifie que le contexte situe vraiment l’action à ce moment-là.",
    "habitude": "Le présent d’habitude suppose une action répétée, souvent signalée par un complément (chaque, souvent, tous les…). Cherche un tel indice dans le texte.",
    "verite": "Le présent de vérité générale énonce un fait valable pour tous et en tout temps. Ici, l’action dépend-elle d’une personne ou d’un moment précis ?",
    "proche": "Le présent de passé ou de futur proche s’appuie sur un moment tout proche (à l’instant, dans un instant, tout de suite, je sors de…). Vérifie qu’un tel indice existe.",
    "narration": "Le présent de narration raconte des faits passés, dans un récit daté ou installé au passé. Vérifie que le texte raconte bien des faits passés.",
}
MEMO = {
    "enonciation": "Présent d’énonciation : l’action a lieu au moment où l’on parle (Regarde : il neige). Il comprend les énoncés qui accomplissent l’action en la disant : je promets, j’accuse, je vous salue.",
    "habitude": "Présent d’habitude : l’action se répète. Il est souvent signalé par un complément : chaque jour, souvent, tous les soirs, le dimanche, jamais.",
    "verite": "Présent de vérité générale : le fait est valable pour tous et en tout temps. On le trouve dans les maximes, les morales, les lois scientifiques, avec des sujets généraux (on, l’homme, tout flatteur).",
    "proche": "Présent de passé ou de futur proche : l’action vient de se produire ou va se produire juste après le moment où l’on parle (je sors de…, à l’instant, je pars demain, dans un instant).",
    "narration": "Présent de narration : il raconte des faits passés comme s’ils se déroulaient sous nos yeux. On le repère dans un récit daté, après des imparfaits ou entre des passés simples ; il rend l’action vivante et met en relief un moment décisif.",
}
