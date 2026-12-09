import {evaluateJustification} from './justification-core.mjs';
import {buildQuestionResult} from './exercise-report.mjs';
export function evaluateForms(q,series,answer){
 const allowed=series==='bleue'?[0,1,2,3,4]:[0,1,2,3,4,5];
 if(!['bleue','verte','violette'].includes(series))throw Error('Série inconnue');
 const valid=a=>Array.isArray(a)&&a.length>0&&new Set(a).size===a.length&&a.every(x=>allowed.includes(x))&&(!a.includes(5)||a.length===1);
 if(!valid(q.forms)||!valid(answer.forms))throw Error('Formes invalides');
 const advanced=series==='violette';
 const ok=q.forms.length===answer.forms.length&&q.forms.every(x=>answer.forms.includes(x));
 const rubric=[{id:'identification',weight:1,correction:q.memo}];
 const observations={identification:{ok,answer:answer.forms,error:ok?null:'Vérifie les formes oubliées ou ajoutées.'}};
 let justification=null;
 if(q.opts||advanced){
 if(!Array.isArray(q.opts)||!Array.isArray(answer.indices)||!answer.indices.length)throw Error('Indices requis');
 const roles={1:'obligatoire',2:'facultatif',3:'non_pertinent',4:'incorrect'};
 justification=evaluateJustification({policy:'couverture',groups:q.forms.map(String),options:q.opts.map((o,i)=>({id:String(i),role:roles[o[1]],groups:(o[2]??[]).map(String),explanation:o[0]})),selected:answer.indices.map(String)});
 if(advanced){rubric.push({id:'justification',weight:1,correction:q.memo});observations.justification={ok:justification.ok,answer:answer.indices,error:justification.ok?null:'Vérifie les indices discriminants de chaque forme.'};}
 }
 return {...buildQuestionResult({questionId:q.id,rubric,observations}),justification,missing:q.forms.filter(x=>!answer.forms.includes(x)),extra:answer.forms.filter(x=>!q.forms.includes(x))};
}
