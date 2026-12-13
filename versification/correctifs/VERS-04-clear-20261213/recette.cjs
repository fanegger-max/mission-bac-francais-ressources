'use strict';
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]);
const profileModule=path.resolve(process.argv[3]);
const safe=require(profileModule);
const {chromium}=require(path.join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
const output=path.join(root,'versification/correctifs/VERS-04-clear-20261213');
const originalDirectory=path.join(root,'versification/archives/VERS-INT-01-20261213/prototypes');
const specs=[['bleue','versification-04B-bleue.html'],['verte','versification-04B-verte-audit-v3.html'],['violette','versification-04B-violette.html']];
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const files=new Map(),report={lot:'VERS-04-clear',date:'2026-12-13',node:process.version,browser:'Microsoft Edge isolé, INFRA-TEST-NAV-01',profileModuleSha256:sha(fs.readFileSync(profileModule)),diagnostics:[],copies:[],series:[],networkBlocked:0,pageErrors:[]};
for(const [level,file]of specs)files.set('/original/'+level,fs.readFileSync(path.join(originalDirectory,file)));
const server=http.createServer((req,res)=>{const bytes=files.get(req.url);res.writeHead(bytes?200:404,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(bytes||'');});
async function selectAnswer(page,{wrongKind=false}={}){
 const q=await page.evaluate(()=>data[tab][i]);
 for(let row=0;row<2;row++)for(let k=q[row+2].length-q[4];k<q[row+2].length;k++)await page.locator('.sounds').nth(row).locator('button').nth(k).click();
 const kinds=['','pauvre','suffisante','riche'];const correct=kinds[Math.min(q[4],3)],answer=wrongKind?['pauvre','suffisante','riche'].find(x=>x!==correct):correct;
 await page.getByRole('button',{name:answer,exact:true}).click();
 await page.getByRole('button',{name:'Vérifier',exact:true}).click();
 const feedback=await page.locator('#feedback').innerText();assert.ok(feedback.includes((wrongKind?'1':'2')+'/2 points'));
 return feedback;
}
let edge,browser,context;
(async()=>{
 fs.mkdirSync(output,{recursive:true});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const origin='http://127.0.0.1:'+server.address().port;
 try{
  edge=await safe.launchIsolatedEdge({label:'vers04',extraArgs:['--headless=new','--disable-gpu']});
  assert.ok(safe.assertNotSynced(edge.profile));
  browser=await chromium.connectOverCDP('http://127.0.0.1:'+edge.port,{noDefaults:true});
  context=browser.contexts()[0];await context.route('**/*',route=>{if(route.request().url().startsWith(origin+'/'))return route.continue();report.networkBlocked++;return route.abort();});
  const page=context.pages()[0]||await context.newPage();page.on('pageerror',error=>report.pageErrors.push(error.message));
  // Reproduire uniquement le défaut affecté, une fois dans chacun des trois originaux.
  for(const [level,file]of specs){
   await page.goto(origin+'/original/'+level);await selectAnswer(page);
   const before=await page.evaluate(()=>({index:i,locked,text:app.innerText,documentClearNative:/\[native code\]/.test(String(document.clear)),globalClearCustom:String(window.clear).includes('chosen')}));
   await page.getByRole('button',{name:'Question suivante',exact:true}).click();
   const after=await page.evaluate(()=>({index:i,locked,text:app.innerText}));
   assert.equal(before.index,0);assert.equal(after.index,1);assert.equal(after.locked,true);assert.match(after.text,/Question 1\/4/);assert.ok(before.documentClearNative&&before.globalClearCustom);
   report.diagnostics.push({level,file,before,after,confirmed:true,interpretation:'Le gestionnaire HTML résout document.clear natif avant la fonction globale ; i avance mais le rendu et le verrou ne sont pas réinitialisés.'});
  }
  assert.equal(report.diagnostics.length,3);
  for(const [level,file]of specs){
   const original=fs.readFileSync(path.join(originalDirectory,file));const text=original.toString('utf8');
   assert.equal((text.match(/\bclear\(\)/g)||[]).length,3);assert.ok(!text.includes('resetRhymeQuestion'));
   const corrected=Buffer.from(text.replace(/\bclear\(\)/g,'resetRhymeQuestion()'));
   assert.deepEqual(Buffer.from(corrected.toString('utf8').replaceAll('resetRhymeQuestion()','clear()')),original);
   const name=file.replace('.html','-clear-corrige.html');const destination=path.join(output,name);if(fs.existsSync(destination))assert.deepEqual(fs.readFileSync(destination),corrected,'Copie existante différente');else fs.writeFileSync(destination,corrected);files.set('/corrected/'+level,corrected);
   report.copies.push({level,original:'versification/archives/VERS-INT-01-20261213/prototypes/'+file,corrected:name,originalSha256:sha(original),correctedSha256:sha(corrected),replacements:3,reverseByteIdentical:true});
  }
  for(const [level,file]of specs){
   await page.goto(origin+'/corrected/'+level);
   for(const [side,support]of ['moteur','enseignant'].entries()){
    await page.locator('#tabs button').nth(side).click();
    assert.match(await page.locator('#app').innerText(),/Question 1\/4 · Score 0\/8/);
    // Même transition après score partiel, puis remise à zéro via le bouton de support existant.
    await selectAnswer(page,{wrongKind:true});await page.getByRole('button',{name:'Question suivante',exact:true}).click();
    assert.match(await page.locator('#app').innerText(),/Question 2\/4 · Score 1\/8/);
    assert.equal(await page.evaluate(()=>locked),false);
    await page.locator('#tabs button').nth(side).click();
    assert.match(await page.locator('#app').innerText(),/Question 1\/4 · Score 0\/8/);
    const steps=[];
    for(let question=0;question<4;question++){
     const state=await page.evaluate(()=>({index:i,locked,chosen:chosen.map(s=>s.size),kind}));
     assert.deepEqual(state,{index:question,locked:false,chosen:[0,0],kind:''});
     const feedback=await selectAnswer(page);assert.equal(await page.evaluate(()=>locked),true);
     await page.getByRole('button',{name:question===3?'Voir le bilan':'Question suivante',exact:true}).click();
     if(question<3)assert.match(await page.locator('#app').innerText(),new RegExp('Question '+(question+2)+'/4'));
     steps.push({question:question+1,points:'2/2',feedback,transition:'PASS'});
    }
    assert.equal((await page.locator('#app h2').innerText()).trim(),'Bilan : 8/8');
    await page.getByRole('button',{name:'Recommencer',exact:true}).click();
    const restarted=await page.evaluate(()=>({side:tab,index:i,score,locked,chosen:chosen.map(s=>s.size),kind}));
    assert.deepEqual(restarted,{side,index:0,score:0,locked:false,chosen:[0,0],kind:''});
    report.series.push({level,support,questions:4,score:'8/8',partialTransition:'1/2 puis Q2 débloquée',restart:'PASS',steps,status:'PASS'});
   }
  }
  assert.equal(report.series.length,6);assert.deepEqual(report.pageErrors,[]);
  report.profileIsolation=safe.inspectProfile(edge.profile);assert.equal(report.profileIsolation.isole,true);
  for(const copy of report.copies){assert.equal(sha(fs.readFileSync(path.join(root,copy.original))),copy.originalSha256);assert.equal(sha(fs.readFileSync(path.join(output,copy.corrected))),copy.correctedSha256);}
  report.status='PASS';
 }catch(error){report.status='FAIL';report.error=String(error);process.exitCode=1;}
 finally{
  if(browser)try{await browser.close();}catch{}
  if(edge){const profile=edge.profile;report.profileRemoved=edge.close()&&!fs.existsSync(profile);if(!report.profileRemoved){report.status='FAIL';process.exitCode=1;}}
  await new Promise(resolve=>server.close(resolve));
  fs.writeFileSync(path.join(output,'resultats.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({status:report.status,diagnostics:report.diagnostics.length,correctedCopies:report.copies.length,completeSeries:report.series.length,questions:report.series.reduce((n,s)=>n+s.questions,0),profileIsolation:report.profileIsolation,profileRemoved:report.profileRemoved,pageErrors:report.pageErrors,error:report.error},null,2));
 }
})();
