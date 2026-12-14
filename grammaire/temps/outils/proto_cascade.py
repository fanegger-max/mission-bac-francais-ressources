#!/usr/bin/env python3
"""Prototype de la série violette « en cascade » (proposition de fanny, 14/12/2026).

Après le repérage des verbes, l’élève analyse 2 ou 3 verbes du passage, l’un après l’autre :
  - temps de chaque verbe (1 point) ;
  - pour un verbe au présent : valeur (1 point) puis indices (1 point) ;
puis l’interprétation finale (1 point) porte sur le contraste entre ces verbes.
Deux questions de démonstration seulement. Sortie : grammaire/temps/TEMPS-03-prototype-cascade.html (jamais servi).
"""
import json, os, re
import generer_series as G
from temps03_source import O, F, N, I, E, H, V, P, R, LF
import temps03b_remplacements as RB

T = os.path.dirname(G.ICI)


def cible(toks, forme, temps, acc=None, ind=None, ev=None, aide_temps=None, aides=None):
    k = G.resoudre(toks, forme)
    c = {"k": k, "temps": temps, "aideTemps": aide_temps}
    if temps == "Présent":
        union = sorted({v for a in acc for v in a}, key=[x for x, _ in G.VALEURS].index)
        idx = []
        for n, (txt, role, gr) in enumerate(ind, 1):
            v = " / ".join(G.LIB[g].split(" (")[0].lower() for g in gr) if gr else ""
            idx.append({"id": f"i{n}", "l": txt, "role": role, "groups": gr, "explanation": G.EXPL_ROLE[role].format(v=v)})
        c.update(acceptees=acc, indices=G.melange(idx, forme),
                 erreursValeur={v: (ev or {}).get(v, G.ERREUR_GENERIQUE[v]) for v, _ in G.VALEURS if v not in union},
                 memo=[G.MEMO[v] for v in union], aides=aides)
    return c


def question(base, cibles_def):
    toks = G.tokeniser(base["t"])
    d = {"chapeau": base["ch"], "tokens": [t for t, _ in toks], "espaces": [int(e) for _, e in toks],
         "verbes": [[G.resoudre(toks, f) for f in g] for g in base["v"]], "facultatifs": [G.resoudre(toks, f) for f in base["opt"]],
         "aides": {"verbes": base["av"]}, "reference": base["ref"]}
    d["cibles"] = [cible(toks, *a, **kw) for a, kw in cibles_def]
    it = base["it"]
    d["interpretation"] = {"question": it["question"], "options": G.melange([{"id": i, "l": l} for i, l in it["options"]], "it"),
                           "acceptees": it["acc"], "erreurs": it["err"], "correction": it["corr"]}
    return d


GREN = dict(RB.VIOLETTE_E_NOUV["w02"])
GREN["it"] = dict(GREN["it"], question="Le récit passe du passé simple (« vit ») au présent (« s’étend »). Quel effet produit ce changement ?")
MORT = dict(RB.VIOLETTE_E_NOUV["w06"])

Q = [
    question(GREN, [
        (("vit", "Passé simple"), dict(aide_temps="Remplace « vit » par « voit », puis par « voyait » : lequel des trois temps correspond à « vit » ?")),
        (("étend", "Présent"), dict(
            acc=[[R]],
            ind=[("Le récit, commencé au passé simple (« vit », « sembla »), passe au présent puis revient au passé simple (« S’enfla », « creva »).", O, [R]),
                 ("Les trois verbes au présent, coordonnés par « et », s’accumulent.", F, []),
                 ("« Est-ce assez ? » est une question posée dans le dialogue.", N, []),
                 ("La grenouille s’enfle chaque jour.", I, [])],
            ev={E: "Les efforts de la grenouille appartiennent au récit, encadré par des passés simples ; ce n’est pas le moment où le fabuliste parle.",
                H: "Rien n’indique une répétition : la scène a lieu une fois."},
            aides=["Compare le temps de « vit » et celui de « s’étend » : ils appartiennent pourtant au même récit.",
                   "La grenouille s’étend-elle au moment où le fabuliste écrit ?"])),
        (("creva", "Passé simple"), dict(aide_temps="Compare avec « vit » au début du récit : la terminaison est-elle du même type ?")),
    ]),
    question(MORT, [
        (("appelle", "Présent"), dict(
            acc=[[R]],
            ind=[("Les verbes « appelle », « vient », « demande » se succèdent comme les actions d’une histoire.", O, [R]),
                 ("Le bûcheron, accablé de misère, est un personnage de la fable.", F, []),
                 ("« la Mort » porte une majuscule : elle est personnifiée.", N, []),
                 ("Le bûcheron appelle la Mort chaque jour.", I, [])],
            ev={E: "Le fabuliste ne décrit pas ce qui se passe au moment où il écrit : il raconte une histoire.",
                H: "Rien n’indique une répétition : l’appel a lieu une fois."},
            aides=["Le bûcheron appelle-t-il la Mort au moment où le fabuliste écrit ?", "Que font les phrases qui suivent : racontent-elles une suite d’actions ?"])),
        (("tarderas", "Futur simple"), dict(aide_temps="Observe la terminaison « -ras » : elle s’ajoute à l’infinitif « tarder ».")),
        (("vient#2", "Présent"), dict(
            acc=[[V]],
            ind=[("Le récit est terminé : le fabuliste tire une leçon qui vaut pour tous.", O, [V]),
                 ("« la devise des hommes » : la leçon concerne l’humanité entière.", O, [V]),
                 ("« ne bougeons » est un impératif.", N, []),
                 ("La Mort vient une seconde fois chercher le bûcheron.", I, [])],
            ev={R: "Le second « vient » n’appartient plus au récit : il ouvre la morale.",
                E: "La morale ne décrit pas ce qui se passe au moment où l’on parle : elle vaut en tout temps."},
            aides=["Compare ce « vient » au premier : décrivent-ils la même chose ?", "De qui parle la dernière phrase ?"])),
    ]),
]

JS = r"""
function nouvelleQuestion(){
 const q=QUESTIONS[etat.i];
 etat.q={q,etape:'verbes',c:0,sous:'temps',sel:new Set(),premierVerbes:null,essais:0,aides:{verbes:0},aidesC:q.cibles.map(()=>({temps:0,analyse:0})),rep:q.cibles.map(()=>({temps:null,valeurs:new Set(),indices:new Set()})),res:[],interp:new Set(),verbesRevele:false,interpRes:null};
 rendre();
}
function texteC(){
 const s=etat.q,q=s.q,courant=s.etape==='cible'?q.cibles[s.c].k:null,faits=q.cibles.slice(0,s.etape==='cible'?s.c:q.cibles.length).map(c=>c.k);
 let h='';
 q.tokens.forEach((t,k)=>{
  if(t==='\n'){h+='<br>';return;}
  let sep=q.espaces[k]?' ':'';if(sep&&/^[;:!?»]$/.test(t))sep='&nbsp;';
  if(PONCT.test(t)){h+=sep+esc(t);return;}
  let cls='tok fixe';if(k===courant)cls+=' cible';else if(faits.includes(k))cls+=' fait';
  const n=q.cibles.findIndex(c=>c.k===k);
  h+=`${sep}<span class="${cls}">${esc(t)}${(k===courant||faits.includes(k))&&n>=0?`<sub>${n+1}</sub>`:''}</span>`;
 });
 return h;
}
function aidesC(type,liste){
 const s=etat.q,a=s.aidesC[s.c];if(!liste||!liste.length)return '';
 let h=liste.slice(0,a[type]).map((t,n)=>`<p class="aide">💡 Aide ${n+1} : ${esc(t)}</p>`).join('');
 if(a[type]<liste.length)h+=`<button class="secondary" data-aidec="${type}">Afficher une aide (${a[type]+1}/${liste.length})</button>`;
 return h;
}
function rendre(){
 const s=etat.q,q=s.q;
 let h=`<small>Question ${etat.i+1} / ${QUESTIONS.length}</small><progress value="${etat.i}" max="${QUESTIONS.length}"></progress>`;
 h+=`<p class="chapeau">${esc(q.chapeau)}</p><div class="texte">${s.etape==='verbes'?texte('verbes'):texteC()}</div>`;
 if(q.reference)h+=`<p class="ref">${esc(q.reference)}</p>`;
 h+=`<div class="etape ${s.etape!=='verbes'?'verrou':''}"><h3>1. Clique sur tous les verbes conjugués.</h3><small>Sélectionne aussi le participe passé des formes composées, même séparé de son auxiliaire.</small>`;
 if(s.etape==='verbes'){
  if(s.essais>0)h+=`<p class="bad">${esc(s.msgVerbes)}</p>`;
  h+=blocAides('verbes');
  h+=`<div class="actions"><button id="valVerbes" ${s.sel.size?'':'disabled'}>Valider les verbes</button>${s.essais>0?'<button class="secondary" id="revVerbes">Afficher les verbes attendus</button>':''}</div></div>`;
  app.innerHTML=h;brancher();return;
 }
 h+= s.premierVerbes&&verbesOk(q,s.premierVerbes)?`<p class="good">✓ Verbes repérés du premier coup.</p>`:`<p class="neutre">Verbes rectifiés ${s.verbesRevele?'(affichés)':'après erreur'} : le premier résultat est conservé dans le bilan.</p>`;
 h+='</div>';
 // verbes déjà analysés
 s.res.forEach((r,n)=>{h+=`<div class="etape verrou"><h3>${n+2}. Verbe ${n+1} : « ${esc(q.tokens[q.cibles[n].k])} »</h3>${r.html}</div>`;});
 if(s.etape==='cible'){
  const c=q.cibles[s.c],rp=s.rep[s.c];
  h+=`<div class="etape"><h3>${s.c+2}. Verbe ${s.c+1} sur ${q.cibles.length} : « ${esc(q.tokens[c.k])} »</h3>`;
  const lockT=s.sous!=='temps'?'disabled':'';
  h+=`<p><b>a. À quel temps est conjugué ce verbe ?</b></p>`+TEMPS.map(t=>`<label><input type="radio" name="temps" value="${esc(t)}" ${rp.temps===t?'checked':''} ${lockT}> ${esc(t)}</label>`).join('');
  if(s.sous==='temps'){h+=aidesC('temps',c.aideTemps?[c.aideTemps]:[]);h+=`<div class="actions"><button id="valTemps" ${rp.temps?'':'disabled'}>Valider le temps</button></div>`;}
  else{
   const okT=rp.temps===c.temps;
   h+=`<p class="${okT?'good':'bad'}">${okT?'✓':'✗'} « ${esc(q.tokens[c.k])} » est au <b>${esc(c.temps.toLowerCase())}</b>.</p>`;
   if(s.sous==='valeur'){
    h+=`<p><b>b. Quelle est la valeur de ce présent dans le contexte ?</b></p><small>Coche la valeur qui convient. Si une autre te paraît défendable, coche-la aussi.</small>`+VALEURS.map(v=>`<label><input type="checkbox" name="valeur" value="${v.id}" ${rp.valeurs.has(v.id)?'checked':''}> ${esc(v.l)}</label>`).join('');
    h+=`<p><b>c. Sélectionne uniquement les indices qui justifient ta réponse.</b></p>`+c.indices.map(o=>`<label><input type="checkbox" name="indice" value="${o.id}" ${rp.indices.has(o.id)?'checked':''}> ${esc(o.l)}</label>`).join('');
    h+=aidesC('analyse',c.aides);
    h+=`<div class="actions"><button id="valValeur" ${rp.valeurs.size&&rp.indices.size?'':'disabled'}>Valider la valeur</button></div>`;
   } else h+=`<div class="actions"><button id="cibleSuivante">${s.c+1<q.cibles.length?'Verbe suivant':'Passer à l’interprétation'}</button></div>`;
  }
  h+='</div>';
 }
 if(s.etape==='interp'||s.etape==='fin'){
  const it=q.interpretation,lock=s.etape==='fin'?'disabled':'';
  h+=`<div class="etape"><h3>${q.cibles.length+2}. ${esc(it.question)}</h3><small>Une ou plusieurs réponses possibles.</small>`+it.options.map(o=>`<label><input type="checkbox" name="interp" value="${o.id}" ${s.interp.has(o.id)?'checked':''} ${lock}> ${esc(o.l)}</label>`).join('')+'</div>';
  if(s.etape==='interp')h+=`<div class="actions"><button id="valInterp" ${s.interp.size?'':'disabled'}>Valider l’interprétation</button></div>`;
  else h+=correctionFinale();
 }
 app.innerHTML=h;brancher();
}
function brancher(){
 const s=etat.q;
 app.querySelectorAll('.tok[data-k]').forEach(el=>{const f=()=>{const k=+el.dataset.k;s.sel.has(k)?s.sel.delete(k):s.sel.add(k);rendre();const n=app.querySelector(`.tok[data-k="${k}"]`);n&&n.focus();};el.onclick=f;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f();}};});
 app.querySelectorAll('[data-aide]').forEach(b=>b.onclick=()=>{s.aides[b.dataset.aide]++;rendre();});
 app.querySelectorAll('[data-aidec]').forEach(b=>b.onclick=()=>{s.aidesC[s.c][b.dataset.aidec]++;rendre();});
 const vv=$('#valVerbes');if(vv)vv.onclick=()=>{validerVerbes();if(s.etape==='analyse'){s.etape='cible';rendre();}};
 const rv=$('#revVerbes');if(rv)rv.onclick=()=>{s.verbesRevele=true;s.etape='cible';rendre();};
 app.querySelectorAll('input[name=temps]').forEach(r=>r.onchange=()=>{s.rep[s.c].temps=r.value;rendre();});
 [['valeur','valeurs'],['indice','indices']].forEach(([n,k])=>app.querySelectorAll(`input[name=${n}]`).forEach(c=>c.onchange=()=>{c.checked?s.rep[s.c][k].add(c.value):s.rep[s.c][k].delete(c.value);rendre();}));
 app.querySelectorAll('input[name=interp]').forEach(c=>c.onchange=()=>{c.checked?s.interp.add(c.value):s.interp.delete(c.value);rendre();});
 const vt=$('#valTemps');if(vt)vt.onclick=()=>{const c=s.q.cibles[s.c];s.sous=c.temps==='Présent'?'valeur':'fini';if(s.sous==='fini')noterCible();rendre();};
 const vl=$('#valValeur');if(vl)vl.onclick=()=>{s.sous='fini';noterCible();rendre();};
 const cs=$('#cibleSuivante');if(cs)cs.onclick=()=>{s.c++;s.sous='temps';if(s.c>=s.q.cibles.length)s.etape='interp';rendre();};
 const vi=$('#valInterp');if(vi)vi.onclick=()=>{s.etape='fin';noter();rendre();};
 const sv=$('#suivante');if(sv)sv.onclick=()=>{etat.i++;etat.i<QUESTIONS.length?nouvelleQuestion():bilan();};
}
function noterCible(){
 const s=etat.q,q=s.q,c=q.cibles[s.c],rp=s.rep[s.c],r={temps:rp.temps===c.temps,points:0,max:1};
 r.points+=r.temps?1:0;
 let h=`<p class="${r.temps?'good':'bad'}">${r.temps?'✓':'✗'} Temps : <b>${esc(c.temps.toLowerCase())}</b>${r.temps?'':` (tu as choisi : ${esc(rp.temps)})`}.</p>`;
 if(c.temps==='Présent'){
  const vals=[...rp.valeurs],okVal=c.acceptees.some(a=>egalEns(a,vals));
  const j=evaluateJustification({policy:'couverture',options:c.indices,selected:[...rp.indices],groups:okVal?vals:c.acceptees[0]});
  r.valeur=okVal;r.justif=j.ok;r.points+=(okVal?1:0)+(j.ok?1:0);r.max+=2;
  h+=`<p class="${okVal?'good':'bad'}">${okVal?'✓':'✗'} Valeur — réponse acceptée : ${esc(c.acceptees.map(a=>a.map(lib).join(' + ')).join(' ; ou '))}.`;
  vals.filter(v=>c.erreursValeur[v]).forEach(v=>h+=`<br>« ${esc(lib(v))} » : ${esc(c.erreursValeur[v])}`);h+='</p>';
  h+=`<p class="${j.ok?'good':'bad'}">${j.ok?'✓':'✗'} Justification${j.missing.length?' — il manque un indice discriminant.':''}${j.forbidden.length?' — au moins un indice retenu ne justifie pas la valeur.':''}</p>`;
  h+='<table><tr><th>Indice</th><th>Statut</th><th>Ton choix</th></tr>'+j.details.map(d=>{const o=c.indices.find(x=>x.id===d.id);return `<tr><td>${esc(o.l)}<br><small>${esc(o.explanation)}</small></td><td>${ROLES[d.role]}</td><td>${d.selected?'coché':'—'}</td></tr>`;}).join('')+'</table>';
  h+=`<div class="memo"><b>À retenir</b>${c.memo.map(m=>`<p>${esc(m)}</p>`).join('')}</div>`;
 }
 r.html=h;s.res[s.c]=r;
}
function noter(){
 const s=etat.q,q=s.q,it=[...s.interp];
 const okV=verbesOk(q,s.premierVerbes||new Set()),okI=q.interpretation.acceptees.some(a=>egalEns(a,it));
 const criteres=[{label:'Repérage des verbes conjugués',ok:okV}];
 s.res.forEach((r,n)=>{criteres.push({label:'Temps des verbes analysés',ok:r.temps});if('valeur' in r){criteres.push({label:'Valeur des présents',ok:r.valeur});criteres.push({label:'Justification par les indices',ok:r.justif});}});
 criteres.push({label:'Interprétation de l’effet',ok:okI});
 const pts=(okV?1:0)+s.res.reduce((a,r)=>a+r.points,0)+(okI?1:0),max=2+s.res.reduce((a,r)=>a+r.max,0);
 etat.res[etat.i]={criteres,points:pts,max,okI};
}
function correctionFinale(){
 const s=etat.q,q=s.q,r=etat.res[etat.i],it=q.interpretation;
 let h=`<p class="${r.okI?'good':'bad'}">${r.okI?'✓':'✗'} <b>Interprétation</b> — ${esc(it.correction)}`;[...s.interp].filter(x=>it.erreurs[x]).forEach(x=>h+=`<br>${esc(it.erreurs[x])}`);h+='</p>';
 h+=`<p class="neutre">Points : <b>${r.points} / ${r.max}</b></p>`;
 h+=`<div class="actions"><button id="suivante">${etat.i+1<QUESTIONS.length?'Question suivante':'Voir mon bilan'}</button></div>`;
 return h;
}
"""


def main():
    g = G.GABARIT
    a = g.index("function nouvelleQuestion(){"); b = g.index("function texte(mode){")
    g = g[:a] + g[b:]
    a = g.index("function rendre(){"); b = g.index("function validerVerbes(){")
    g = g[:a] + g[b:]
    a = g.index("function noter(){"); b = g.index("function bilan(){")
    g = g[:a] + JS + g[b:]
    g = g.replace(".tok.fixe{cursor:default}", ".tok.fixe{cursor:default}.tok.fait{text-decoration:underline 2px var(--accent)}sub{font-size:11px;color:var(--accent);font-weight:700}")
    g = g.replace("<title>Les valeurs du présent</title>", "<title>Valeurs du présent · prototype violette en cascade</title>")
    g = g.replace('<p class="serie">__SOUS_TITRE__</p>', '<p class="serie">__SOUS_TITRE__</p><p style="font-size:14px;background:#fff6dc;border:1px solid #e8d48a;border-radius:8px;padding:8px 12px">Prototype de conception (non validé) : la série violette « en cascade ». Deux questions de démonstration.</p>')
    acc, pale, et = G.COULEURS["violette"]
    data = json.dumps({"serie": "violette", "questions": Q}, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    html = (g.replace("__ACCENT__", acc).replace("__PALE__", pale).replace("__SOUS_TITRE__", f"Série violette {et}")
            .replace("__VALEURS__", json.dumps(G.VALEURS, ensure_ascii=False)).replace("__DONNEES__", data))
    open(os.path.join(T, "TEMPS-03-prototype-cascade.html"), "w", encoding="utf-8").write(html)
    print("prototype écrit", [sum(1 + (2 if c["temps"] == "Présent" else 0) for c in q["cibles"]) + 2 for q in Q])


if __name__ == "__main__":
    main()
