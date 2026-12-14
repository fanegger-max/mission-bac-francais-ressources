# Construit TEMPS-04-banque-citations-imparfait.json à partir de temps04_source.py (textes affichés)
# et de la table des pages Wikisource ci-dessous (vérifiées une à une le 14/12/2026).
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import temps04_source as S
LF = "Fables de La Fontaine (éd. 1874)/"
PAGES = {
 "I01": LF + "Le Savetier et le Financier", "I02": "Salammbô/Le Festin", "I03": LF + "Le Rat de Ville, et le Rat des Champs",
 "I04": "Mémoires du Général Baron de Marbot/Tome 1/Chapitre XXXIII", "I05": "Contes du jour et de la nuit (éd. Flammarion, 1885)/La Parure",
 "I06": "Candide, ou l’Optimisme/Beuchot 1829/Chapitre 3", "I07": "Candide, ou l’Optimisme/Beuchot 1829/Chapitre 1",
 "I08": "La Princesse de Clèves, édition Lepetit, 1820/Première partie", "I09": "Du côté de chez Swann/Partie 1",
 "I10": "L’Éducation sentimentale, éd. Conard, 1910/I/I", "I11": "Arsène Lupin gentleman-cambrioleur/L’évasion d’Arsène Lupin",
 "I12": LF + "Le Loup et le Chien", "I13": "Les Contemplations/« Elle avait pris ce pli dans son âge enfantin »",
 "I14": "Les Fleurs du mal (1868)/La Vie antérieure", "I15": "Madame Bovary/Première partie/1", "I16": "Un cœur virginal/11",
 "I17": "Les Filles du feu/Sylvie", "I18": LF + "Le Héron", "I19": "Méditations poétiques (éd. originale 1820)/Le Lac",
 "I20": "Germinal/Partie I/Chapitre 1", "I21": "Salammbô/Le Festin", "I22": "Contes du jour et de la nuit (éd. Flammarion, 1885)/La Parure",
 "I23": "Au bonheur des dames/1", "I24": "Les Misérables/Tome 1/Livre 2/01", "I25": "Clair de lune (recueil, 1884)/Les Bijoux",
 "I26": "Mémoires d’outre-tombe/Première partie/Livre III", "I27": "Germinal/Partie I/Chapitre 1", "I28": "Les Fleurs du mal (1868)/Le Cygne",
 "I29": "Candide, ou l’Optimisme/Beuchot 1829/Chapitre 1", "I30": LF + "Le Lièvre et les Grenouilles", "I31": LF + "La Laitière et le Pot au lait",
 "I32": "Rome (Zola)/Chapitre II", "I33": "Œuvres (Rimbaud)/Poésies/Ma Bohème", "I34": "L’Expiation", "I35": "Trois Contes (Flaubert)/Un Cœur simple",
 "I36": "La Princesse de Clèves, édition Lepetit, 1820/Première partie", "I37": LF + "Le Héron",
 "I38": "Les Contemplations/« Elle avait pris ce pli dans son âge enfantin »", "I39": "Les Filles du feu/Sylvie",
 "I40": "Les Fleurs du mal (1868)/La Vie antérieure", "I41": "Les Misérables/Tome 1/Livre 2/01", "I42": "Madame Bovary/Première partie/1",
 "I43": "Trois Contes (Flaubert)/Un Cœur simple", "I44": "La Princesse de Clèves, édition Lepetit, 1820/Première partie",
 "I45": LF + "Le Loup et le Chien", "I46": "Promenades Littéraires (Gourmont)/Lucile de Chateaubriand",
 "I47": "Contes populaires de la Gascogne/La Besace", "I48": LF + "La Laitière et le Pot au lait",
}
# Écarts entre texte affiché et texte de la page (graphie modernisée, coquilles de l’édition numérisée).
ECARTS = {
 "I19": [("entendait", "entendoit"), ("frappaient", "frappoient"), ("Tout à coup", "Tout-à-coup")],
 "I44": [("partout", "par-tout"), ("de La Marck", "de la Marck")],
 "I35": [("Mme Aubain", "M Aubain")], "I43": [("Mme Aubain", "M Aubain")],
 "I46": [("on n’a donné", "on n’adonné")],
}
NOTES = {
 "I19": "Graphie modernisée à l’affichage (décision du 14/12) ; graphie de l’édition de 1820 dans texte_source.",
 "I44": "Graphie modernisée à l’affichage ; édition Lepetit 1820.",
 "I35": "La page Wikisource rend « Mme » par « M » (exposant perdu) ; affiché « Mme ».",
 "I43": "La page Wikisource rend « Mme » par « M » (exposant perdu) ; affiché « Mme ».",
 "I46": "Coquille de l’édition numérisée (« n’adonné ») corrigée à l’affichage.",
 "I15": "La page affiche une lettrine (« N ous ») ; texte identique une fois la lettrine recollée.",
 "I04": "Le général qui parle est d’Hautpoul (contexte de la page, phrase précédente).",
 "I16": "« Il » désigne Léonor (phrase précédente : « Léonor tint parole. »).",
}
cands = []
for sup, series in S.SERIES.items():
    for serie, qs in series.items():
        for q in qs:
            if not q["cand"]:
                continue
            src = q["t"]
            for aff, ori in ECARTS.get(q["cand"], []):
                src = src.replace(aff, ori)
            p = PAGES[q["cand"]]
            cands.append({"id": "temps-cand-imp-" + q["cand"][1:], "texte": q["t"], "texte_source": src if src != q["t"] else "(identique)",
                          "reference": q["ref"], "page": p, "url": "https://fr.wikisource.org/wiki/" + p.replace(" ", "_"),
                          "verbe_cible": q["c"], "valeurs_acceptees": q["acc"], "serie": serie, "support": sup,
                          "remarques": [NOTES[q["cand"]]] if q["cand"] in NOTES else [],
                          "statut": "source_verifiee_texte_exact",
                          "verification": "2026-12-14, page Wikisource lue (API parse), chaque segment comparé au texte de la page"})
cands.sort(key=lambda c: c["id"])
B = {"version": 1, "lot": "TEMPS-04", "date": "2026-12-14", "statut": "banque_employee", "exercice": "TEMPS-04 valeurs de l’imparfait",
     "regles": ["Aucune citation fabriquée : chaque texte est lu sur la page Wikisource indiquée.", "« […] » marque une coupe ; « / » un retour au vers.",
                "Graphie modernisée à l’affichage, graphie d’origine dans texte_source.", "Aucun texte commun aux deux supports."],
     "candidats": cands}
json.dump(B, open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "TEMPS-04-banque-citations-imparfait.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(cands))
