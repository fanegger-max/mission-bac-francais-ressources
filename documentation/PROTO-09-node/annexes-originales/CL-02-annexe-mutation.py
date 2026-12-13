import subprocess, json, shutil, os
V="/home/claude/mut/validation/"
ORIG="/home/claude/repo-audit/validation/"
# (fichier, extrait exact à neutraliser, remplacement, description)
M=[
("verifier-structure-gram04-v1.mjs","model?.id!==\"MOD-GRAM-001\"||","","contrôle model.id"),
("verifier-structure-gram04-v1.mjs","data?.modele_id!==\"phrase-complexe-04\"||","","contrôle data.modele_id"),
("verifier-structure-gram04-v1.mjs","||data?.version!==4","","contrôle data.version"),
("verifier-structure-gram04-v1.mjs","if(!e||seen.has(s.id)){bad(s.id,\"série inconnue ou répétée\");continue}","if(!e){bad(s.id,\"série inconnue ou répétée\");continue}","doublon de série non rejeté"),
("verifier-structure-gram04-v1.mjs","if(!e||seen.has(s.id))","if(seen.has(s.id))","série inconnue non rejetée"),
("verifier-structure-gram04-v1.mjs","||s.delimitation!==e.delimitation","","mode de délimitation non comparé"),
("verifier-structure-gram04-v1.mjs","s.questions.length!==e.questions||","","nombre de questions non comparé"),
("verifier-structure-gram04-v1.mjs","if(!nonempty(w)||ids.has(w))","if(ids.has(w))","id question vide"),
("verifier-structure-gram04-v1.mjs","||ids.has(w))bad","||false)bad","id question répété (global)"),
("verifier-structure-gram04-v1.mjs","!nonempty(q.texte)||","","texte vide"),
("verifier-structure-gram04-v1.mjs","!arr(q.tokens)||!q.tokens.length||","","tokens absents/vides"),
("verifier-structure-gram04-v1.mjs","!arr(q.clauses)||!q.clauses.length||","","clauses absentes/vides"),
("verifier-structure-gram04-v1.mjs","if(!nonempty(c.id)||cs.has(c.id)||","if(","id de clause vide/répété"),
("verifier-structure-gram04-v1.mjs","!Number.isInteger(c.start)||!Number.isInteger(c.end)||","","bornes non entières"),
("verifier-structure-gram04-v1.mjs","c.start<0||","","start<0"),
("verifier-structure-gram04-v1.mjs","c.end<=c.start||","","end<=start"),
("verifier-structure-gram04-v1.mjs","||c.end>q.tokens.length)","||false)","end>tokens.length"),
("verifier-structure-gram04-v1.mjs","if(!cs.has(a.clauseId)||as.has(a.clauseId))","if(as.has(a.clauseId))","analyse sur clause inexistante"),
("verifier-structure-gram04-v1.mjs","if(!cs.has(a.clauseId)||as.has(a.clauseId))","if(!cs.has(a.clauseId))","analyse en double pour une clause"),
("verifier-structure-gram04-v1.mjs","if(!arr(a.rubric)||!a.rubric.length){bad(w,\"barème absent\");continue}","if(!arr(a.rubric)){bad(w,\"barème absent\");continue}","barème vide"),
("verifier-structure-gram04-v1.mjs","if(!nonempty(r.id)||rs.has(r.id))bad","if(!nonempty(r.id))bad","id critère répété"),
("verifier-structure-gram04-v1.mjs","if(!nonempty(r.id)||rs.has(r.id))bad","if(rs.has(r.id))bad","id critère vide"),
("verifier-structure-gram04-v1.mjs","!Number.isFinite(r.weight)||r.weight<=0","r.weight<=0","poids NaN/Infinity/non numérique"),
("verifier-structure-gram04-v1.mjs","!Number.isFinite(r.weight)||r.weight<=0","!Number.isFinite(r.weight)","poids nul"),
("verifier-structure-gram04-v1.mjs","!nonempty(r.correction)||!arr(r.accepted)||!r.accepted.length","!arr(r.accepted)||!r.accepted.length","correction vide (ancienne cond.)"),
("verifier-structure-gram04-v1.mjs","if(as.size!==cs.size)bad(w,\"analyse manquante\")","","analyse manquante"),
("verifier-structure-gram04-v1.mjs","if(points!==e.score_analyse)bad(s.id,\"maximum différent du modèle\");","","maximum de points non comparé"),
("verifier-structure-gram04-v1.mjs","if(e.delimitations!==undefined&&clauses!==e.delimitations)bad(s.id,\"nombre de délimitations différent\");","","nombre de délimitations non comparé"),
("verifier-structure-gram04-v1.mjs","for(const e of model.series)if(!seen.has(e.id))bad(e.id,\"série absente\");","","série absente non signalée"),
("verifier-corpus-v1.mjs",".normalize(\"NFKC\")","","normalisation NFKC"),
("verifier-corpus-v1.mjs",".toLowerCase()","","passage en minuscules"),
("verifier-corpus-v1.mjs","[^\\p{L}\\p{N}]+","[^\\p{L}]+","chiffres traités comme séparateurs"),
("verifier-corpus-v1.mjs","||ids.has(r.id)||","||","id candidat répété"),
("verifier-corpus-v1.mjs","if(!Array.isArray(rows)||!rows.length)throw","if(!Array.isArray(rows))throw","liste vide acceptée"),
("verifier-corpus-v1.mjs","||typeof r.texte!==\"string\"||!normalize(r.texte))","||typeof r.texte!==\"string\")","texte vide après normalisation"),
("verifier-corpus-v1.mjs","||(\" \"+y.key+\" \").includes(\" \"+x.key+\" \")","","inclusion dans un seul sens (candidat⊂autre)"),
("verifier-corpus-v1.mjs","(\" \"+x.key+\" \").includes(\" \"+y.key+\" \")||","","inclusion dans un seul sens (autre⊂candidat)"),
("verifier-corpus-v1.mjs","(\" \"+x.key+\" \").includes(\" \"+y.key+\" \")","x.key.includes(y.key)","inclusion SANS frontière de mot (x⊃y)"),
("verifier-corpus-v1.mjs","for(let k=j+1;k<a.length;k++)compare(a[j],a[k],\"interne\");","","comparaison interne supprimée"),
("verifier-corpus-v1.mjs","for(const y of b)compare(a[j],y,\"index\")","","comparaison à l'index supprimée"),
("verifier-corpus-v1.mjs","otherUsages:y.usages??null,","","usages non renvoyés"),
("verifier-corpus-v1.mjs","a.length*b.length+a.length*(a.length-1)/2","0","compteur de comparaisons faux"),
("verifier-corpus-v1.mjs","coverage:index.couverture??null,","","couverture non renvoyée"),
("verifier-jumeaux-gram04-v1.mjs","if(!left||!right)return","if(false)return","jumeau absent"),
("verifier-jumeaux-gram04-v1.mjs","left.support!==\"moteur_autonome\"||","","support gauche non contrôlé"),
("verifier-jumeaux-gram04-v1.mjs","right.support!==\"espace_enseignant\"||","","support droit non contrôlé"),
("verifier-jumeaux-gram04-v1.mjs","||left.id===right.id","","ids identiques acceptés"),
("verifier-jumeaux-gram04-v1.mjs","||left.twinId!==right.id","","twinId gauche non contrôlé"),
("verifier-jumeaux-gram04-v1.mjs","||right.twinId!==left.id","","twinId droit non contrôlé"),
("verifier-jumeaux-gram04-v1.mjs","if(a.errors.length||b.errors.length)return","if(false)return","erreurs de structure ignorées"),
("verifier-jumeaux-gram04-v1.mjs","if(!equal)review.push(","if(false)review.push(","distribution différente non signalée (review)"),
("verifier-jumeaux-gram04-v1.mjs","summary.push({series:s.id,distributionIdentical:equal})","","summary supprimé"),
("verifier-jumeaux-gram04-v1.mjs","JSON.stringify([a.kind,r.id,r.weight])","JSON.stringify([r.id,r.weight])","kind exclu du profil"),
("verifier-jumeaux-gram04-v1.mjs","JSON.stringify([a.kind,r.id,r.weight])","JSON.stringify([a.kind,r.weight])","r.id exclu du profil"),
("verifier-jumeaux-gram04-v1.mjs","JSON.stringify([a.kind,r.id,r.weight])","JSON.stringify([a.kind,r.id])","poids exclu du profil"),
("verifier-jumeaux-gram04-v1.mjs","if(m.type===\"exact\")errors.push(m);else review.push(m)","review.push(m)","doublon exact entre jumeaux → seulement review"),
("verifier-jumeaux-gram04-v1.mjs","if(m.type===\"exact\")errors.push(m);else review.push(m)","errors.push(m)","inclusion entre jumeaux → erreur"),
("verifier-jumeaux-gram04-v1.mjs","for(const q of left.data.series.flatMap(s=>s.questions))if(rightIds.has(q.id))errors.push(\"Identifiant de question partagé : \"+q.id);","","id de question partagé non contrôlé"),
("verifier-jumeaux-gram04-v1.mjs","status:errors.length?\"echec\":\"a_examiner\"","status:\"a_examiner\"","statut toujours a_examiner"),
("verifier-jumeaux-gram04-v1.mjs","manual:[","manualX:[","liste manual renommée"),
("verifier-competences-gram04-v1.mjs","data?.modele_id!==\"phrase-complexe-04\"||","","contrôle modele_id"),
("verifier-competences-gram04-v1.mjs","||data.version!==4","","contrôle version"),
("verifier-competences-gram04-v1.mjs","if(ids===undefined||Array.isArray(ids)&&!ids.length)","if(false)","absence non détectée"),
("verifier-competences-gram04-v1.mjs","ids===undefined||Array.isArray(ids)&&!ids.length","Array.isArray(ids)&&!ids.length","undefined non détecté comme absent"),
("verifier-competences-gram04-v1.mjs","ids===undefined||Array.isArray(ids)&&!ids.length","ids===undefined","tableau vide non détecté comme absent"),
("verifier-competences-gram04-v1.mjs","!Array.isArray(ids)||","","type non-tableau accepté"),
("verifier-competences-gram04-v1.mjs","ids.some(x=>typeof x!==\"string\"||!x.trim())||","","éléments vides/non-chaînes acceptés"),
("verifier-competences-gram04-v1.mjs","ids.some(x=>typeof x!==\"string\"||!x.trim())","ids.some(x=>typeof x!==\"string\")","élément vide (\"  \") accepté"),
("verifier-competences-gram04-v1.mjs","||new Set(ids).size!==ids.length","","doublons acceptés"),
("verifier-competences-gram04-v1.mjs","if(known)for(const id of ids)if(!known.has(id))issues.push({where,type:\"inconnu\",id});","","identifiants inconnus non signalés"),
("verifier-competences-gram04-v1.mjs","status:issues.length?\"bloque\":known?\"a_examiner\":\"bloque\"","status:issues.length?\"bloque\":\"a_examiner\"","registre absent ⇒ a_examiner"),
("verifier-competences-gram04-v1.mjs","status:issues.length?\"bloque\":known?\"a_examiner\":\"bloque\"","status:known?\"a_examiner\":\"bloque\"","issues ignorées dans le statut"),
("verifier-competences-gram04-v1.mjs","registryChecked:known!==null,","","registryChecked supprimé"),
("verifier-competences-gram04-v1.mjs","mapped++;","","compteur mapped"),
]
res=[];survivors=[];n_err=0
for f,old,new,desc in M:
    src=open(ORIG+f,encoding="utf8").read()
    if old not in src:
        res.append((f,desc,"EXTRAIT INTROUVABLE"));n_err+=1;continue
    open(V+f,"w",encoding="utf8").write(src.replace(old,new,1))
    p=subprocess.run(["node","tests-verificateurs-proto08-v1.mjs"],cwd=V,capture_output=True,text=True,timeout=60)
    killed=p.returncode!=0
    shutil.copy(ORIG+f,V+f)
    res.append((f,desc,"TUÉ" if killed else "SURVIVANT"))
    if not killed:survivors.append((f,desc))
k=sum(1 for r in res if r[2]=="TUÉ");s=sum(1 for r in res if r[2]=="SURVIVANT")
print(f"mutants valides: {k+s} | tués: {k} | survivants: {s} | extraits introuvables: {n_err}")
print(f"score de mutation: {100*k/(k+s):.0f} %")
for f,d in survivors:print("  SURVIVANT",f.replace("verifier-","").replace("-gram04-v1.mjs","").replace("-v1.mjs",""),"—",d)
for r in res:
    if r[2]=="EXTRAIT INTROUVABLE":print("  ?",r)
json.dump(res,open("/home/claude/audit/mutation-results.json","w"),ensure_ascii=False,indent=1)
