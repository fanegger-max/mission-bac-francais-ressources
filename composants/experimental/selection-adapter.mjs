// Experimental adapter: inclusive UI ranges, half-open diagram spans.
export function toSpan(range,length){
 if(!Number.isInteger(length)||length<1||!Array.isArray(range)||range.length!==2||!range.every(n=>Number.isInteger(n)&&n>=0&&n<length))throw new RangeError("Invalid range");
 return {start:Math.min(...range),end:Math.max(...range)+1};
}
export function toRange(span,length){
 if(!Number.isInteger(length)||!Number.isInteger(span.start)||!Number.isInteger(span.end)||span.start<0||span.end>length||span.start>=span.end)throw new RangeError("Invalid span");
 return [span.start,span.end-1];
}
export function matchesSelection(actual,alternatives,length){
 const canonical=a=>{if(!Array.isArray(a)||!a.every(n=>Number.isInteger(n)&&n>=0&&n<length)||new Set(a).size!==a.length)throw new RangeError("Invalid selection");return [...a].sort((a,b)=>a-b).join(",");};
 const key=canonical(actual);return alternatives.some(a=>canonical(a)===key);
}
export function annotateTokens(tokens,annotations){
 const roles=new Set(["subordonnant","cible","verbe","selection"]);
 const out=tokens.map(text=>({text,roles:[]}));
 for(const a of annotations){if(!roles.has(a.role))throw new Error("Invalid role");const {start,end}=toSpan(a.range,tokens.length);for(let i=start;i<end;i++)if(!out[i].roles.includes(a.role))out[i].roles.push(a.role);}
 return out;
}
