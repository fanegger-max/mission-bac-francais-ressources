# Construit TEMPS-07-banque-citations-futur.json à partir de temps07_source.py (textes affichés)
# et de la table des pages Wikisource ci-dessous ; chaque texte est revérifié sur la page (wikisource.verifier).
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import temps07_source as S
import wikisource as W
LF = "Fables de La Fontaine (éd. 1874)/"
PER = "Contes de Perrault (éd. 1902)/"
SYL, FIC, BB = "Les Filles du feu/Sylvie", "Miss Harriet (recueil)/Édition Conard, 1910/La Ficelle", PER + "La Barbe-Bleue"
CHA, CEN = PER + "Le petit Chaperon rouge", PER + "Cendrillon ou la petite Pantoufle de verre"
DAU, SEG = "Les Contes du lundi/La Dernière classe", "Lettres de mon moulin/La chèvre de monsieur Seguin"
MAT, PAR = "Colomba et autres contes et nouvelles/Mateo Falcone", "Contes du jour et de la nuit (éd. Flammarion, 1885)/La Parure"
C1, C3 = "Candide, ou l’Optimisme/Beuchot 1829/Chapitre 1", "Candide, ou l’Optimisme/Beuchot 1829/Chapitre 3"
BS, ZO, MA = "Boule de suif (recueil)/Boule de Suif", "L’Assommoir/Chapitre I", "Colomba et autres contes et nouvelles/Mateo Falcone"
MEA, MC = "Le Grand Meaulnes/I/01", "Le Comte de Monte-Cristo/Chapitre 1"
RIQ, POU, CHAT, BEL, PEAU, FEES = PER + "Riquet à la Houppe", PER + "Le Petit Poucet", PER + "Le maître Chat ou le Chat botté", PER + "La Belle au Bois dormant", PER + "Peau d’Âne", PER + "Les Fées"
MC2, MC3, MC5 = "Le Comte de Monte-Cristo/Chapitre 2", "Le Comte de Monte-Cristo/Chapitre 3", "Le Comte de Monte-Cristo/Chapitre 5"
PAGES = {
 "F01": MA, "F02": FEES, "F03": POU, "F04": MC2, "F05": RIQ, "F06": "Les Misérables/Tome 1/Livre 4/03", "F07": MC3, "F08": LF + "Le Loup et le Chien",
 "F09": MC3, "F10": MC5, "F11": BS, "F12": SYL,
 "F13": ZO, "F14": RIQ, "F15": ZO, "F16": "Contes populaires de la Gascogne/La Besace", "F17": BS, "F18": "Mémoires du Général Baron de Marbot/Tome 1/Chapitre XXXIII",
 "F19": DAU, "F20": BS, "F21": BB, "F22": MA, "F23": MC, "F24": MEA,
 "F25": MA, "F26": BEL, "F27": CHAT, "F28": LF + "Les deux Pigeons", "F29": "Ultima verba (Hugo)", "F30": MC3, "F31": MC2, "F32": SEG,
 "F33": "Sensation/Édition Vanier 1895", "F34": BS, "F35": ZO, "F36": "Madame Bovary/Première partie/1",
 "F37": CHAT, "F38": PEAU, "F39": MA, "F40": SEG, "F41": PAR, "F42": ZO, "F43": MC2, "F44": BS, "F45": CEN, "F46": BB, "F47": MC5, "F48": MC3,
}
# Écarts entre texte affiché (graphie modernisée) et texte de la page.
ECARTS = {"F35": [("expédié ça", "expédié çà")], "F38": [("À peine mon bâton", "A peine mon bâton")]}
NOTES = {
 "F10": "Coupe « […] » : la proposition « peut-être votre fils a-t-il négligé quelque formalité de douane ou de santé, et, » est omise.",
 "F35": "Coupe « […] » au début : « Mettez-vous là, je vous ai gardé votre place… » (déjà cité en TEMPS-06) est omis ; « çà » modernisé en « ça ».",
 "F38": "« A peine » (majuscule sans accent de l’édition) modernisé en « À peine ».",
 "F47": "Coupe « […] » : trois phrases (Mercédès rougit… Fernand se tourmentait…) entre les deux répliques ; seule « Mercédès rougit. » est gardée avant la coupe.",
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
                cands.append({"id": "temps-cand-fu-" + q["cand"][1:], "texte": q["t"], "texte_source": src if src != q["t"] else "(identique)",
                              "reference": q["ref"], "page": p, "url": "https://fr.wikisource.org/wiki/" + p.replace(" ", "_"),
                              "verbe_cible": q["c"], "temps_cible": q.get("tc"), "valeurs_acceptees": q["acc"], "serie": serie, "support": sup,
                              "remarques": [NOTES[q["cand"]]] if q["cand"] in NOTES else [],
                              "statut": "source_verifiee_texte_exact" if not e else "ECART",
                              "verification": "2026-12-14, page Wikisource lue (rendu action=render), chaque segment comparé au texte de la page"})
    cands.sort(key=lambda c: c["id"])
    B = {"version": 1, "lot": "TEMPS-07", "date": "2026-12-14", "statut": "banque_employee", "exercice": "TEMPS-07 valeurs du futur et du futur antérieur",
         "regles": ["Aucune citation fabriquée : chaque texte est lu sur la page Wikisource indiquée.", "« […] » marque une coupe ; « / » un retour au vers.",
                    "Graphie modernisée à l’affichage, graphie d’origine dans texte_source.", "Aucun texte commun aux deux supports."],
         "candidats": cands}
    json.dump(B, open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "TEMPS-07-banque-citations-futur.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(cands), "écarts :", json.dumps(ecarts, ensure_ascii=False, indent=1))
