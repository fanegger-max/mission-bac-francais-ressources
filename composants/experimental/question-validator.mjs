// Experimental structural validator, not a grammatical or literary authority.
export function validateQuestion(q,{corpus=[],competences=[]}={}){
 const errors=[],warnings=[];const err=(code)=>errors.push(code);
 if(!q||typeof q!=="object")return {ok:false,errors:["question_invalid"],warnings};
 for(const k of ["question_id","corpus_id","modele_id","statut"])if(typeof q[k]!=="string"||!q[k])err("missing_"+k);
 if(q.modele_id!=="phrase-complexe-04"||!Number.isInteger(q.modele_version)||q.modele_version<1)err("model_invalid");
 if(!["bleue","verte","violette"].includes(q.serie))err("series_invalid");
 const entry=corpus.find(e=>e.id===q.corpus_id);if(!entry)err("corpus_missing");else warnings.push("verify_text_and_source_manually");
 if(!Array.isArray(q.competence_ids)||!q.competence_ids.length||new Set(q.competence_ids).size!==q.competence_ids.length||q.competence_ids.some(id=>!competences.includes(id)))err("competence_invalid");
 const t=q.tokens;if(!Array.isArray(t)||!t.length||t.some(x=>typeof x!=="string"||!x))return {ok:false,errors:[...errors,"tokens_invalid"],warnings};
 const span=(a,b,inclusive=false)=>Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&(inclusive?a<=b:a<b)&&(inclusive?b<t.length:b<=t.length);
 const pair=(r,inclusive=false)=>Array.isArray(r)&&r.length===2&&span(r[0],r[1],inclusive);
 const cs=Array.isArray(q.clauses)?q.clauses:[],ids=new Set();
 if(!cs.length)err("clauses_missing");
 for(const c of cs){if(!c||typeof c.id!=="string"||!c.id||ids.has(c.id)||typeof c.label!=="string"||!span(c.start,c.end))err("clause_invalid");else ids.add(c.id)}
 const valid=cs.filter(c=>c&&span(c.start,c.end));
 for(let i=0;i<valid.length;i++)for(let j=i+1;j<valid.length;j++){const a=valid[i],b=valid[j];if(a.start===b.start&&a.end===b.end||a.start<b.start&&b.start<a.end&&a.end<b.end||b.start<a.start&&a.start<b.end&&b.end<a.end)err("clauses_overlap")}
 const rs=Array.isArray(q.relations)?q.relations:[];if(!Array.isArray(q.relations))err("relations_missing");const ri=new Set();
 for(const r of rs){if(!r||typeof r.id!=="string"||!r.id||ri.has(r.id)||!ids.has(r.clauseId)||!["relative","completive","interrogative","circonstancielle"].includes(r.kind)||!pair(r.target)){err("relation_invalid");continue}ri.add(r.id);const c=cs.find(c=>c.id===r.clauseId);if(r.kind==="relative"&&(!pair(r.marker)||r.marker[0]<c.start||r.marker[1]>c.end))err("marker_invalid")}
 if(!Array.isArray(q.annotations))err("annotations_missing");else for(const a of q.annotations)if(!a||!["subordonnant","cible","verbe","selection"].includes(a.role)||!pair(a.range,true))err("annotation_invalid");
 const rub=Array.isArray(q.rubric)?q.rubric:[],keys=new Set();if(!rub.length)err("rubric_missing");
 for(const c of rub){if(!c||typeof c.id!=="string"||!c.id||keys.has(c.id)||!Number.isFinite(c.weight)||c.weight<=0||typeof c.correction!=="string"||!c.correction.trim()||!Array.isArray(c.accepted)||!c.accepted.length||c.accepted.some(a=>!(typeof a==="string"&&a.length||Array.isArray(a)&&a.length&&new Set(a).size===a.length&&a.every(i=>Number.isInteger(i)&&i>=0&&i<t.length))))err("criterion_invalid");else keys.add(c.id)}
 if(!["brouillon","a_verifier","valide"].includes(q.statut))err("status_invalid");
 warnings.push("verify_grammar_duplicates_hints_and_series_rubric_manually");if(q.serie==="violette")warnings.push("multiple_delimitation_rubric_not_final");
 return {ok:errors.length===0,errors:[...new Set(errors)],warnings};
}
