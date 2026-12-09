// Experimental attempt state. Host owns persistence and identity.
export function startAttempt(questions,mode="full"){
 if(!Array.isArray(questions)||!questions.length||questions.some(q=>typeof q!=="string"||!q)||new Set(questions).size!==questions.length)throw new Error("Invalid questions");
 return {mode,questions:[...questions],index:0,answers:[]};
}
export function submitAnswer(state,criteria){
 if(state.index>=state.questions.length||state.answers.length!==state.index)throw new Error("Already answered or finished");
 if(!Array.isArray(criteria)||!criteria.length||criteria.some(c=>typeof c.id!=="string"||!c.id||typeof c.ok!=="boolean"||!Number.isFinite(c.weight)||c.weight<=0)||new Set(criteria.map(c=>c.id)).size!==criteria.length)throw new Error("Invalid criteria");
 return {...state,answers:[...state.answers,{questionId:state.questions[state.index],criteria:criteria.map(c=>({...c}))}]};
}
export function advance(state){
 if(state.index>=state.questions.length||state.answers.length!==state.index+1)throw new Error("Answer required");
 return {...state,index:state.index+1};
}
export function summarize(state){
 const byCriterion=Object.create(null);let score=0,max=0,correct=0;const failed=[];
 for(const a of state.answers){if(a.criteria.every(c=>c.ok))correct++;else failed.push(a.questionId);
 for(const c of a.criteria){const x=byCriterion[c.id]??={correct:0,total:0,score:0,max:0};x.total++;x.correct+=Number(c.ok);x.max+=c.weight;x.score+=c.ok?c.weight:0;max+=c.weight;score+=c.ok?c.weight:0;}}
 return {mode:state.mode,answered:state.answers.length,total:state.questions.length,complete:state.index===state.questions.length,correct,score,max,failed,byCriterion};
}
export function retryFailed(state){
 const s=summarize(state);if(!s.complete||!s.failed.length)throw new Error("No completed failed questions");
 return startAttempt(s.failed,"retry");
}
