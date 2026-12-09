// ARCH-04R.3 — noyau expérimental, indépendant du DOM.
export function normalizeRange(a,b,length){
 if(!Number.isInteger(length)||length<1||![a,b].every(x=>Number.isInteger(x)&&x>=0&&x<length)) throw new RangeError("Invalid range");
 return [Math.min(a,b),Math.max(a,b)];
}
export function toggleWord(selected,index,length){
 normalizeRange(index,index,length);
 const next=new Set(selected); if(next.has(index))next.delete(index);else next.add(index);
 return [...next].sort((a,b)=>a-b);
}
export function toggleRange(ranges,a,b,length){
 const range=normalizeRange(a,b,length);
 const same=r=>r[0]===range[0]&&r[1]===range[1];
 return ranges.some(same)?ranges.filter(r=>!same(r)):[...ranges,range];
}
export function equalRanges(actual,expected,length){
 const canonical=rs=>JSON.stringify(rs.map(r=>normalizeRange(...r,length)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]));
 return canonical(actual)===canonical(expected);
}
export function scoreCriteria(criteria){
 if(!criteria.every(c=>Number.isFinite(c.weight)&&c.weight>=0&&typeof c.ok==="boolean"))throw new TypeError("Invalid criterion");
 return {score:criteria.reduce((n,c)=>n+(c.ok?c.weight:0),0),max:criteria.reduce((n,c)=>n+c.weight,0)};
}
