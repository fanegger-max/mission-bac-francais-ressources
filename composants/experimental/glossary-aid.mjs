// Resolve only explicit, validated IDs. No network or HTML injection.
export function resolveAid(index,entries,request,phase){
 if(!["before","after"].includes(phase))throw new Error("Invalid phase");
 if(!request||typeof request.id!=="string"||!["before","after","both"].includes(request.availability))throw new Error("Invalid request");
 if(request.availability!=="both"&&request.availability!==phase)return {status:"deferred"};
 const matches=index.entrees.filter(e=>e.id===request.id);
 if(matches.length!==1)return {status:matches.length?"ambiguous":"missing"};
 const meta=matches[0];
 if(meta.statut!=="valide")return {status:"unvalidated"};
 const found=entries.filter(e=>e.id===meta.id);
 if(found.length!==1)return {status:found.length?"ambiguous":"missing"};
 const e=found[0];
 if(e.statut!=="valide"||typeof e.definition_simple!=="string"||!e.definition_simple.trim())return {status:"unvalidated"};
 return {status:"available",id:e.id,mot:e.mot,definition:e.definition_simple,example:typeof e.exemple_courant==="string"?e.exemple_courant:null};
}
