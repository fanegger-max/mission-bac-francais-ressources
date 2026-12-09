// Experimental multi-clause selection. Inclusive token endpoints.
export function toggleClause(ranges,a,b,length){
 if(!Number.isInteger(length)||length<1||![a,b].every(x=>Number.isInteger(x)&&x>=0&&x<length))throw new RangeError("Invalid endpoints");
 const start=Math.min(a,b),end=Math.max(a,b);
 const exists=ranges.some(r=>r[0]===start&&r[1]===end);
 return exists?ranges.filter(r=>r[0]!==start||r[1]!==end):[...ranges,[start,end]].sort((x,y)=>x[0]-y[0]||y[1]-x[1]);
}
export function compareClauses(actual,expected,length){
 const key=r=>{if(!Array.isArray(r)||r.length!==2||!r.every(x=>Number.isInteger(x)&&x>=0&&x<length)||r[0]>r[1])throw new RangeError("Invalid range");return r.join(":")};
 const a=actual.map(key),e=expected.map(key);
 if(new Set(a).size!==a.length||new Set(e).size!==e.length)throw new Error("Duplicate range");
 return {correct:a.length===e.length&&a.every(k=>e.includes(k)),matched:actual.filter(r=>e.includes(key(r))),missing:expected.filter(r=>!a.includes(key(r))),extra:actual.filter(r=>!e.includes(key(r)))};
}
export function clauseMarkers(ranges,length){
 const result=Array.from({length},()=>({open:[],close:[]}));
 ranges.forEach(([a,b],i)=>{if(!Number.isInteger(a)||!Number.isInteger(b)||a<0||b>=length||a>b)throw new RangeError("Invalid range");result[a].open.push({id:i,end:b});result[b].close.push({id:i,start:a})});
 for(const r of result){r.open.sort((a,b)=>b.end-a.end);r.close.sort((a,b)=>b.start-a.start)}
 return result;
}
