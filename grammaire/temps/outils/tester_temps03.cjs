const {chromium}=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const R=require('path').resolve(__dirname,'..')+'/';
const LOT=process.env.LOT||'03';const DON=JSON.parse(require('fs').readFileSync(R+`TEMPS-${LOT}-donnees.json`));const VALS=DON.valeurs;const MAX=DON.bareme;
(async()=>{
 const b=await chromium.launch({...(process.env.CHROME?{executablePath:process.env.CHROME}:{})});
 let echec=0;
 for(const sup of ['moteur','enseignant'])for(const serie of ['bleue','verte','violette'])for(const mode of ['juste','erreurs']){
  const p=await b.newPage({viewport:{width:390,height:844}});
  const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  let transmis=null;await p.exposeFunction('__fin',pts=>{transmis=pts});
  await p.addInitScript(()=>{window.MBFExercice={terminer:r=>window.__fin(r.points)}});
  await p.goto('file://'+R+`jumeaux/${sup}/TEMPS-${LOT}-${serie}.html`);
  const Q=await p.evaluate(()=>QUESTIONS);
  let attendu=0;
  for(let i=0;i<Q.length;i++){
   const q=Q[i];const err=mode==='erreurs'&&i%3===0;
   if(q.cibles){
    for(const k of q.verbes.flat())await p.click(`.tok[data-k="${k}"]`);await p.click('#valVerbes');
    let pts=1;
    for(const [n,c] of q.cibles.entries()){
     const faux=err&&n===0;
     if(c.demanderTemps){await p.click(`input[name=temps][value="${faux?(c.temps==='Imparfait'?'Présent':'Imparfait'):c.temps}"]`);await p.click('#valTemps');}
     if(!c.acceptees)pts+=faux?0:1;
     if(c.acceptees){const vals=c.acceptees[c.acceptees.length-1];for(const v of vals)await p.click(`input[name=valeur][value="${v}"]`);
      const pris=[];for(const g of vals){const o=c.indices.find(o=>o.role==='obligatoire'&&o.groups.includes(g));if(!pris.includes(o.id))pris.push(o.id);}
      for(const id of pris)await p.click(`input[name=indice][value="${id}"]`);await p.click('#valValeur');pts+=2+(c.noterTemps&&!faux?1:0);}
     await p.click('#cibleSuivante');
    }
    const a=q.interpretation.acceptees[q.interpretation.acceptees.length-1];for(const id of a)await p.click(`input[name=interp][value="${id}"]`);await p.click('#valInterp');pts+=1;
    const got=await p.evaluate(()=>etat.res[etat.i].points);attendu+=pts;
    if(got!==pts){echec++;console.log('  écart',sup,serie,i+1,got,pts);}
    await p.click('#suivante');continue;
   }
   const verbes=q.verbes.flat().concat(i%2?q.facultatifs:[]);
   if(err){ // première sélection fausse : il manque un verbe, puis affichage des verbes attendus
     await p.click(`.tok[data-k="${verbes[0]}"]`);
     if(verbes.length===1){const autre=q.tokens.findIndex((t,k)=>!verbes.includes(k)&&/\p{L}/u.test(t)&&t!=='\n');await p.click(`.tok[data-k="${autre}"]`);}
     await p.click('#valVerbes');await p.click('#revVerbes');
   } else {for(const k of verbes)await p.click(`.tok[data-k="${k}"]`);await p.click('#valVerbes');}
   if(q.temps)await p.click(`input[name=temps][value="${q.temps}"]`);
   let vals=err?VALS.filter(v=>!q.acceptees.flat().includes(v)).slice(0,1):q.acceptees[q.acceptees.length-1];
   // toutes les valeurs acceptées (deux lectures) : l’erreur porte sur les indices (un indice incorrect seul)
   const sansFaux=err&&!vals.length;if(sansFaux)vals=q.acceptees[0];
   for(const v of vals)await p.click(`input[name=valeur][value="${v}"]`);
   const groupes=err?q.acceptees[0]:vals;
   const ind=q.indices.filter(o=>o.role==='obligatoire'&&o.groups.some(g=>groupes.includes(g)));
   const pris=[];for(const g of groupes){const o=ind.find(o=>o.groups.includes(g));if(o&&!pris.includes(o.id))pris.push(o.id);}
   if(sansFaux)pris.splice(0,pris.length,q.indices.find(o=>o.role==='incorrect').id);
   for(const id of pris)await p.click(`input[name=indice][value="${id}"]`);
   if(q.interpretation){const a=q.interpretation.acceptees[q.interpretation.acceptees.length-1];for(const id of a)await p.click(`input[name=interp][value="${id}"]`);}
   await p.click('#valAnalyse');
   const pts=await p.evaluate(()=>etat.res[etat.i].points);
   const maxQ=3+(q.temps?1:0)+(q.interpretation?1:0);attendu+=err?(1+(q.temps?1:0)+(q.interpretation?1:0)):maxQ;
   if(!err&&pts!==maxQ){echec++;console.log('  question non maximale',sup,serie,i+1,pts);}
   await p.click('#suivante');
  }
  const affiche=await p.textContent('#app .neutre b');
  const ok=errs.length===0&&affiche===`${transmis} / ${MAX[serie]}`&&transmis===attendu&&(mode==='erreurs'||transmis===MAX[serie]);
  if(!ok)echec++;
  console.log(ok?'OK ':'KO ',sup.padEnd(10),serie.padEnd(8),mode.padEnd(7),'affiché',affiche,'transmis',transmis,'attendu',attendu,'erreurs JS',errs.length,errs.slice(0,2).join(' | '));
  if(sup==='moteur'&&serie==='violette'&&mode==='juste')
  await p.close();
 }
 // capture d'une question corrigée et aperçu global
 const p=await b.newPage({viewport:{width:390,height:844}});const e2=[];p.on('pageerror',e=>e2.push(e.message));
 await p.goto('file://'+R+`TEMPS-${LOT}-apercu.html`);await p.waitForTimeout(800);
 const n=await p.locator('iframe').count();
 console.log('aperçu : cadres',n,'erreurs JS',e2.length);
 await b.close();process.exit(echec?1:0);
})();
