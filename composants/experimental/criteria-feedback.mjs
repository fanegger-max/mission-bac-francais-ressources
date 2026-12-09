// Experimental criterion feedback. Rubrics are supplied by the validated model, never inferred from learner choices.
export function evaluateCriteria(rubric,answers){
 if(!Array.isArray(rubric)||!rubric.length)throw new Error("Empty rubric");
 const ids=new Set();
 const criteria=rubric.map(c=>{
 if(typeof c.id!=="string"||!c.id||ids.has(c.id)||!Number.isFinite(c.weight)||c.weight<=0||!Array.isArray(c.accepted)||!c.accepted.length||typeof c.correction!=="string")throw new Error("Invalid criterion");
 ids.add(c.id);
 const canonical=v=>Array.isArray(v)?JSON.stringify([...v].sort((a,b)=>a-b)):JSON.stringify(v);
 const answered=Object.hasOwn(answers,c.id);
 const value=answered?answers[c.id]:undefined;
 const ok=answered&&c.accepted.some(a=>canonical(a)===canonical(value));
 const key=canonical(value);
 const error=!ok&&answered&&c.errors&&Object.hasOwn(c.errors,key)?c.errors[key]:null;
 return {id:c.id,label:c.label??c.id,answered,ok,weight:c.weight,points:ok?c.weight:0,correction:c.correction,error};
 });
 return {criteria,score:criteria.reduce((n,c)=>n+c.points,0),max:criteria.reduce((n,c)=>n+c.weight,0),complete:criteria.every(c=>c.answered),correct:criteria.every(c=>c.ok)};
}
export function summarizeCriteria(results){
 const byCriterion=Object.create(null);let score=0,max=0,correct=0;
 for(const r of results){score+=r.score;max+=r.max;correct+=Number(r.correct);for(const c of r.criteria){const a=byCriterion[c.id]??={correct:0,total:0,score:0,max:0};a.correct+=Number(c.ok);a.total++;a.score+=c.points;a.max+=c.weight;}}
 return {score,max,correct,total:results.length,byCriterion};
}
