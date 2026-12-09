// Experimental structured syntax diagram; token offsets are half-open.
export function buildDiagram(tokens, clauses) {
 if(!Array.isArray(tokens)||!tokens.every(t=>typeof t==="string")||!Array.isArray(clauses)) throw new TypeError("Invalid input");
 const ids=new Set();
 const nodes=clauses.map(c=>{
 if(typeof c.id!=="string"||!c.id||ids.has(c.id)||typeof c.label!=="string"||!Number.isInteger(c.start)||!Number.isInteger(c.end)||c.start<0||c.end>tokens.length||c.start>=c.end)throw new Error("Invalid clause");
 ids.add(c.id);return {...c,children:[]};
 }).sort((a,b)=>a.start-b.start||b.end-a.end);
 const root={id:"root",start:0,end:tokens.length,children:[]}, stack=[root];
 for(const n of nodes){
 while(stack.length>1&&n.start>=stack.at(-1).end)stack.pop();
 const p=stack.at(-1);
 if(n.end>p.end||(p!==root&&n.start===p.start&&n.end===p.end))throw new Error("Crossing or identical spans");
 p.children.push(n);stack.push(n);
 }
 function parts(n){let cursor=n.start;const out=[];for(const child of n.children){if(cursor<child.start)out.push({kind:"text",tokens:tokens.slice(cursor,child.start)});out.push({kind:"clause",id:child.id,label:child.label,parts:parts(child)});cursor=child.end;}if(cursor<n.end)out.push({kind:"text",tokens:tokens.slice(cursor,n.end)});return out;}
 return parts(root);
}
export function renderDiagram(document,parts){
 const root=document.createElement("div");root.className="mbf-syntax-diagram";
 function append(host,items,depth){for(const p of items){if(p.kind==="text"){host.append(document.createTextNode(p.tokens.join(" ")+" "));}else{const box=document.createElement("div");box.className="mbf-syntax-clause";box.dataset.depth=String(depth%3);const label=document.createElement("small");label.textContent=p.label;box.append(label);append(box,p.parts,depth+1);host.append(box);}}}
 append(root,parts,0);return root;
}
