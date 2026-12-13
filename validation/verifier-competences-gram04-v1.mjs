// PROTO-08.E : audit statique des associations explicites, sans création d'identifiants.
export function inspectCompetences(data,knownIds=null){
 if(data?.modele_id!=="phrase-complexe-04"||data.version!==4||!Array.isArray(data.series))throw Error("Format non pris en charge");
 const issues=[],counts=Object.create(null),series=[],obj=x=>x!==null&&typeof x==="object"&&!Array.isArray(x),validId=x=>typeof x==="string"&&x.trim().length>0;
 const registryValid=knownIds===null||((Array.isArray(knownIds)||knownIds instanceof Set)&&[...knownIds].length>0&&[...knownIds].every(validId));
 const known=registryValid&&knownIds!==null?new Set(knownIds):null;
 if(!registryValid)issues.push({where:["registry"],type:"registre_invalide"});
 const rows=(v,where)=>{if(!Array.isArray(v)||!v.length){issues.push({where,type:"structure_invalide"});return []}return v.filter((x,i)=>{if(obj(x))return true;issues.push({where:[...where,i],type:"structure_invalide"});return false})};
 const seen=new Set();
 for(const s of rows(data.series,["series"])){if(!validId(s.id)||seen.has(s.id))issues.push({where:[s.id],type:"structure_invalide"});seen.add(s.id);let total=0,mapped=0;for(const q of rows(s.questions,[s.id,"questions"]))for(const a of rows(q.analyses,[s.id,q.id,"analyses"]))for(const r of rows(a.rubric,[s.id,q.id,a.clauseId,"rubric"])){total++;if(!validId(r.id))issues.push({where:[s.id,q.id,a.clauseId],type:"structure_invalide"});counts[r.id]=(counts[r.id]||0)+1;const ids=r.competenceIds,where=[s.id,q.id,a.clauseId,r.id];if(ids===undefined||Array.isArray(ids)&&!ids.length){issues.push({where,type:"absent"});continue}if(!Array.isArray(ids)||ids.some(x=>typeof x!=="string"||!x.trim())||new Set(ids).size!==ids.length){issues.push({where,type:"invalide"});continue}mapped++;if(known)for(const id of ids)if(!known.has(id))issues.push({where,type:"inconnu",id});}if(!total)issues.push({where:[s.id],type:"structure_invalide"});series.push({id:s.id,total,mapped});}
 for(const id of ["bleue","verte","violette"])if(!seen.has(id))issues.push({where:[id],type:"structure_invalide"});for(const id of seen)if(!["bleue","verte","violette"].includes(id))issues.push({where:[id],type:"structure_invalide"});
 return {status:issues.length?"bloque":known?"a_examiner":"bloque",registryChecked:known!==null,series,counts,issues,limits:["Association externe non inspectée","Pertinence pédagogique non vérifiée","Délimitation autonome hors rubric analyse"]};
}
