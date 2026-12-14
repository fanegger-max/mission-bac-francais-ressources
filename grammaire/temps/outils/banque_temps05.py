# Construit TEMPS-05-banque-citations-passe-simple.json à partir de temps05_source.py (textes affichés)
# et de la table des pages Wikisource ci-dessous ; chaque texte est revérifié sur la page (wikisource.verifier).
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import temps05_source as S
import wikisource as W
LF = "Fables de La Fontaine (éd. 1874)/"
PER = "Contes de Perrault (éd. 1902)/"
SYL, FIC, BB = "Les Filles du feu/Sylvie", "Miss Harriet (recueil)/Édition Conard, 1910/La Ficelle", PER + "La Barbe-Bleue"
CHA, CEN = PER + "Le petit Chaperon rouge", PER + "Cendrillon ou la petite Pantoufle de verre"
DAU, SEG = "Les Contes du lundi/La Dernière classe", "Lettres de mon moulin/La chèvre de monsieur Seguin"
MAT, PAR = "Colomba et autres contes et nouvelles/Mateo Falcone", "Contes du jour et de la nuit (éd. Flammarion, 1885)/La Parure"
C1, C3 = "Candide, ou l’Optimisme/Beuchot 1829/Chapitre 1", "Candide, ou l’Optimisme/Beuchot 1829/Chapitre 3"
PAGES = {
 "P01": SYL, "P02": SEG, "P03": LF + "Le Corbeau et le Renard", "P04": CEN, "P05": CEN, "P06": BB, "P07": FIC, "P08": CHA,
 "P09": "Le Grand Meaulnes/I/01", "P10": LF + "Le Lion et le Rat", "P11": CHA, "P12": LF + "Les Animaux malades de la peste",
 "P13": "Le Tour du monde en quatre-vingts jours/Chapitre 1", "P14": LF + "La Colombe et la Fourmi", "P15": FIC, "P16": BB,
 "P17": DAU, "P18": "L’Assommoir/Chapitre I", "P19": "Contes populaires de la Gascogne/La Besace", "P20": PAR,
 "P21": SYL, "P22": SYL, "P23": C3, "P24": "Un cœur virginal/11",
 "P25": C1, "P26": FIC, "P27": CEN, "P28": MAT, "P29": BB, "P30": LF + "Le Lion et le Rat", "P31": LF + "Le Renard et la Cigogne",
 "P32": DAU, "P33": CHA, "P34": SYL, "P35": FIC, "P36": DAU,
 "P37": SEG, "P38": DAU, "P39": C3, "P40": BB, "P41": "Boule de suif (recueil)/Boule de Suif", "P42": PAR,
 "P43": "Le Comte de Monte-Cristo/Chapitre 1", "P44": LF + "Le Corbeau et le Renard", "P45": LF + "La Colombe et la Fourmi",
 "P46": "Mémoires du Général Baron de Marbot/Tome 1/Chapitre XXXIII", "P47": SYL, "P48": MAT,
}
# Écarts entre texte affiché et texte de la page (graphie modernisée).
ECARTS = {
 "P31": [("très fort", "très-fort")],
}
NOTES = {
 "P31": "Graphie modernisée à l’affichage (« très-fort » → « très fort »).",
 "P20": "« Mme » : abréviation avec exposant sur la page (M<sup>me</sup>).",
}
if __name__ == "__main__":
    cands, ecarts = [], {}
    for sup, series in S.SERIES.items():
        for serie, qs in series.items():
            for q in qs:
                if not q["cand"]:
                    continue
                src = q["t"]
                for aff, ori in ECARTS.get(q["cand"], []):
                    src = src.replace(aff, ori)
                p = PAGES[q["cand"]]
                e = W.verifier(p, src)
                if e:
                    ecarts[q["cand"]] = e
                cands.append({"id": "temps-cand-ps-" + q["cand"][1:], "texte": q["t"], "texte_source": src if src != q["t"] else "(identique)",
                              "reference": q["ref"], "page": p, "url": "https://fr.wikisource.org/wiki/" + p.replace(" ", "_"),
                              "verbe_cible": q["c"], "temps_cible": q.get("tc"), "valeurs_acceptees": q["acc"], "serie": serie, "support": sup,
                              "remarques": [NOTES[q["cand"]]] if q["cand"] in NOTES else [],
                              "statut": "source_verifiee_texte_exact" if not e else "ECART",
                              "verification": "2026-12-14, page Wikisource lue (rendu action=render), chaque segment comparé au texte de la page"})
    cands.sort(key=lambda c: c["id"])
    B = {"version": 1, "lot": "TEMPS-05", "date": "2026-12-14", "statut": "banque_employee", "exercice": "TEMPS-05 passé simple et imparfait",
         "regles": ["Aucune citation fabriquée : chaque texte est lu sur la page Wikisource indiquée.", "« […] » marque une coupe ; « / » un retour au vers.",
                    "Graphie modernisée à l’affichage, graphie d’origine dans texte_source.", "Aucun texte commun aux deux supports."],
         "candidats": cands}
    json.dump(B, open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "TEMPS-05-banque-citations-passe-simple.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(cands), "écarts :", json.dumps(ecarts, ensure_ascii=False, indent=1))
