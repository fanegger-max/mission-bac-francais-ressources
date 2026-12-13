import {inspect} from "./verifier-structure-gram04-v1.mjs";
import {inspectCorpus} from "./verifier-corpus-v1.mjs";
// Enveloppes temporaires de comparaison : id, twinId, support, data. Aucun nouveau stockage.
function inspectTwins(left,right,model,inspect,inspectCorpus){
 if(!left||!right)return {status:"bloque",reason:"Deux versions exactes nécessaires"};
 const errors=[],review=[],summary=[];
 if(left.support!=="moteur_autonome"||right.support!=="espace_enseignant"||!left.id||!right.id||left.id===right.id||left.twinId!==right.id||right.twinId!==left.id)errors.push("Identités, supports ou liens de jumelage invalides");
 const a=inspect(left.data,model),b=inspect(right.data,model);
 if(a.errors.length||b.errors.length)return {status:"echec",errors:[...errors,...a.errors,...b.errors]};
 const profile=s=>{const counts={};for(const q of s.questions)for(const a of q.analyses)for(const r of a.rubric){const k=JSON.stringify([a.kind,r.id,r.weight]);counts[k]=(counts[k]||0)+1}return Object.entries(counts).sort(([a],[b])=>a.localeCompare(b))};
 for(const s of left.data.series){const t=right.data.series.find(x=>x.id===s.id);const equal=JSON.stringify(profile(s))===JSON.stringify(profile(t));if(!equal)review.push(s.id+": distribution nature/critère/poids différente");summary.push({series:s.id,distributionIdentical:equal})}
 const rows=x=>x.data.series.flatMap(s=>s.questions).map(q=>({...q,id:x.support+":"+q.id}));
 const corpus=inspectCorpus(rows(left),{entrees:rows(right)});
 for(const m of corpus.matches){if(m.type==="exact")errors.push(m);else review.push(m)}
 const rightIds=new Set(right.data.series.flatMap(s=>s.questions.map(q=>q.id)));for(const q of left.data.series.flatMap(s=>s.questions))if(rightIds.has(q.id))errors.push("Identifiant de question partagé : "+q.id);
 return {status:errors.length?"echec":"a_examiner",errors,review,summary,manual:["difficulté et complexité syntaxique","consignes, interactions, ergonomie et progression","aides, leurres, schémas et corrections","authenticité et diversité des sources","mapping réel des compétences"]};
}
export const compareTwins=(left,right,model)=>inspectTwins(left,right,model,inspect,inspectCorpus);
