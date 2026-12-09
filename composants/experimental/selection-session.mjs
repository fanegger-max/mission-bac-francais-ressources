import {normalizeRange,toggleWord} from './selection-core.mjs';
import {matchesSelection} from './selection-adapter.mjs';
import {toggleClause,compareClauses} from './multi-clause.mjs';
export function createSelection(tokens,config={}){
 if(!Array.isArray(tokens)||!tokens.length||tokens.some(t=>typeof t!=='string'||!t.trim()))throw Error('Tokens invalides');
 const policy={mode:'mots',punctuation:false,allowEmpty:false,duplicate:'ignore',crossing:true,...config};
 if(!['mots','segment','segments'].includes(policy.mode)||!['ignore','toggle'].includes(policy.duplicate))throw Error('Politique invalide');
 return {tokens:[...tokens],policy,words:[],ranges:[],pending:null};
}
export function clickToken(s,i){
 normalizeRange(i,i,s.tokens.length);
 if(!s.policy.punctuation&&!/[\p{L}\p{N}]/u.test(s.tokens[i]))return s;
 if(s.policy.mode==='mots')return {...s,words:toggleWord(s.words,i,s.tokens.length)};
 if(s.pending===null)return {...s,pending:i};
 const r=normalizeRange(s.pending,i,s.tokens.length);
 const same=s.ranges.some(x=>x[0]===r[0]&&x[1]===r[1]);
 const crosses=s.ranges.some(([a,b])=>(a<r[0]&&r[0]<=b&&b<r[1])||(r[0]<a&&a<=r[1]&&r[1]<b));
 if(!s.policy.crossing&&crosses)return {...s,pending:null};
 const ranges=s.policy.mode==='segment'?[r]:same&&s.policy.duplicate==='ignore'?s.ranges:toggleClause(s.ranges,...r,s.tokens.length);
 return {...s,pending:null,ranges};
}
export function clearSelection(s){return {...s,words:[],ranges:[],pending:null}}
export function cancelEndpoint(s){return {...s,pending:null}}
export function removeSegment(s,index){return {...s,ranges:s.ranges.filter((_,i)=>i!==index)}}
export function canValidate(s){return s.pending===null&&(s.policy.allowEmpty||(s.policy.mode==='mots'?s.words.length:s.ranges.length)>0)}
export function evaluateSelection(s,expected){
 if(!canValidate(s))throw Error('Sélection incomplète');
 return s.policy.mode==='mots'?{correct:matchesSelection(s.words,expected,s.tokens.length)}:compareClauses(s.ranges,expected,s.tokens.length);
}
