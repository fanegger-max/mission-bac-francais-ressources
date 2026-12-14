#!/usr/bin/env python3
"""TEMPS-03 — génère les données et les 6 séries jumelles (moteur / enseignant) des valeurs du présent.

Entrée : temps03_source.py (72 questions).
Sorties :
  grammaire/temps/TEMPS-03-donnees.json            relevé complet (identifiants, banque, indices de tokens)
  grammaire/temps/jumeaux/moteur/TEMPS-03-<s>.html  séries du moteur de révision (aucune mention technique)
  grammaire/temps/jumeaux/enseignant/TEMPS-03-<s>.html
  grammaire/temps/TEMPS-03-apercu.html              aperçu de conception des 6 séries (jamais servi)
Usage : python3 grammaire/temps/outils/generer_series.py
"""
import hashlib, html, json, os, re, sys

ICI = os.path.dirname(os.path.abspath(__file__))
TEMPS_DIR = os.path.dirname(ICI)
sys.path.insert(0, ICI)
import temps03_source as S  # noqa: E402
import temps03b_remplacements as RB  # noqa: E402

# TEMPS-03b : 11 questions de l’espace enseignant remplacées (passages communs avec le moteur).
for _serie, _nouv in (("verte", RB.VERTE_E_NOUV), ("violette", RB.VIOLETTE_E_NOUV)):
    _liste = S.SERIES["enseignant"][_serie]
    for _k, _x in enumerate(_liste):
        if _x["id"] in _nouv:
            _liste[_k] = _nouv[_x["id"]]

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
EXPL_ROLE = {
    "obligatoire": "Indice décisif : il permet d’établir la valeur « {v} ».",
    "facultatif": "Indice utile, mais il ne suffit pas à lui seul à prouver la valeur.",
    "non_pertinent": "C’est exact, mais cela ne permet pas de choisir la valeur du présent.",
    "incorrect": "Cette affirmation ne correspond pas au texte.",
}
LIB = dict(VALEURS)
COULEURS = {"bleue": ("#476b9d", "#e7eff9", "★"), "verte": ("#50785b", "#e5efe5", "★★"), "violette": ("#74558f", "#ede5f5", "★★★")}

PRONOMS = {"je", "tu", "il", "elle", "on", "nous", "vous", "ils", "elles", "ce", "moi", "toi", "le", "la", "les", "lui", "leur", "en", "y", "t-il", "t-elle", "t-on"}
PONCT = set(".,;:!?…«»—–()[]\"")
MOT = r"[A-Za-zÀ-ÖØ-öø-ÿŒœÆæ0-9]+(?:-[A-Za-zÀ-ÖØ-öø-ÿŒœÆæ0-9]+)*"
RE_TOK = re.compile(r"\s*(/|\[…\]|" + MOT + r"[’']?|[.,;:!?…«»—–()\[\]\"])")


def tokeniser(texte):
    """Renvoie une liste de (token, espace_avant). « / » devient le token "\\n"."""
    toks, pos = [], 0
    while pos < len(texte):
        m = RE_TOK.match(texte, pos)
        if not m:
            raise ValueError(f"Caractère non reconnu à {pos} : {texte[pos:pos+15]!r}")
        esp = m.start(1) > pos
        t = m.group(1)
        pos = m.end()
        if t == "/":
            toks.append(("\n", False))
            continue
        # élision : on garde l’apostrophe avec le premier élément
        if t.endswith(("’", "'")):
            toks.append((t, esp))
            continue
        # inversion : forme-pronom(s), sans couper les mots composés (peut-être, là-dessus…)
        parts = t.split("-")
        k = next((k for k in range(1, len(parts)) if all(p.lower() in PRONOMS or p.lower() == "t" for p in parts[k:])), len(parts))
        if k < len(parts):
            # suffixe d’inversion en un seul token commençant par un trait d’union (-t-il, -ce, -tu…)
            toks.append(("-".join(parts[:k]), esp))
            toks.append(("-" + "-".join(parts[k:]), False))
        else:
            toks.append((t, esp))
    return toks


def resoudre(toks, forme, deja=None):
    """« forme#n » -> indice du n-ième token égal à forme."""
    f, _, n = forme.partition("#")
    n = int(n or 1)
    vus = [i for i, (t, _) in enumerate(toks) if t == f]
    if len(vus) < n:
        raise ValueError(f"Forme introuvable : {forme!r}")
    return vus[n - 1]


def melange(liste, graine):
    """Ordre déterministe, propre à chaque question."""
    return sorted(liste, key=lambda x: hashlib.sha1((graine + json.dumps(x, ensure_ascii=False)).encode()).hexdigest())


def construire(question, support, serie):
    toks = tokeniser(question["t"])
    verbes = []
    for g in question["v"]:
        verbes.append([resoudre(toks, f) for f in g])
    opt = [resoudre(toks, f) for f in question["opt"]]
    cible = resoudre(toks, question["c"])
    flat = [k for g in verbes for k in g]
    if len(set(flat)) != len(flat):
        raise ValueError(f"{support}/{serie}/{question['id']} : verbe en double")
    if cible not in flat:
        raise ValueError(f"{support}/{serie}/{question['id']} : cible hors des verbes")
    if set(opt) & set(flat):
        raise ValueError(f"{support}/{serie}/{question['id']} : facultatif aussi attendu")
    graine = f"{support}-{serie}-{question['id']}"
    indices = []
    for n, (txt, role, groupes) in enumerate(question["ind"], 1):
        v = " / ".join(LIB[g].split(" (")[0].lower() for g in groupes) if groupes else ""
        indices.append({"id": f"i{n}", "l": txt, "role": role, "groups": groupes, "explanation": EXPL_ROLE[role].format(v=v)})
    indices = melange(indices, graine)
    union = sorted({v for a in question["acc"] for v in a}, key=[x for x, _ in VALEURS].index)
    d = {
        "id": question["id"],
        "chapeau": question["ch"],
        "tokens": [t for t, _ in toks],
        "espaces": [int(e) for _, e in toks],
        "verbes": verbes,
        "facultatifs": opt,
        "cible": cible,
        "temps": "Présent",
        "acceptees": question["acc"],
        "erreursValeur": {v: question["ev"].get(v, ERREUR_GENERIQUE[v]) for v, _ in VALEURS if v not in union},
        "indices": indices,
        "aides": {"verbes": question["av"], "analyse": question["aa"]},
        "memo": [MEMO[v] for v in union],
        "reference": question["ref"],
    }
    # Explication propre à une valeur acceptée seulement en combinaison : affichée si la réponse est fausse.
    partielles = {v: e for v, e in question["ev"].items() if v in union}
    for v in partielles:
        if [v] in question["acc"]:
            raise ValueError(f"{question['id']} : explication d’erreur pour une valeur acceptée seule")
    if partielles:
        d["erreursPartielles"] = partielles
    it = question["it"]
    if it:
        opts = melange([{"id": i, "l": l} for i, l in it["options"]], graine + "-it")
        d["interpretation"] = {"question": it["question"], "options": opts, "acceptees": it["acc"], "erreurs": it["err"], "correction": it["corr"]}
    return d


def html_serie(serie, questions):
    acc, pale, etoiles = COULEURS[serie]
    data = json.dumps({"serie": serie, "questions": questions}, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return (GABARIT.replace("__ACCENT__", acc).replace("__PALE__", pale)
            .replace("__SOUS_TITRE__", f"Série {serie} {etoiles}")
            .replace("__VALEURS__", json.dumps(VALEURS, ensure_ascii=False))
            .replace("__DONNEES__", data))


GABARIT = r"""<!doctype html>
<html lang="fr">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Les valeurs du présent</title>
<style>
*{box-sizing:border-box}
body{font:16px/1.55 system-ui,sans-serif;background:#f6f7fa;color:#263344;margin:0;--accent:__ACCENT__;--pale:__PALE__}
main{max-width:800px;margin:24px auto;padding:18px}
header,section{background:#fff;border-radius:14px;padding:20px;margin-bottom:14px;border:1px solid #e0e4ea}
h1{font-size:25px;margin:0}h2{font-size:19px;margin:0 0 8px}h3{font-size:16px;margin:18px 0 6px}
button{font:inherit;border:0;border-radius:9px;padding:10px 16px;cursor:pointer;background:var(--accent);color:#fff}
button.secondary{background:#fff;color:var(--accent);border:1px solid var(--accent)}
button:disabled{opacity:.45;cursor:default}
button:focus-visible,.tok:focus-visible,label:focus-within{outline:3px solid var(--accent);outline-offset:2px}
label{display:flex;gap:10px;align-items:flex-start;border:1px solid #dce1e8;border-radius:8px;padding:9px;margin:6px 0;cursor:pointer}
input{accent-color:var(--accent);margin-top:5px}
small{display:block;color:#526174}
.serie{color:var(--accent);font-weight:600}
.chapeau{font-style:italic;color:#3d4b5e;margin:0 0 8px}
.texte{background:var(--pale);padding:16px;border-radius:10px;font-size:18px;line-height:2}
.ref{font-size:14px;color:#526174;margin:6px 0 0;text-align:right}
.tok{display:inline;border-radius:3px;padding:2px 0;cursor:pointer}
.tok:hover{box-shadow:0 0 0 1px var(--accent)}
.tok.sel{background:var(--accent);color:#fff;box-shadow:0 0 0 2px var(--accent)}
.tok.cible{background:#fff;box-shadow:0 0 0 2px var(--accent);font-weight:600;cursor:default}
.tok.fixe{cursor:default}.tok.fixe:hover{box-shadow:none}.tok.cible:hover{box-shadow:0 0 0 2px var(--accent)}
.tok.ok{background:#cfe6cf;box-shadow:0 0 0 2px #cfe6cf}.tok.ko{background:#f2c9c9;box-shadow:0 0 0 2px #f2c9c9}.tok.manque{outline:2px dashed #b04a4a;outline-offset:1px}
.etape{border-left:4px solid var(--accent);padding-left:12px;margin:16px 0}
.etape.verrou{opacity:.55}
.aide{background:#f3f0e6;border-radius:8px;padding:8px 12px;margin:6px 0;font-size:15px}
.good{background:#dfeadf;border-radius:8px;padding:10px 12px;margin:6px 0}
.bad{background:#f5dada;border-radius:8px;padding:10px 12px;margin:6px 0}
.neutre{background:#eef1f5;border-radius:8px;padding:10px 12px;margin:6px 0}
.memo{background:var(--pale);border-radius:10px;padding:12px 14px;margin-top:12px}
.memo p{margin:6px 0 0}
.actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
table{border-collapse:collapse;width:100%;margin-top:8px}td,th{border:1px solid #dce1e8;padding:6px 8px;text-align:left;font-size:15px;vertical-align:top}
progress{width:100%;accent-color:var(--accent)}
</style>
<main>
<header>
  <small>🚀 Mission Bac Français · Grammaire</small>
  <h1>Les valeurs du présent</h1>
  <p class="serie">__SOUS_TITRE__</p>
</header>
<section id="app" aria-live="polite"></section>
</main>
<script>
function evaluateJustification({policy,options,selected,groups=[]}) {
 const policies=['exacte','souple','couverture'];
 if(!policies.includes(policy)||!Array.isArray(options)||!Array.isArray(selected)||!Array.isArray(groups)) throw Error('Configuration invalide');
 const roles=['obligatoire','facultatif','non_pertinent','incorrect'];
 const ids=options.map(o=>o.id);
 if(ids.some(id=>typeof id!=='string'||!id)||new Set(ids).size!==ids.length||options.some(o=>!roles.includes(o.role))) throw Error('Indices invalides');
 if(new Set(selected).size!==selected.length||selected.some(id=>!ids.includes(id))) throw Error('Sélection invalide');
 if(policy==='couverture'&&(!groups.length||new Set(groups).size!==groups.length||groups.some(g=>!options.some(o=>o.role==='obligatoire'&&Array.isArray(o.groups)&&o.groups.includes(g))))) throw Error('Couverture invalide');
 if(policy!=='couverture'&&!options.some(o=>o.role==='obligatoire')) throw Error('Aucun indice obligatoire');
 const chosen=new Set(selected);
 const forbidden=options.filter(o=>chosen.has(o.id)&&(o.role==='incorrect'||o.role==='non_pertinent'||(policy==='exacte'&&o.role==='facultatif'))).map(o=>o.id);
 const missing=policy==='couverture'?groups.filter(g=>!options.some(o=>chosen.has(o.id)&&o.role==='obligatoire'&&o.groups?.includes(g))):options.filter(o=>o.role==='obligatoire'&&!chosen.has(o.id)).map(o=>o.id);
 const ok=missing.length===0&&forbidden.length===0;
 return {ok,score:Number(ok),max:1,missing,forbidden,details:options.map(o=>({id:o.id,role:o.role,selected:chosen.has(o.id),explanation:o.explanation??null}))};
}

const VALEURS=__VALEURS__.map(([id,l])=>({id,l}));
const DONNEES=__DONNEES__;
const QUESTIONS=DONNEES.questions;
const TEMPS=['Présent','Imparfait','Passé simple','Futur simple','Passé composé','Plus-que-parfait','Passé antérieur','Futur antérieur','Conditionnel présent','Conditionnel passé'];
const ROLES={obligatoire:'Indice discriminant',facultatif:'Indice complémentaire (facultatif)',non_pertinent:'Exact, mais ne justifie pas la valeur',incorrect:'Incorrect'};
const PONCT=/^[.,;:!?…«»—–()\[\]"]$|^\[…\]$/;

const etat={i:0,res:[],q:null};
const $=s=>document.querySelector(s);
const app=$('#app');
const egalEns=(a,b)=>a.length===b.length&&[...a].sort().join('|')===[...b].sort().join('|');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const lib=id=>VALEURS.find(v=>v.id===id).l;

function verbesOk(q,sel){const att=q.verbes.flat(),opt=q.facultatifs;return att.every(k=>sel.has(k))&&[...sel].every(k=>att.includes(k)||opt.includes(k));}

function nouvelleQuestion(){
 const q=QUESTIONS[etat.i];
 etat.q={q,etape:'verbes',sel:new Set(),premierVerbes:null,essais:0,aides:{verbes:0,analyse:0},temps:null,valeurs:new Set(),indices:new Set(),interp:new Set(),verbesRevele:false};
 rendre();
}

function texte(mode){
 const s=etat.q,q=s.q,attendus=new Set(q.verbes.flat());
 let h='';
 q.tokens.forEach((t,k)=>{
  if(t==='\n'){h+='<br>';return;}
  let sep=q.espaces[k]?' ':'';
  if(sep&&/^[;:!?»]$/.test(t))sep='&nbsp;';
  if(k>0&&q.tokens[k-1]==='«'&&q.espaces[k])sep='&nbsp;';
  if(PONCT.test(t)){h+=sep+esc(t);return;}
  let cls='tok';
  if(mode==='verbes'){if(s.sel.has(k))cls+=' sel';}
  else if(mode==='bilan'){cls+=' fixe';const p=s.premierVerbes;if(attendus.has(k))cls+=p&&p.has(k)?' ok':' manque';else if(p&&p.has(k)&&!q.facultatifs.includes(k))cls+=' ko';else if(p&&p.has(k))cls+=' ok';}
  else{cls+=' fixe';if(q.cible===k)cls+=' cible';}
  const attr=mode==='verbes'?` role="button" tabindex="0" aria-pressed="${s.sel.has(k)}" data-k="${k}"`:'';
  h+=`${sep}<span class="${cls}"${attr}>${esc(t)}</span>`;
 });
 return h;
}

function blocAides(etape){
 const s=etat.q,a=s.q.aides[etape];
 let h=a.slice(0,s.aides[etape]).map((t,n)=>`<p class="aide">💡 Aide ${n+1} : ${esc(t)}</p>`).join('');
 if(s.aides[etape]<a.length)h+=`<button class="secondary" data-aide="${etape}">Afficher une aide (${s.aides[etape]+1}/${a.length})</button>`;
 return h;
}

function rendre(){
 const s=etat.q,q=s.q;
 let h=`<small>Question ${etat.i+1} / ${QUESTIONS.length}</small><progress value="${etat.i}" max="${QUESTIONS.length}"></progress>`;
 h+=`<p class="chapeau">${esc(q.chapeau)}</p><div class="texte">${texte(s.etape==='verbes'?'verbes':(s.etape==='correction'?'bilan':'analyse'))}</div>`;
 if(q.reference)h+=`<p class="ref">${esc(q.reference)}</p>`;
 h+=`<div class="etape ${s.etape!=='verbes'?'verrou':''}"><h3>1. Clique sur tous les verbes conjugués.</h3><small>Sélectionne aussi le participe passé des formes composées, même séparé de son auxiliaire.</small>`;
 if(s.etape==='verbes'){
  if(s.essais>0)h+=`<p class="bad">${esc(s.msgVerbes)}</p>`;
  h+=blocAides('verbes');
  h+=`<div class="actions"><button id="valVerbes" ${s.sel.size?'':'disabled'}>Valider les verbes</button>${s.essais>0?'<button class="secondary" id="revVerbes">Afficher les verbes attendus</button>':''}</div>`;
 } else h+= s.premierVerbes&&verbesOk(q,s.premierVerbes)?`<p class="good">✓ Verbes repérés du premier coup.</p>`:`<p class="neutre">Verbes rectifiés ${s.verbesRevele?'(affichés)':'après erreur'} : le premier résultat est conservé dans le bilan.</p>`;
 h+='</div>';
 if(s.etape==='analyse'||s.etape==='correction'){
  const lock=s.etape==='correction'?'disabled':'';
  h+=`<div class="etape"><h3>2. À quel temps est conjugué « ${esc(q.tokens[q.cible])} » ?</h3>`+TEMPS.map(t=>`<label><input type="radio" name="temps" value="${esc(t)}" ${s.temps===t?'checked':''} ${lock}> ${esc(t)}</label>`).join('')+'</div>';
  h+=`<div class="etape"><h3>3. Quelle est sa valeur dans ce contexte ?</h3><small>Coche la valeur qui convient. Si une autre te paraît défendable, coche-la aussi.</small>`+VALEURS.map(v=>`<label><input type="checkbox" name="valeur" value="${v.id}" ${s.valeurs.has(v.id)?'checked':''} ${lock}> ${esc(v.l)}</label>`).join('')+'</div>';
  h+=`<div class="etape"><h3>4. Sélectionne uniquement les indices qui justifient ta réponse.</h3>`+q.indices.map(o=>`<label><input type="checkbox" name="indice" value="${o.id}" ${s.indices.has(o.id)?'checked':''} ${lock}> ${esc(o.l)}</label>`).join('')+'</div>';
  if(q.interpretation){h+=`<div class="etape"><h3>5. ${esc(q.interpretation.question)}</h3><small>Une ou plusieurs réponses possibles.</small>`+q.interpretation.options.map(o=>`<label><input type="checkbox" name="interp" value="${o.id}" ${s.interp.has(o.id)?'checked':''} ${lock}> ${esc(o.l)}</label>`).join('')+'</div>';}
  if(s.etape==='analyse'){
   h+=blocAides('analyse');
   const pret=s.temps&&s.valeurs.size&&s.indices.size&&(!q.interpretation||s.interp.size);
   h+=`<div class="actions"><button id="valAnalyse" ${pret?'':'disabled'}>Valider mes réponses</button></div>`;
  } else h+=correction();
 }
 app.innerHTML=h;brancher();
}

function brancher(){
 const s=etat.q;
 app.querySelectorAll('.tok[data-k]').forEach(el=>{const f=()=>{const k=+el.dataset.k;s.sel.has(k)?s.sel.delete(k):s.sel.add(k);rendre();const n=app.querySelector(`.tok[data-k="${k}"]`);n&&n.focus();};el.onclick=f;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f();}};});
 app.querySelectorAll('[data-aide]').forEach(b=>b.onclick=()=>{s.aides[b.dataset.aide]++;rendre();});
 const vv=$('#valVerbes');if(vv)vv.onclick=validerVerbes;
 const rv=$('#revVerbes');if(rv)rv.onclick=()=>{s.verbesRevele=true;s.etape='analyse';rendre();};
 app.querySelectorAll('input[name=temps]').forEach(r=>r.onchange=()=>{s.temps=r.value;rendre();});
 [['valeur','valeurs'],['indice','indices'],['interp','interp']].forEach(([n,k])=>app.querySelectorAll(`input[name=${n}]`).forEach(c=>c.onchange=()=>{c.checked?s[k].add(c.value):s[k].delete(c.value);rendre();}));
 const va=$('#valAnalyse');if(va)va.onclick=()=>{s.etape='correction';noter();rendre();};
 const sv=$('#suivante');if(sv)sv.onclick=()=>{etat.i++;etat.i<QUESTIONS.length?nouvelleQuestion():bilan();};
}

function validerVerbes(){
 const s=etat.q,q=s.q,att=q.verbes.flat();
 if(!s.premierVerbes)s.premierVerbes=new Set(s.sel);
 if(verbesOk(q,s.sel)){s.etape='analyse';rendre();return;}
 s.essais++;
 const trop=[...s.sel].some(k=>!att.includes(k)&&!q.facultatifs.includes(k)),manque=att.some(k=>!s.sel.has(k));
 s.msgVerbes=trop&&manque?'Ta sélection contient au moins un mot qui n’est pas un verbe conjugué, et il manque au moins un verbe.':trop?'Au moins un mot sélectionné n’est pas un verbe conjugué.':'Il manque au moins un verbe conjugué.';
 s.msgVerbes+=' Rectifie ta sélection : ton premier résultat est conservé.';
 rendre();
}

function noter(){
 const s=etat.q,q=s.q,r={criteres:[]};
 r.criteres.push({label:'Repérage des verbes conjugués',ok:verbesOk(q,s.premierVerbes||new Set())});
 const okTemps=s.temps===q.temps;
 r.criteres.push({label:'Temps',ok:okTemps});
 const vals=[...s.valeurs],okVal=q.acceptees.some(a=>egalEns(a,vals));
 r.criteres.push({label:'Valeur en contexte',ok:okVal});
 const groupes=okVal?vals:q.acceptees[0];
 const j=evaluateJustification({policy:'couverture',options:q.indices,selected:[...s.indices],groups:groupes});
 r.justif=j;
 r.criteres.push({label:'Justification par les indices',ok:j.ok});
 if(q.interpretation){const it=[...s.interp];r.criteres.push({label:'Interprétation de l’effet',ok:q.interpretation.acceptees.some(a=>egalEns(a,it))});}
 const vt=r.criteres[0].ok&&okTemps;
 r.points=(vt?1:0)+(okVal?1:0)+(j.ok?1:0)+(q.interpretation&&r.criteres[4].ok?1:0);
 r.max=q.interpretation?4:3;
 r.aides=s.aides.verbes+s.aides.analyse;
 etat.res[etat.i]=r;
}

function correction(){
 const s=etat.q,q=s.q,r=etat.res[etat.i];
 let h='<h3>Correction</h3>';
 const vt=r.criteres[0].ok&&r.criteres[1].ok;
 const fac=q.facultatifs.length?` Le mot ${q.facultatifs.map(k=>'« '+esc(q.tokens[k])+' »').join(', ')} pouvait être sélectionné ou non.`:'';
 h+=`<p class="${vt?'good':'bad'}">${vt?'✓':'✗'} <b>Verbes et temps</b> — verbes attendus : ${q.verbes.map(v=>'« '+v.map(k=>esc(q.tokens[k])).join(' … ')+' »').join(', ')}.${fac} « ${esc(q.tokens[q.cible])} » est au <b>présent</b>.${!r.criteres[1].ok?` Tu as choisi : ${esc(s.temps)}. Observe la terminaison du verbe.`:''}${!r.criteres[0].ok?' Ton premier repérage des verbes n’était pas exact.':''}</p>`;
 const vals=[...s.valeurs];
 const legit=q.acceptees.map(a=>a.map(lib).join(' + ')).join(' ; ou ');
 h+=`<p class="${r.criteres[2].ok?'good':'bad'}">${r.criteres[2].ok?'✓':'✗'} <b>Valeur</b> — réponse${q.acceptees.length>1?'s':''} acceptée${q.acceptees.length>1?'s':''} : ${esc(legit)}.`;
 vals.filter(v=>q.erreursValeur[v]).forEach(v=>h+=`<br>« ${esc(lib(v))} » : ${esc(q.erreursValeur[v])}`);
 if(!r.criteres[2].ok&&q.erreursPartielles)vals.filter(v=>q.erreursPartielles[v]).forEach(v=>h+=`<br>« ${esc(lib(v))} » : ${esc(q.erreursPartielles[v])}`);
 h+='</p>';
 h+=`<p class="${r.justif.ok?'good':'bad'}">${r.justif.ok?'✓':'✗'} <b>Justification</b>${r.justif.missing.length?' — il manque un indice discriminant pour la valeur retenue.':''}${r.justif.forbidden.length?' — tu as retenu au moins un indice qui ne justifie pas la valeur.':''}</p>`;
 h+='<table><tr><th>Indice</th><th>Statut</th><th>Ton choix</th></tr>'+r.justif.details.map(d=>{const o=q.indices.find(x=>x.id===d.id);return `<tr><td>${esc(o.l)}<br><small>${esc(o.explanation)}</small></td><td>${ROLES[d.role]}</td><td>${d.selected?'coché':'—'}</td></tr>`;}).join('')+'</table>';
 if(q.interpretation){const ok=r.criteres[4].ok;h+=`<p class="${ok?'good':'bad'}">${ok?'✓':'✗'} <b>Interprétation</b> — ${esc(q.interpretation.correction)}`;[...s.interp].filter(x=>q.interpretation.erreurs[x]).forEach(x=>h+=`<br>${esc(q.interpretation.erreurs[x])}`);h+='</p>';}
 h+=`<p class="neutre">Points : <b>${r.points} / ${r.max}</b>${r.aides?` · aides consultées : ${r.aides}`:''}</p>`;
 h+=`<div class="memo"><b>À retenir</b>${q.memo.map(m=>`<p>${esc(m)}</p>`).join('')}</div>`;
 h+=`<div class="actions"><button id="suivante">${etat.i+1<QUESTIONS.length?'Question suivante':'Voir mon bilan'}</button></div>`;
 return h;
}

function bilan(){
 const score=etat.res.reduce((n,r)=>n+r.points,0),max=etat.res.reduce((n,r)=>n+r.max,0);
 const crit={};etat.res.forEach(r=>r.criteres.forEach(c=>{const a=crit[c.label]??={ok:0,n:0};a.ok+=c.ok;a.n++;}));
 let h=`<h2>Bilan</h2><p class="neutre">Score : <b>${score} / ${max}</b></p><table><tr><th>Critère</th><th>Réussite</th></tr>`+Object.entries(crit).map(([l,a])=>`<tr><td>${esc(l)}</td><td>${a.ok} / ${a.n}</td></tr>`).join('')+'</table>';
 h+='<div class="actions"><button id="recommencer">Recommencer</button></div>';
 app.innerHTML=h;
 $('#recommencer').onclick=()=>{etat.i=0;etat.res=[];nouvelleQuestion();};
 window.MBFExercice?.terminer({points:score});
}

nouvelleQuestion();
</script>
</html>
"""


def apercu(fichiers):
    onglets, cadres = [], []
    for n, (sup, serie, contenu) in enumerate(fichiers):
        lib = f"{'Moteur' if sup == 'moteur' else 'Enseignant'} · {serie} {COULEURS[serie][2]}"
        onglets.append(f'<button data-n="{n}"{" class=on" if n == 0 else ""}>{lib}</button>')
        cadres.append(f'<iframe data-n="{n}" title="{lib}" srcdoc="{html.escape(contenu, quote=True)}"{"" if n == 0 else " hidden"}></iframe>')
    return f"""<!doctype html>
<html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>TEMPS-03 · aperçu de conception des 6 séries</title>
<style>body{{margin:0;font:15px system-ui,sans-serif;background:#eef1f5;color:#263344}}
.barre{{position:sticky;top:0;background:#fff;border-bottom:1px solid #dce1e8;padding:10px 14px;z-index:2}}
.barre p{{margin:0 0 8px;font-size:13px;background:#fff6dc;border:1px solid #e8d48a;border-radius:8px;padding:6px 10px}}
.barre button{{font:inherit;border:1px solid #9aacc4;border-radius:8px;padding:6px 10px;background:#fff;cursor:pointer;margin:2px}}
.barre button.on{{background:#263344;color:#fff}}
#score{{font-size:13px;margin-left:8px}}
iframe{{width:100%;height:calc(100vh - 110px);border:0;display:block}}iframe[hidden]{{display:none}}</style>
<div class="barre"><p>Aperçu de conception TEMPS-03 (valeurs du présent), non validé. Conçu et testé automatiquement ; validation pédagogique (P4) à faire. Ce fichier n’est pas servi : il réunit les six séries pour la relecture.</p>
{''.join(onglets)}<span id="score"></span></div>
{''.join(cadres)}
<script>
document.querySelectorAll('.barre button').forEach(b=>b.onclick=()=>{{document.querySelectorAll('.barre button').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('iframe').forEach(f=>f.hidden=f.dataset.n!==b.dataset.n);}});
document.querySelectorAll('iframe').forEach(f=>f.addEventListener('load',()=>{{try{{f.contentWindow.MBFExercice={{terminer:r=>{{document.getElementById('score').textContent='Score transmis au moteur : '+r.points;}}}};}}catch(e){{}}}}));
</script></html>
"""


def main():
    donnees = {"lot": "TEMPS-03", "exercice": "Les valeurs du présent", "modele": "MOD-GRAM-007", "bareme": {"bleue": 36, "verte": 36, "violette": 48}, "supports": {}}
    fichiers = []
    for sup in ("moteur", "enseignant"):
        os.makedirs(os.path.join(TEMPS_DIR, "jumeaux", sup), exist_ok=True)
        donnees["supports"][sup] = {}
        for serie in ("bleue", "verte", "violette"):
            src = S.SERIES[sup][serie]
            assert len(src) == 12, (sup, serie, len(src))
            qs = [construire(x, sup, serie) for x in src]
            donnees["supports"][sup][serie] = [dict(qq, cand=x["cand"]) for qq, x in zip(qs, src)]
            # Le fichier servi ne contient ni identifiant interne ni renvoi à la banque.
            servis = [{k: v for k, v in qq.items() if k != "id"} for qq in qs]
            contenu = html_serie(serie, servis)
            chemin = os.path.join(TEMPS_DIR, "jumeaux", sup, f"TEMPS-03-{serie}.html")
            open(chemin, "w", encoding="utf-8").write(contenu)
            fichiers.append((sup, serie, contenu))
    with open(os.path.join(TEMPS_DIR, "TEMPS-03-donnees.json"), "w", encoding="utf-8") as f:
        json.dump(donnees, f, ensure_ascii=False, indent=1)
        f.write("\n")
    open(os.path.join(TEMPS_DIR, "TEMPS-03-apercu.html"), "w", encoding="utf-8").write(apercu(fichiers))
    print("ok : 6 séries, données et aperçu écrits")


if __name__ == "__main__":
    main()
