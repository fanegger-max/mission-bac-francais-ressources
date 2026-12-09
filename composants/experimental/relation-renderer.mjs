// Experimental data-driven relation descriptions; spans are half-open.
export function describeRelations(tokens,clauses,relations){
 const valid=s=>Array.isArray(s)&&s.length===2&&s.every(Number.isInteger)&&s[0]>=0&&s[0]<s[1]&&s[1]<=tokens.length;
 const byId=new Map(clauses.map(c=>[c.id,c]));const ids=new Set();
 return relations.map(r=>{
 const c=byId.get(r.clauseId);if(!c||!r.id||ids.has(r.id)||!valid([c.start,c.end])||!valid(r.target))throw Error("Invalid relation");ids.add(r.id);
 const labels={relative:"reprend",completive:"complète",interrogative:"complète",circonstancielle:"précise les circonstances"};
 if(!Object.hasOwn(labels,r.kind))throw Error("Unknown relation kind");
 const source=r.kind==="relative"?r.marker:[c.start,c.end];
 if(!valid(source)||source[0]<c.start||source[1]>c.end)throw Error("Invalid source");
 return {id:r.id,kind:r.kind,source,target:r.target,label:labels[r.kind],sourceText:tokens.slice(...source).join(" "),targetText:tokens.slice(...r.target).join(" ")};
 });
}
export function renderRelations(document,relations){
 const root=document.createElement("section");const title=document.createElement("h3");title.textContent="Relations grammaticales";root.append(title);
 for(const r of relations){const row=document.createElement("div");row.style.cssText="display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:10px 0";
 const span=(text,color)=>{const e=document.createElement("span");e.textContent=text;e.style.cssText="background:"+color+";padding:6px;border-radius:5px;color:#24364b";return e};
 row.append(span(r.sourceText,r.kind==="relative"?"#f9e5a0":"#e9e1f3"));
 const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 170 40");svg.setAttribute("width","170");svg.setAttribute("height","40");svg.setAttribute("role","img");svg.setAttribute("aria-label",r.label);
 const p=document.createElementNS(svg.namespaceURI,"path");p.setAttribute("d","M5 29 H165 M158 23 L165 29 L158 35");p.setAttribute("stroke","#42624d");p.setAttribute("fill","none");svg.append(p);
 const t=document.createElementNS(svg.namespaceURI,"text");t.setAttribute("x","85");t.setAttribute("y","16");t.setAttribute("text-anchor","middle");t.setAttribute("font-size","11");t.setAttribute("fill","currentColor");t.textContent=r.label;svg.append(t);row.append(svg,span(r.targetText,r.kind==="circonstancielle"?"#dfe9f4":"#cde5cf"));root.append(row);}
 return root;
}
