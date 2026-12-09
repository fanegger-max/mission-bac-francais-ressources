import {evaluateCriteria} from "./criteria-feedback.mjs";
import {startAttempt,submitAnswer,advance,summarize} from "./attempt-core.mjs";
import {annotateTokens} from "./selection-adapter.mjs";
import {buildDiagram} from "./syntax-diagram.mjs";
export function beginExercise(questions){
 const attempt=startAttempt(questions.map(q=>q.id));
 for(const q of questions){evaluateCriteria(q.rubric,{});annotateTokens(q.tokens,q.annotations);buildDiagram(q.tokens,q.clauses);}
 return {attempt,step:0,draft:{},feedback:null};
}
export function answerOperation(state,question,value){
 if(state.feedback||state.attempt.questions[state.attempt.index]!==question.id)throw new Error("Invalid question state");
 const c=question.rubric[state.step];if(!c||value===undefined||value===null||value===""||(Array.isArray(value)&&!value.length))throw new Error("Answer required");
 const draft={...state.draft,[c.id]:value};const step=state.step+1;
 if(step<question.rubric.length)return {...state,draft,step};
 const feedback=evaluateCriteria(question.rubric,draft);
 return {...state,draft,step,feedback,attempt:submitAnswer(state.attempt,feedback.criteria),correction:{tokens:annotateTokens(question.tokens,question.annotations),diagram:buildDiagram(question.tokens,question.clauses)}};
}
export function nextQuestion(state){
 if(!state.feedback)throw new Error("Correction required");
 return {attempt:advance(state.attempt),step:0,draft:{},feedback:null};
}
export function exerciseSummary(state){return summarize(state.attempt);}
