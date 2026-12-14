# Configuration du lot TEMPS-06 (valeurs des temps composés) pour generer_series.py.
# Valeurs : celles du cours du site pour les temps composés — antériorité, état résultant.
# Le verbe analysé est au passé composé, au plus-que-parfait ou au passé antérieur (champ tc).
# Usage : LOT=06 python3 generer_series.py
import temps06_source as S
import temps06_cascade as RC

LOT = "TEMPS-06"
TITRE = "Temps composés : antériorité, état résultant"
TP = "Plus-que-parfait"
DU = "du verbe"
AUTP = "à un <b>temps composé</b>"
AUTP_PAR = {"Passé composé": "au <b>passé composé</b>", "Plus-que-parfait": "au <b>plus-que-parfait</b>", "Passé antérieur": "au <b>passé antérieur</b>"}
CE = "ce verbe"
PL = "verbes analysés"
AIDE_TEMPS = "Un temps composé associe un auxiliaire (avoir ou être) et un participe passé : le temps de l’auxiliaire donne le nom du temps composé."
AIDE_TEMPS_PAR = {
    "Passé composé": "Auxiliaire au présent + participe passé (il a vu, elle est partie) : c’est le passé composé.",
    "Plus-que-parfait": "Auxiliaire à l’imparfait + participe passé (il avait vu, elle était partie) : c’est le plus-que-parfait.",
    "Passé antérieur": "Auxiliaire au passé simple + participe passé (il eut vu, elle fut partie) : c’est le passé antérieur.",
}
BAREME = {"bleue": 48, "verte": 48, "violette": 102}

VALEURS = [
    ("anteriorite", "Antériorité (action achevée avant une autre)"),
    ("etat_resultant", "État résultant (situation laissée par l’action achevée)"),
]
ERREUR_GENERIQUE = {
    "anteriorite": "L’antériorité suppose une autre action, ou un moment, qui vient après l’action au temps composé (Quand il eut fini, il sortit). Cherche cette action postérieure et un mot qui marque l’ordre (quand, dès que, après que, déjà).",
    "etat_resultant": "L’état résultant suppose que le texte s’intéresse au résultat de l’action, à la situation qu’elle a laissée (La nuit est tombée : il fait noir). Cherche ce qui décrit la situation obtenue.",
}
MEMO = {
    "anteriorite": "Temps composé d’antériorité : l’action est achevée avant une autre action ou un autre moment, exprimé par le temps simple correspondant (passé composé et présent, plus-que-parfait et imparfait ou passé simple, passé antérieur et passé simple). Indices : quand, lorsque, dès que, après que, aussitôt que, déjà.",
    "etat_resultant": "Temps composé d’état résultant : l’action est achevée et le texte en montre le résultat, la situation qu’elle a laissée au moment dont on parle (Il a vieilli : il marche avec une canne). Indices : maintenant, déjà, la description de l’état obtenu.",
}
# Deux valeurs seulement : une alternance stricte rendrait la réponse prévisible.
# Au plus deux questions de suite avec la même valeur principale (au lieu d’une).
SUITE_MAX = 2
# Demande de fanny : identifier le temps composé de chaque verbe analysé (question notée).
QUESTION_TEMPS = True
CHOIX_TEMPS = ["Passé composé", "Plus-que-parfait", "Passé antérieur"]
