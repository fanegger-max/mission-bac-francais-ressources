export function evaluateJustification({policy,options,selected,groups=[]}) {
 const policies=['exacte','souple','couverture'];
 if(!policies.includes(policy)||!Array.isArray(options)||!Array.isArray(selected)||!Array.isArray(groups)) throw Error('Configuration invalide');
 const roles=['obligatoire','facultatif','non_pertinent','incorrect'];
 const ids=options.map(o=>o.id);
 if(ids.some(id=>typeof id!=='string'||!id)||new Set(ids).size!==ids.length||options.some(o=>!roles.includes(o.role))) throw Error('Indices invalides');
 if(new Set(selected).size!==selected.length||selected.some(id=>!ids.includes(id))) throw Error('Sélection invalide');
 if(policy==='couverture'&&(!groups.length||new Set(groups).size!==groups.length||groups.some(g=>!options.some(o=>o.role==='obligatoire'&&Array.isArray(o.groups)&&o.groups.includes(g))))) throw Error('Couverture invalide');
 if(policy!=='couverture'&&!options.some(o=>o.role==='obligatoire')) throw Error('Aucun indice obligatoire');
 const chosen=new Set(selected);
 const forbidden=options.filter(o=>chosen.has(o.id)&&(o.role==='incorrect'||o.role==='non_pertinent'||(policy==='exacte'&&o.role==='facultatif'))).map(o=>o.id);
 const missing=policy==='couverture'?groups.filter(g=>!options.some(o=>chosen.has(o.id)&&o.role==='obligatoire'&&o.groups?.includes(g))):options.filter(o=>o.role==='obligatoire'&&!chosen.has(o.id)).map(o=>o.id);
 const ok=missing.length===0&&forbidden.length===0;
 return {ok,score:Number(ok),max:1,missing,forbidden,details:options.map(o=>({id:o.id,role:o.role,selected:chosen.has(o.id),explanation:o.explanation??null}))};
}
