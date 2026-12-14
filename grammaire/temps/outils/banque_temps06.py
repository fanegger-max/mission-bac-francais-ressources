# Construit TEMPS-06-banque-citations-temps-composes.json à partir de temps06_source.py (textes affichés)
# et de la table des pages Wikisource ci-dessous ; chaque texte est revérifié sur la page (wikisource.verifier).
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import temps06_source as S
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
PAGES = {
 "C01": BS, "C02": BS, "C03": CEN, "C04": LF + "Le Coche et la Mouche", "C05": C3, "C06": ZO, "C07": ZO, "C08": MA,
 "C09": BS, "C10": CEN, "C11": MA, "C12": MA,
 "C13": BS, "C14": ZO, "C15": BS, "C16": "Tristesse (Musset)", "C17": BS, "C18": ZO,
 "C19": "Sagesse/« Le ciel est, par-dessus le toit »", "C20": MA, "C21": BS, "C22": C1, "C23": "Les Fleurs du mal (1868)/L’Ennemi", "C24": MA,
 "C25": MA, "C26": DAU, "C27": CEN, "C28": SYL, "C29": CHA, "C30": "Les Fleurs du mal (1868)/L’Ennemi", "C31": MC, "C32": PAR,
 "C33": MEA, "C34": "Tristesse (Musset)", "C35": CEN, "C36": SYL,
 "C37": DAU, "C38": ZO, "C39": BB, "C40": ZO, "C41": C3, "C42": MEA, "C43": MEA, "C44": PAR, "C45": MA, "C46": ZO, "C47": MC, "C48": SYL,
}
# Écarts entre texte affiché et texte de la page.
ECARTS = {}
NOTES = {
 "C32": "« Mme » : abréviation avec exposant sur la page (M<sup>me</sup>).",
 "C37": "« M. Hamel » : abréviation de la page conservée.",
 "C44": "Coupe « […] » : un astérisme (⁂) et deux phrases omis entre le retour de Loisel et « Au bout d’une semaine ».",
 "C18": "Début de phrase coupé (« […] ») : la phrase commence par « Un instant, au milieu de l’allée centrale… puis, ».",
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
                cands.append({"id": "temps-cand-tc-" + q["cand"][1:], "texte": q["t"], "texte_source": src if src != q["t"] else "(identique)",
                              "reference": q["ref"], "page": p, "url": "https://fr.wikisource.org/wiki/" + p.replace(" ", "_"),
                              "verbe_cible": q["c"], "temps_cible": q.get("tc"), "valeurs_acceptees": q["acc"], "serie": serie, "support": sup,
                              "remarques": [NOTES[q["cand"]]] if q["cand"] in NOTES else [],
                              "statut": "source_verifiee_texte_exact" if not e else "ECART",
                              "verification": "2026-12-14, page Wikisource lue (rendu action=render), chaque segment comparé au texte de la page"})
    cands.sort(key=lambda c: c["id"])
    B = {"version": 1, "lot": "TEMPS-06", "date": "2026-12-14", "statut": "banque_employee", "exercice": "TEMPS-06 valeurs des temps composés",
         "regles": ["Aucune citation fabriquée : chaque texte est lu sur la page Wikisource indiquée.", "« […] » marque une coupe ; « / » un retour au vers.",
                    "Graphie modernisée à l’affichage, graphie d’origine dans texte_source.", "Aucun texte commun aux deux supports."],
         "candidats": cands}
    json.dump(B, open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "TEMPS-06-banque-citations-temps-composes.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(cands), "écarts :", json.dumps(ecarts, ensure_ascii=False, indent=1))
