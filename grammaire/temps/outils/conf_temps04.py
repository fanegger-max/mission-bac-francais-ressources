# Configuration du lot TEMPS-04 (valeurs de l'imparfait) pour generer_series.py.
# Valeurs : celles du cours du site (le-verbe-seconde) — second plan, habitude, description,
# fait ultérieur dans un récit au passé. Usage : LOT=04 python3 generer_series.py
import temps04_source as S
import temps04_cascade as RC

LOT = "TEMPS-04"
TITRE = "Les valeurs de l’imparfait"
TP = "Imparfait"
DU = "de l’imparfait"
AUTP = "à l’<b>imparfait</b>"
CE = "cet imparfait"
PL = "imparfaits"
AIDE_TEMPS = "Observe la terminaison : -ais, -ait, -ions, -iez, -aient s’ajoutent au radical du verbe."
BAREME = {"bleue": 36, "verte": 36, "violette": 79}

VALEURS = [
    ("second_plan", "Second plan (arrière-plan d’une action)"),
    ("habitude", "Habitude (action répétée)"),
    ("description", "Description (décor, portrait, atmosphère)"),
    ("ulterieur", "Fait ultérieur dans un récit au passé"),
]
ERREUR_GENERIQUE = {
    "second_plan": "L’imparfait de second plan présente une action en cours sur laquelle se détache une action brève, souvent au passé simple. Cherche une telle action de premier plan.",
    "habitude": "L’imparfait d’habitude suppose une action répétée dans le passé, souvent signalée par un complément (chaque, tous les, souvent, parfois). Cherche un tel indice.",
    "description": "L’imparfait de description peint un décor, un personnage ou une atmosphère. Ici, le verbe décrit-il un état, ou présente-t-il une action ?",
    "ulterieur": "L’imparfait de fait ultérieur présente un événement ponctuel, daté après le reste du récit (le lendemain, huit jours plus tard). Cherche une telle indication de temps.",
}
MEMO = {
    "second_plan": "Imparfait de second plan : il présente une action en cours, sans début ni fin marqués, sur laquelle se détache une action brève au passé simple (Nous étions à l’étude, quand le Proviseur entra). Il forme l’arrière-plan du récit.",
    "habitude": "Imparfait d’habitude : il exprime une action répétée dans le passé. Il est souvent signalé par un complément : chaque matin, tous les soirs, souvent, parfois, du matin au soir.",
    "description": "Imparfait de description : il peint un décor, un personnage ou une atmosphère dans un récit au passé (C’était à Mégara… ; Il neigeait). Le récit semble s’arrêter le temps du tableau.",
    "ulterieur": "Imparfait de fait ultérieur : accompagné d’une date postérieure (le lendemain, huit jours plus tard), il présente un événement ponctuel qui suit le récit, souvent comme une conséquence. Il met ce fait final en relief.",
}
