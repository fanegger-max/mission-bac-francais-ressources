import {evaluateJustification} from './justification-core.mjs';
import {buildQuestionResult} from './exercise-report.mjs';
export function evaluateTypes(q,series,answer){
 const allowed=['d','q','i'];
 if(!['bleue','verte','violette'].includes(series)||!allowed.includes(q.type)||!allowed.includes(answer.type))throw Error('Type ou série invalide');
 const advanced=series==='violette',ok=q.type===answer.type;
 const rubric=[{id:'identification',weight:1,correction:q.memo}];
 const observations={identification:{ok,answer:answer.type,error:ok?null:'Distingue le type de la forme et de l’intention.'}};
 let justification=null;
 if(advanced){
 if(!Array.isArray(q.opts)||!Array.isArray(answer.indices))throw Error('Indices invalides');
 const roles={0:'incorrect',1:'obligatoire',2:'non_pertinent'};
 justification=evaluateJustification({policy:'exacte',options:q.opts.map((o,i)=>({id:String(i),role:roles[o[1]],explanation:o[0]})),selected:answer.indices.map(String)});
 rubric.push({id:'justification',weight:1,correction:q.memo});
 observations.justification={ok:justification.ok,answer:answer.indices,error:justification.ok?null:'Sélectionne tous les indices pertinents et uniquement ceux-ci.'};
 }
 return {...buildQuestionResult({questionId:q.id,rubric,observations}),justification};
}