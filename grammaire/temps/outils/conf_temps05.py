# Configuration du lot TEMPS-05 (passé simple et imparfait : premier plan et second plan) pour generer_series.py.
# Valeurs : celles du cours du site — passé simple : action délimitée au premier plan, succession d’actions ;
# imparfait : second plan, description, habitude. Le verbe analysé peut être au passé simple ou à l’imparfait
# (champ tc des questions). Usage : LOT=05 python3 generer_series.py
import temps05_source as S
import temps05_cascade as RC

LOT = "TEMPS-05"
TITRE = "Passé simple et imparfait : premier plan, second plan"
TP = "Passé simple"
DU = "du verbe"
AUTP = "au <b>passé simple</b>"
AUTP_PAR = {"Passé simple": "au <b>passé simple</b>", "Imparfait": "à l’<b>imparfait</b>"}
CE = "ce verbe"
PL = "verbes analysés"
AIDE_TEMPS = "Observe la terminaison : -a, -it, -ut, -int ou -èrent indiquent le passé simple ; -ais, -ait, -aient indiquent l’imparfait."
AIDE_TEMPS_PAR = {
    "Passé simple": "Observe la terminaison : -a, -it, -ut, -int ou -èrent indiquent le passé simple ; mets le verbe à l’imparfait pour comparer.",
    "Imparfait": "Observe la terminaison : -ais, -ait, -ions, -iez, -aient indiquent l’imparfait ; mets le verbe au passé simple pour comparer.",
}
BAREME = {"bleue": 48, "verte": 48, "violette": 114}

VALEURS = [
    ("premier_plan", "Premier plan (action brève ou délimitée)"),
    ("succession", "Succession d’actions"),
    ("second_plan", "Second plan (action en cours)"),
    ("description", "Description (décor, portrait, état)"),
    ("habitude", "Habitude (action répétée)"),
]
ERREUR_GENERIQUE = {
    "premier_plan": "Le premier plan présente une action délimitée, vue comme un tout, qui fait avancer le récit : c’est l’emploi du passé simple. Vérifie le temps du verbe et cherche si l’action a un début et une fin.",
    "succession": "La succession d’actions suppose plusieurs actions délimitées qui se suivent, au passé simple (il se leva, prit sa canne et sortit). Cherche les autres actions de la série.",
    "second_plan": "Le second plan présente une action en cours, à l’imparfait, sur laquelle se détache une action de premier plan. Cherche une telle action brève.",
    "description": "La description, à l’imparfait, peint un décor, un personnage ou un état. Ici, le verbe décrit-il, ou fait-il avancer le récit ?",
    "habitude": "L’habitude, à l’imparfait, exprime une action répétée, souvent signalée par un complément (chaque, tous les, souvent). Cherche un tel indice.",
}
MEMO = {
    "premier_plan": "Passé simple de premier plan : il présente une action délimitée, avec un début et une fin, qui fait avancer le récit (Le téléphone sonna). C’est le temps des événements.",
    "succession": "Passé simple de succession : plusieurs actions délimitées se suivent, chacune achevée avant la suivante (Elle ouvrit la lettre, la lut et sortit). Le rythme du récit s’accélère.",
    "second_plan": "Imparfait de second plan : il présente une action en cours, sans début ni fin marqués, sur laquelle se détache une action au passé simple (Je lisais quand le téléphone sonna). Il forme l’arrière-plan du récit.",
    "description": "Imparfait de description : il peint un décor, un portrait ou un état dans un récit au passé (La pièce était sombre). Le récit semble s’arrêter le temps du tableau.",
    "habitude": "Imparfait d’habitude : il exprime une action répétée dans le passé, souvent signalée par un complément (chaque soir, tous les étés, le dimanche).",
}

# Demande de l’enseignante (14/12/2026) : « il peut être intéressant de demander aux élèves de distinguer ces deux temps
# et donc de rajouter une question passé simple/ imparfait ». La question du temps est posée et notée (1 point)
# pour chaque verbe analysé, en bleue et verte (choix limité aux deux temps) comme en violette.
QUESTION_TEMPS = True
CHOIX_TEMPS = ["Passé simple", "Imparfait"]
