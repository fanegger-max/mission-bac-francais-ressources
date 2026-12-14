#!/usr/bin/env python3
"""Contrôles statiques d’un lot TEMPS (données, parité des jumeaux, absence de mention technique côté moteur).
Usage : LOT=04 python3 controler_temps03.py (défaut : 03)."""
import json, os, re, sys, importlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
LOT = os.environ.get("LOT", "03")
CONF = importlib.import_module(f"conf_temps{LOT}")
TP = CONF.TP
ICI = os.path.dirname(os.path.abspath(__file__)); T = os.path.dirname(ICI)
D = json.load(open(os.path.join(T, CONF.LOT + "-donnees.json")))
err = []
def e(m): err.append(m)
VALS = {v for v, _ in CONF.VALEURS}
QT = getattr(CONF, "QUESTION_TEMPS", False)  # TEMPS-05 : question passé simple / imparfait toujours posée
compte = {}
totaux = {}
for sup, series in D["supports"].items():
    for serie, qs in series.items():
        if len(qs) != 12: e(f"{sup}/{serie} : {len(qs)} questions")
        for q in qs:
            tag = f"{sup}/{serie}/{q['id']}"
            cs = q.get("cibles") or [dict(q, temps=TP)]
            if "cibles" not in q: cs[0]["acceptees"] = q["acceptees"]
            maxi = 2 + sum((3 if c.get("noterTemps") else 2) if "acceptees" in c else 1 for c in cs) if "cibles" in q else (3 + (q["temps"] is not None) + ("interpretation" in q))
            totaux[(sup, serie)] = totaux.get((sup, serie), 0) + maxi
            if "cibles" in q and len(cs) < 2: e(tag + " cascade : moins de 2 verbes")
            if "cibles" in q and any(c["demanderTemps"] != (QT or len({x["temps"] for x in cs}) > 1) for c in cs): e(tag + " règle du temps")
            if "cibles" not in q and (q["temps"] is not None) != QT: e(tag + (" question du temps manquante" if QT else " question du temps avec un seul verbe"))
            for c in cs:
              if "acceptees" not in c: continue
              for a in c["acceptees"]:
                if not set(a) <= VALS: e(tag + " valeur inconnue")
                for v in a:
                    if not any(i["role"] == "obligatoire" and v in i["groups"] for i in c["indices"]): e(f"{tag} : valeur {v} sans indice obligatoire")
              roles = [i["role"] for i in c["indices"]]
              if "non_pertinent" not in roles and "incorrect" not in roles: e(tag + " aucun distracteur")
              if "cibles" in q and len(c["aides"]) != 2: e(tag + " aides cible")
            for a in []:
                if not set(a) <= VALS: e(tag + " valeur inconnue")
                for v in a:
                    if not any(i["role"] == "obligatoire" and v in i["groups"] for i in q["indices"]): e(f"{tag} : valeur {v} sans indice obligatoire")
            if len(q["aides"]["verbes"]) != 2 or ("cibles" not in q and len(q["aides"]["analyse"]) != 2): e(tag + " aides")
            if (serie == "violette") != ("interpretation" in q): e(tag + " interprétation")
            if "interpretation" in q:
                it = q["interpretation"]; ids = {o["id"] for o in it["options"]}
                ok = {x for a in it["acceptees"] for x in a}
                if not ok <= ids: e(tag + " interp acceptées")
                if set(it["erreurs"]) != ids - ok: e(tag + f" interp erreurs {sorted(it['erreurs'])} vs {sorted(ids-ok)}")
            if serie != "bleue" and not (q["reference"] and q["cand"]): e(tag + " référence")
            if serie == "bleue" and (q["reference"] or q["cand"]): e(tag + " bleue référencée")
            for c in cs:
                if "acceptees" not in c: continue
                for v in {x for a in c["acceptees"] for x in a}:
                    compte.setdefault((sup, serie), {}).setdefault(v, 0); compte[(sup, serie)][v] += 1
# parité
for serie in ("bleue", "verte", "violette"):
    m, n = D["supports"]["moteur"][serie], D["supports"]["enseignant"][serie]
    for a, b in zip(m, n):
        if len(a.get("indices", [])) != len(b.get("indices", [])): e(f"parité {serie}/{a['id']} indices")
        if ("interpretation" in a) != ("interpretation" in b): e(f"parité {serie}/{a['id']} interp")
# textes partagés entre supports
tm = {q["cand"] for s in D["supports"]["moteur"].values() for q in s if q["cand"]}
te = {q["cand"] for s in D["supports"]["enseignant"].values() for q in s if q["cand"]}
if tm & te: e(f"citations communes aux deux supports : {sorted(tm & te)}")
# mentions techniques dans les fichiers moteur
INTERDIT = re.compile(r"prototype|\baper[çc]u\b|jumeau|jumelle|enseignant|TEMPS-|MOD-GRAM|temps-cand|\bversions?\b|à valider|candidat|\bcand\b|\blot ", re.I)
for f in sorted(os.listdir(os.path.join(T, "jumeaux", "moteur"))):
    txt = open(os.path.join(T, "jumeaux", "moteur", f), encoding="utf-8").read()
    for m in INTERDIT.finditer(txt): e(f"moteur/{f} : mention « {txt[max(0,m.start()-30):m.end()+30]} »")
    if "MBFExercice?.terminer" not in txt: e(f"moteur/{f} : terminer absent")
for k, v in sorted(compte.items()): print(k, v)
for s in ("bleue", "verte", "violette"):
    print("barème", s, totaux[("moteur", s)], totaux[("enseignant", s)])
    if totaux[("moteur", s)] != CONF.BAREME[s] or D["bareme"][s] != CONF.BAREME[s]: e(f"barème annoncé différent du barème calculé ({s})")
    if totaux[("moteur", s)] != totaux[("enseignant", s)]: e(f"barème différent entre jumeaux ({s})")
print("Citations moteur", len(tm), "enseignant", len(te))
print("ERREURS :", len(err)); [print(" -", x) for x in err]
sys.exit(1 if err else 0)
