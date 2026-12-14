# Configuration du lot TEMPS-07 (valeurs du futur et du futur antérieur) pour generer_series.py.
# Valeurs : celles du cours du site pour le futur (action à venir, anticipation dans un récit au passé,
# ordre ou conseil, atténuation, hypothèse) ; pour le futur antérieur, ordre ou conseil, et l’antériorité
# (système des temps). Le verbe analysé est au futur simple ou au futur antérieur (champ tc).
# Usage : LOT=07 python3 generer_series.py
import temps07_source as S
import temps07_cascade as RC

LOT = "TEMPS-07"
TITRE = "Futur et futur antérieur : valeurs"
TP = "Futur simple"
DU = "du verbe"
AUTP = "au <b>futur</b>"
AUTP_PAR = {"Futur simple": "au <b>futur simple</b>", "Futur antérieur": "au <b>futur antérieur</b>"}
CE = "ce verbe"
PL = "verbes analysés"
AIDE_TEMPS = "Futur simple : radical + -rai, -ras, -ra, -rons, -rez, -ront. Futur antérieur : auxiliaire avoir ou être au futur + participe passé. Le conditionnel prend -rais, -rait, -raient."
AIDE_TEMPS_PAR = {
    "Futur simple": "Terminaison -rai, -ras, -ra, -rons, -rez, -ront : c’est le futur simple. Attention : -rais, -rait, -rions, -riez, -raient sont les terminaisons du conditionnel présent.",
    "Futur antérieur": "Auxiliaire au futur simple + participe passé (j’aurai fini, elle sera partie) : c’est le futur antérieur. Avec l’auxiliaire au conditionnel (j’aurais fini), ce serait le conditionnel passé.",
}
BAREME = {"bleue": 48, "verte": 48, "violette": 102}

VALEURS = [
    ("avenir", "Action à venir"),
    ("anticipation", "Anticipation dans un récit au passé"),
    ("ordre", "Ordre ou conseil"),
    ("attenuation", "Atténuation (politesse)"),
    ("hypothese", "Hypothèse (conséquence d’une condition)"),
    ("anteriorite", "Antériorité (action achevée avant une autre action future)"),
]
ERREUR_GENERIQUE = {
    "avenir": "L’action à venir est située après le moment où l’on parle, sans condition ni ordre (Demain, il pleuvra). Cherche un repère de temps futur.",
    "anticipation": "L’anticipation suppose un récit au passé : depuis le moment raconté, le futur annonce la suite (En 1785, il n’était qu’officier ; il gouvernera la France). Cherche les temps du passé autour du verbe.",
    "ordre": "L’ordre ou le conseil s’adresse à quelqu’un (souvent « tu » ou « vous ») et remplace un impératif (Vous fermerez la porte). Cherche à qui l’on parle et ce qu’on lui impose.",
    "attenuation": "L’atténuation adoucit une demande ou une remarque faite tout de suite (Je vous demanderai de sortir). L’action n’est pas renvoyée dans l’avenir.",
    "hypothese": "L’hypothèse suppose une condition, exprimée ou sous-entendue (Si tu pars, je te suivrai ; Fais un pas, et tu verras). Cherche « si », « ou » (sinon), un impératif ou un gérondif qui pose la condition.",
    "anteriorite": "L’antériorité suppose une autre action future qui vient après celle au futur antérieur (Quand tu auras fini, tu sortiras). Cherche quand, lorsque, dès que, aussitôt que.",
}
MEMO = {
    "avenir": "Futur d’action à venir : l’action se situe après le moment où l’on parle. Indices : demain, l’an prochain, bientôt, un projet, une prédiction.",
    "anticipation": "Futur d’anticipation : dans un récit au passé, le narrateur annonce ce qui se passera plus tard (on le verra plus loin ; il deviendra célèbre). Pour le lecteur, l’action est passée.",
    "ordre": "Futur d’ordre ou de conseil : il remplace l’impératif (Tu rangeras ta chambre). Au futur antérieur, il exige qu’une action soit achevée (Vous aurez fini pour midi).",
    "attenuation": "Futur d’atténuation : il rend plus polie une demande ou une remarque faite au moment où l’on parle (Je vous demanderai un peu de silence).",
    "hypothese": "Futur d’hypothèse : l’action dépend d’une condition, en général « si » + présent (Si tu viens, nous irons au cinéma), parfois un impératif ou « ou » (sinon).",
    "anteriorite": "Futur antérieur d’antériorité : l’action sera achevée avant une autre action future, au futur simple. Indices : quand, lorsque, dès que, aussitôt que, après que.",
}
# Demande de l’enseignante : identifier le temps de chaque verbe analysé, avec des leurres (conditionnel).
QUESTION_TEMPS = True
CHOIX_TEMPS = ["Futur simple", "Futur antérieur", "Conditionnel présent", "Conditionnel passé"]
