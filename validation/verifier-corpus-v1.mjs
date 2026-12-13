// PROTO-08.C — comparaison statique en lecture seule. Aucun arbitrage automatique.
export function inspectCorpus(candidates,index){
 const normalize=s=>s.normalize("NFKC").replace(/[\u00ad\u200b\u2060\ufeff]/gu,"").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
 const prepare=(rows,label)=>{if(!Array.isArray(rows)||!rows.length)throw Error(label+": liste vide ou absente");const ids=new Set();return rows.map(r=>{if(typeof r?.id!=="string"||!r.id.trim()||ids.has(r.id)||typeof r.texte!=="string"||!normalize(r.texte))throw Error(label+": entrée invalide ou identifiant répété");ids.add(r.id);return {...r,key:normalize(r.texte)}})};
 const a=prepare(candidates,"candidats"),b=prepare(index?.entrees,"index"),matches=[];
 const exclusions=index.exclusions===undefined?[]:index.exclusions;if(!Array.isArray(exclusions))throw Error("exclusions invalides");
 const excluded=exclusions.length?prepare(exclusions.map((r,i)=>({...r,id:"exclusion-"+(i+1)})),"exclusions"):[];
 const compare=(x,y,scope)=>{const exact=x.key===y.key;const inclusion=!exact&&((" "+x.key+" ").includes(" "+y.key+" ")||(" "+y.key+" ").includes(" "+x.key+" "));if(exact||inclusion)matches.push({scope,type:exact?"exact":"inclusion",candidate:x.id,other:y.id,otherUsages:y.usages??null,decision:"a_examiner",...(scope==="exclusion"?{motif:y.motif??null,competence_id:y.competence_id??null,usage_historique:y.usage_historique??null}:{})})};
 for(let j=0;j<a.length;j++){for(let k=j+1;k<a.length;k++)compare(a[j],a[k],"interne");for(const y of b)compare(a[j],y,"index");for(const y of excluded)compare(a[j],y,"exclusion")}
 return {candidates:a.length,index:b.length,coverage:index.couverture??null,limits:["Absence de correspondance ne garantit pas originalité ni exhaustivité du corpus","Quasi-doublons sémantiques non contrôlés"],exclusions:excluded.length,comparisons:a.length*(b.length+excluded.length)+a.length*(a.length-1)/2,matches};
}
