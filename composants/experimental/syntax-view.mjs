import {buildDiagram} from './syntax-diagram.mjs';
import {describeRelations} from './relation-renderer.mjs';
export function prepareSyntaxView({tokens,clauses=[],verbs=[],relations=[],links=[]}){
 const valid=s=>Array.isArray(s)&&s.length===2&&s.every(Number.isInteger)&&s[0]>=0&&s[0]<s[1]&&s[1]<=tokens.length;
 if(!Array.isArray(tokens)||!tokens.length||tokens.some(t=>typeof t!=='string'))throw Error('Tokens invalides');
 if(!verbs.every(valid))throw Error('Verbes invalides');
 const parts=buildDiagram(tokens,clauses);
 const ids=new Set();
 const connectors=links.map(l=>{if(!l.id||ids.has(l.id)||!valid(l.span)||!['J','C','S'].includes(l.kind))throw Error('Liaison invalide');ids.add(l.id);return {...l,label:{J:'Juxtaposition',C:'Coordination',S:'Subordination'}[l.kind]};});
 return {parts,relations:describeRelations(tokens,clauses,relations),connectors,tokens:tokens.map((text,i)=>({text,index:i,bold:verbs.some(([a,b])=>i>=a&&i<b),depth:clauses.filter(c=>i>=c.start&&i<c.end).length,links:connectors.filter(l=>i>=l.span[0]&&i<l.span[1]).map(l=>l.kind)}))};
}
