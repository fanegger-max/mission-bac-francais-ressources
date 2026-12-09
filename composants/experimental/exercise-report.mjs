import {summarizeCriteria} from './criteria-feedback.mjs';
export function buildQuestionResult({questionId,rubric,observations,diagram=null,memoId=null}){
 if(typeof questionId!=='string'||!questionId||!Array.isArray(rubric)||!rubric.length||new Set(rubric.map(c=>c.id)).size!==rubric.length)throw Error('Barème invalide');
 if(!observations||Object.keys(observations).some(k=>!rubric.some(c=>c.id===k)))throw Error('Observations invalides');
 const criteria=rubric.map(c=>{
 if(typeof c.id!=='string'||!c.id||!Number.isFinite(c.weight)||c.weight<=0||typeof c.correction!=='string'||!c.correction.trim())throw Error('Critère invalide');
 const o=Object.hasOwn(observations,c.id)?observations[c.id]:null;
 if(o!==null&&typeof o.ok!=='boolean')throw Error('Résultat invalide');
 const answered=o!==null,ok=answered&&o.ok;
 return {id:c.id,label:c.label??c.id,weight:c.weight,answered,ok,points:ok?c.weight:0,correction:c.correction,error:ok?null:o?.error??null,answer:o?.answer??null,competenceIds:[...new Set(c.competenceIds??[])]};
 });
 return {questionId,criteria,score:criteria.reduce((n,c)=>n+c.points,0),max:criteria.reduce((n,c)=>n+c.weight,0),complete:criteria.every(c=>c.answered),correct:criteria.every(c=>c.ok),diagram,memoId};
}
export function buildSeriesReport(questionIds,results){
 if(!Array.isArray(questionIds)||!questionIds.length||new Set(questionIds).size!==questionIds.length||new Set(results.map(r=>r.questionId)).size!==results.length||results.some(r=>!questionIds.includes(r.questionId)||!r.complete))throw Error('Série invalide');
 const summary=summarizeCriteria(results),byCompetence=Object.create(null);
 for(const r of results)for(const c of r.criteria)for(const id of c.competenceIds){const a=byCompetence[id]??={correct:0,total:0};a.total++;a.correct+=Number(c.ok)}
 const complete=results.length===questionIds.length;
 return {...summary,total:questionIds.length,answered:results.length,complete,percentage:summary.max?Math.round(100*summary.score/summary.max):null,failed:results.filter(r=>!r.correct).map(r=>r.questionId),byCompetence,retryAvailable:complete&&results.some(r=>!r.correct)};
}
