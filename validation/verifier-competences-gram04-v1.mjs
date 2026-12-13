// PROTO-08.E : audit statique des associations explicites, sans création d'identifiants.
export function inspectCompetences(data,knownIds=null){
 if(data?.modele_id!=="phrase-complexe-04"||data.version!==4||!Array.isArray(data.series))throw Error("Format non pris en charge");
 const known=knownIds===null?null:new Set(knownIds),issues=[],counts={},series=[];
 for(const s of data.series){let total=0,mapped=0;for(const q of s.questions)for(const a of q.analyses)for(const r of a.rubric){total++;counts[r.id]=(counts[r.id]||0)+1;const ids=r.competenceIds,where=[s.id,q.id,a.clauseId,r.id];if(ids===undefined||Array.isArray(ids)&&!ids.length){issues.push({where,type:"absent"});continue}if(!Array.isArray(ids)||ids.some(x=>typeof x!=="string"||!x.trim())||new Set(ids).size!==ids.length){issues.push({where,type:"invalide"});continue}mapped++;if(known)for(const id of ids)if(!known.has(id))issues.push({where,type:"inconnu",id});}series.push({id:s.id,total,mapped});}
 return {status:issues.length?"bloque":known?"a_examiner":"bloque",registryChecked:known!==null,series,counts,issues,limits:["Association externe non inspectée","Pertinence pédagogique non vérifiée","Délimitation autonome hors rubric analyse"]};
}
