// Experimental shared orchestration; no DOM or persistence.
export function beginSeries(series){
 if(!series.questions.length||!["fournie","autonome"].includes(series.delimitation))throw Error("Invalid series");
 return {series,index:0,phase:series.delimitation==="autonome"?"limits":"analysis",analysis:0,step:0,draft:{},results:[],records:[],limits:null};
}
export function submitLimits(s,ranges){
 if(s.phase!=="limits")throw Error("Invalid phase");
 const q=s.series.questions[s.index],expected=q.clauses.map(c=>[c.start,c.end-1]);
 if(!Array.isArray(ranges)||ranges.some(r=>!Array.isArray(r)||r.length!==2||!r.every(i=>Number.isInteger(i)&&i>=0&&i<q.tokens.length)||r[0]>r[1]))throw Error("Invalid ranges");
 const keys=ranges.map(r=>r.join(":"));if(new Set(keys).size!==keys.length)throw Error("Duplicate range");
 const matched=expected.filter(r=>keys.includes(r.join(":"))).length;
 return {...s,phase:"analysis",limits:{matched,expected:expected.length,extra:ranges.length-matched,correct:matched===expected.length&&matched===ranges.length}};
}
export function currentOperation(s){
 if(s.phase!=="analysis")return null;
 const q=s.series.questions[s.index],a=q.analyses[s.analysis];
 return {question:q,analysis:a,criterion:a.rubric[s.step]};
}
export function submitOperation(s,value){
 const op=currentOperation(s);if(!op||value===null||value===undefined||value===""||(Array.isArray(value)&&!value.length))throw Error("Invalid answer");
 const {question,analysis,criterion}=op;
 if(["subordonnant","cible"].includes(criterion.id)&&(!Array.isArray(value)||new Set(value).size!==value.length||value.some(i=>!Number.isInteger(i)||i<0||i>=question.tokens.length)))throw Error("Invalid selection");
 const allowed={categorie:["nom","verbe","proposition"],nature:["relative","completive","interrogative","circonstancielle"]};
 if(allowed[criterion.id]&&!allowed[criterion.id].includes(value))throw Error("Invalid option");
 const draft={...s.draft,[criterion.id]:value};
 if(s.step+1<analysis.rubric.length)return {...s,draft,step:s.step+1};
 const key=x=>JSON.stringify(Array.isArray(x)?[...x].sort((a,b)=>a-b):x);
 const result=analysis.rubric.map(c=>({...c,ok:c.accepted.some(x=>key(x)===key(draft[c.id]))}));
 const results=[...s.results,{clauseId:analysis.clauseId,criteria:result}];
 return {...s,draft:{},step:0,analysis:s.analysis+1,results,phase:s.analysis+1===question.analyses.length?"feedback":"analysis"};
}
export function advanceSeries(s){
 if(s.phase!=="feedback")throw Error("Correction required");
 const records=[...s.records,{id:s.series.questions[s.index].id,limits:s.limits,results:s.results}],index=s.index+1;
 return {...s,records,index,analysis:0,step:0,draft:{},results:[],limits:null,phase:index===s.series.questions.length?"done":s.series.delimitation==="autonome"?"limits":"analysis"};
}
export function seriesSummary(s){
 const byCriterion={};let score=0,max=0,correct=0,matched=0,expected=0,extra=0;
 for(const r of s.records){const cs=r.results.flatMap(a=>a.criteria);if(cs.every(c=>c.ok)&&(!r.limits||r.limits.correct))correct++;if(r.limits){matched+=r.limits.matched;expected+=r.limits.expected;extra+=r.limits.extra}for(const c of cs){const b=byCriterion[c.id]??={score:0,max:0};b.max+=c.weight;max+=c.weight;if(c.ok){b.score+=c.weight;score+=c.weight}}}
 return {score,max,correct,answered:s.records.length,total:s.series.questions.length,byCriterion,delimitation:{matched,expected,extra}};
}