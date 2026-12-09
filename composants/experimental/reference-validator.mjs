import {validateQuestion} from "./question-validator.mjs";
export function normalizeCorpus(text){return text.normalize("NFKC").toLowerCase().replace(/[\p{P}\p{Z}\s]+/gu," ").trim()}
export function auditCorpusUsage({text,competenceIds,activityId,support,questionId,corpusId,mutualisation=false},index){
 const key=normalizeCorpus(text),matches=index.entrees.filter(e=>e.cle_normalisee===key),conflicts=[],reviews=[];
 for(const e of index.exclusions??[])if(e.cle_normalisee===key&&competenceIds.includes(e.competence_id))conflicts.push({type:"exclusion",id:e.competence_id});
 for(const e of matches)for(const u of e.usages??[])if(competenceIds.includes(u.competence_id)){
 if(e.id===corpusId&&u.activite_id===activityId&&u.question_id===questionId&&questionId&&u.supports?.includes(support))continue;
 if(mutualisation&&e.id===corpusId&&u.activite_id===activityId&&u.question_id===questionId&&questionId){reviews.push({type:"mutualisation",id:e.id});continue}
 conflicts.push({type:"same_competence",id:e.id,activity:u.activite_id});
 }
 if(matches.length&&!conflicts.length)reviews.push({type:"existing_text_review",ids:matches.map(e=>e.id)});
 return {key,matches:matches.map(e=>e.id),conflicts,reviews,ok:!conflicts.length};
}
export function validateAgainstReferences(q,index,referentiel,usage){
 const structural=validateQuestion(q,{corpus:index.entrees,competences:referentiel.competences.map(c=>c.id)});
 const entry=index.entrees.find(e=>e.id===q.corpus_id);
 if(!entry)return {structural,usage:null,ready:false};
 const audit=auditCorpusUsage({...usage,text:entry.texte,competenceIds:q.competence_ids??[],corpusId:q.corpus_id,questionId:q.question_id},index);
 return {structural,usage:audit,ready:false,requiresReview:true};
}
