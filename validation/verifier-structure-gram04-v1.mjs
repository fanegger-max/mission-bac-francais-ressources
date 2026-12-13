// PROTO-08.B : contrôle statique, lecture seule. Adaptateur limité au format GRAM-04 V4 / MOD-GRAM-001.
export function inspect(data,model){
 const errors=[],series=[],ids=new Set(),bad=(where,reason)=>errors.push({where,reason}),arr=Array.isArray,nonempty=x=>typeof x==="string"&&x.trim().length>0;
 if(model?.id!=="MOD-GRAM-001"||data?.modele_id!=="phrase-complexe-04"||data?.version!==4||!arr(model.series)||!arr(data.series))return {errors:[{where:"input",reason:"format non pris en charge"}],series};
 const seen=new Set();
 for(const s of data.series){const e=model.series.find(x=>x.id===s.id);if(!e||seen.has(s.id)){bad(s.id,"série inconnue ou répétée");continue}seen.add(s.id);
 if(!arr(s.questions)){bad(s.id,"questions absentes");continue}
 if(s.questions.length!==e.questions||s.delimitation!==e.delimitation)bad(s.id,"structure différente du modèle");
 let points=0,criteria=0,clauses=0;
 for(const q of s.questions){const w=q.id;if(!nonempty(w)||ids.has(w))bad(w,"identifiant absent ou répété");ids.add(w);
 if(!nonempty(q.texte)||!arr(q.tokens)||!q.tokens.length||!arr(q.clauses)||!q.clauses.length||!arr(q.analyses)){bad(w,"structure question invalide");continue}
 const cs=new Set(),as=new Set();for(const c of q.clauses){clauses++;if(!nonempty(c.id)||cs.has(c.id)||!Number.isInteger(c.start)||!Number.isInteger(c.end)||c.start<0||c.end<=c.start||c.end>q.tokens.length)bad(w,"délimitation invalide");cs.add(c.id)}
 for(const a of q.analyses){if(!cs.has(a.clauseId)||as.has(a.clauseId))bad(w,"analyse sans clause unique");as.add(a.clauseId);if(!arr(a.rubric)||!a.rubric.length){bad(w,"barème absent");continue}const rs=new Set();for(const r of a.rubric){criteria++;if(!nonempty(r.id)||rs.has(r.id))bad(w,"critère absent ou répété");rs.add(r.id);if(!Number.isFinite(r.weight)||r.weight<=0)bad(w,"poids invalide");else points+=r.weight;if(!nonempty(r.correction)||!arr(r.accepted)||!r.accepted.length)bad(w,"correction ou réponses absentes")}}
 if(as.size!==cs.size)bad(w,"analyse manquante");
 }
 if(points!==e.score_analyse)bad(s.id,"maximum différent du modèle");if(e.delimitations!==undefined&&clauses!==e.delimitations)bad(s.id,"nombre de délimitations différent");
 series.push({id:s.id,questions:s.questions.length,points,criteria,clauses});
 }
 for(const e of model.series)if(!seen.has(e.id))bad(e.id,"série absente");
 return {errors,series};
}
