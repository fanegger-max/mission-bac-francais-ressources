import {readFileSync,writeFileSync,mkdirSync,mkdtempSync,rmSync} from 'node:fs';
import {execFileSync,spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {inflateRawSync} from 'node:zlib';
import {tmpdir} from 'node:os';
import {resolve,join,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

const root=resolve(fileURLToPath(new URL('../..',import.meta.url)));
const annex=join(root,'documentation/PROTO-09-node/annexes-originales');
const candidate=process.argv.includes('--candidate');
const output=join(root,'documentation/PROTO-09-node',candidate?'resultats-candidat':'resultats');
const base='5982dd3f0f9887f76109e69e90a726bb5066715d',historical='1774fad3b7d5762bc5a797c33734b80b1fb5804e';
const git=(...args)=>execFileSync('git',args,{cwd:root,maxBuffer:16*1024*1024});
const blob=(ref,path)=>git('show',ref+':'+path);
const currentBlob=path=>candidate?Buffer.from(readFileSync(join(root,path),'utf8').replaceAll('\r\n','\n')):blob(base,path);
const hash=(buffer,algorithm='sha256')=>createHash(algorithm).update(buffer).digest('hex');
const json=(name,value)=>writeFileSync(join(output,name),JSON.stringify(value,null,2)+'\n');
const put=(dir,path,content)=>{const destination=join(dir,path);mkdirSync(resolve(destination,'..'),{recursive:true});writeFileSync(destination,content);};
const sources=['validation/verifier-structure-gram04-v1.mjs','validation/verifier-corpus-v1.mjs','validation/verifier-jumeaux-gram04-v1.mjs','validation/verifier-competences-gram04-v1.mjs','validation/tests-verificateurs-proto08-v1.mjs','variantes/moteur/gram-04-donnees-communes-v4.json','modeles-pedagogiques/grammaire/MOD-GRAM-001.json','corpus/index.json'];
const sourceManifest=(ref,current=false)=>sources.map(path=>{const bytes=current?currentBlob(path):blob(ref,path);return {path,gitBlob:hash(Buffer.concat([Buffer.from(`blob ${bytes.length}\0`),bytes]),'sha1'),sha256:hash(bytes),bytes:bytes.length};});
const parseMutations=()=>{
 const text=readFileSync(join(annex,'CL-02-annexe-mutation.py'),'utf8');
 const string='("(?:[^"\\\\]|\\\\.)*")';
 const re=new RegExp('^\\('+string+','+string+','+string+','+string+'\\),?$','gm');
 const mutations=[...text.matchAll(re)].map((m,i)=>({id:'M'+String(i+1).padStart(2,'0'),file:JSON.parse(m[1]),old:JSON.parse(m[2]),replacement:JSON.parse(m[3]),description:JSON.parse(m[4])}));
 assert.equal(mutations.length,74,'Les 74 mutations originales doivent être retrouvées sans exécuter le Python historique');
 return mutations;
};
const count=(s,needle)=>s.split(needle).length-1;

function currentMutation(m){
 const src=currentBlob('validation/'+m.file).toString('utf8');
 const n=count(src,m.old);
 if(n===1)return {...m,adaptation:'extrait historique identique'};
 const byDescription={
  'compteur de comparaisons faux':['a.length*(b.length+excluded.length)+a.length*(a.length-1)/2','0'],
  'kind exclu du profil':['[a.kind,r.id,r.weight,Array.isArray(r.competenceIds)?[...r.competenceIds].sort():null]','[r.id,r.weight,Array.isArray(r.competenceIds)?[...r.competenceIds].sort():null]'],
  'r.id exclu du profil':['[a.kind,r.id,r.weight,Array.isArray(r.competenceIds)?[...r.competenceIds].sort():null]','[a.kind,r.weight,Array.isArray(r.competenceIds)?[...r.competenceIds].sort():null]'],
  'poids exclu du profil':['[a.kind,r.id,r.weight,Array.isArray(r.competenceIds)?[...r.competenceIds].sort():null]','[a.kind,r.id,Array.isArray(r.competenceIds)?[...r.competenceIds].sort():null]'],
 };
 const adapted=byDescription[m.description];
 if(!adapted)return {...m,adaptation:'NON_ADAPTE',matches:n};
 assert.equal(count(src,adapted[0]),1,m.id+' ancrage adapté unique');
 return {...m,old:adapted[0],replacement:adapted[1],adaptation:'expression actualisée, même panne sémantique'};
}
const execute=(cwd,path,args=[])=>{
 const p=spawnSync(process.execPath,[path,...args],{cwd,encoding:'utf8',timeout:30000,maxBuffer:16*1024*1024});
 let results;try{results=JSON.parse(p.stdout);}catch{}
 return {exitCode:p.status,signal:p.signal,error:p.error?.message??null,results,stderr:p.stderr??'',stdout:results?undefined:p.stdout};
};
const suiteSummary=r=>({exitCode:r.exitCode,total:r.results?.length??null,passed:r.results?.filter(x=>x.ok).length??null,failed:r.results?.filter(x=>!x.ok).map(x=>x.id??x.name)??null,error:r.error,stderr:r.stderr});
function materialize(dir,ref,extra=false){
 for(const path of sources)put(dir,path,extra?currentBlob(path):blob(ref,path));
 put(dir,'validation/tests-complementaires-cl02.mjs',readFileSync(join(annex,'tests-complementaires-cl02.mjs')));
 if(extra){
  put(dir,'validation/proto-node/contre-epreuves.mjs',readFileSync(join(root,'validation/proto-node/contre-epreuves.mjs')));
 }
}
function runMutation(dir,m,extended){
 const path='validation/'+m.file,original=readFileSync(join(dir,path),'utf8');
 if(m.adaptation==='NON_ADAPTE')return {...m,status:'non_adapte'};
 assert.equal(count(original,m.old),1,m.id+' : remplacement doit être unique');
 put(dir,path,original.replace(m.old,m.replacement));
 try{
  const syntax=spawnSync(process.execPath,['--check',path],{cwd:dir,encoding:'utf8',timeout:10000});
  if(syntax.status!==0)return {...m,status:'invalide_syntaxe',stderr:syntax.stderr};
  const official=execute(dir,'validation/tests-verificateurs-proto08-v1.mjs');
  const counter=extended?execute(dir,'validation/proto-node/contre-epreuves.mjs'):null;
  if(official.error||counter?.error)return {...m,status:'erreur_harnais',official:suiteSummary(official),counter:counter&&suiteSummary(counter)};
  const killedOfficial=official.exitCode!==0,killedCounter=counter?.exitCode!==0;
  return {...m,status:killedOfficial||extended&&killedCounter?'detecte':'survivant',official:suiteSummary(official),counter:counter&&suiteSummary(counter)};
 }finally{put(dir,path,original);}
}
function crc32(bytes){let c=0xffffffff;for(const b of bytes){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;}
function checkZip(path){
 const zip=readFileSync(path),rows=[];
 let end=zip.length-22;while(end>=Math.max(0,zip.length-65557)&&zip.readUInt32LE(end)!==0x06054b50)end--;
 assert.ok(end>=0,'Fin ZIP trouvée');assert.equal(zip.readUInt16LE(end+4),0);assert.equal(zip.readUInt16LE(end+6),0);
 const entries=zip.readUInt16LE(end+10);let offset=zip.readUInt32LE(end+16);
 for(let i=0;i<entries;i++){
  assert.equal(zip.readUInt32LE(offset),0x02014b50);
  const flags=zip.readUInt16LE(offset+8),method=zip.readUInt16LE(offset+10),crc=zip.readUInt32LE(offset+16),size=zip.readUInt32LE(offset+20),uncompressed=zip.readUInt32LE(offset+24),nameLength=zip.readUInt16LE(offset+28),extra=zip.readUInt16LE(offset+30),comment=zip.readUInt16LE(offset+32),local=zip.readUInt32LE(offset+42);
  assert.equal(flags&1,0,'ZIP non chiffré');assert.ok(uncompressed<=1000000);
  const name=zip.subarray(offset+46,offset+46+nameLength).toString('utf8');
  assert.ok(!/[\\/]/.test(name)&&!name.includes('..'),'Nom ZIP simple');
  assert.equal(zip.readUInt32LE(local),0x04034b50);
  const localNameLength=zip.readUInt16LE(local+26),localExtra=zip.readUInt16LE(local+28);
  assert.equal(zip.subarray(local+30,local+30+localNameLength).toString('utf8'),name);
  const begin=local+30+localNameLength+localExtra,compressed=zip.subarray(begin,begin+size);
  const bytes=method===8?inflateRawSync(compressed):method===0?compressed:null;
  assert.ok(bytes,'Compression ZIP supportée');assert.equal(bytes.length,uncompressed);assert.equal(crc32(bytes),crc);
  assert.deepEqual(readFileSync(join(annex,name)),bytes,'Original extrait identique octet pour octet');
  rows.push({name,bytes:bytes.length,crc32:crc.toString(16).padStart(8,'0'),sha256:hash(bytes)});offset+=46+nameLength+extra+comment;
 }
 assert.equal(rows.length,5);assert.equal(offset,end,'Répertoire central entièrement parcouru');
 return {archive:'files.zip',bytes:zip.length,sha256:hash(zip),entryCount:rows.length,crcAndBytesVerified:true,files:rows};
}

const mutations=parseMutations();
if(process.argv.includes('--inventory')){
 console.log(JSON.stringify(mutations.map(currentMutation).filter(m=>m.adaptation!=='extrait historique identique'),null,2));
}else{
 mkdirSync(output,{recursive:true});
 const temporary=mkdtempSync(join(tmpdir(),'mbf-proto-node-')),historyDir=join(temporary,'historique'),currentDir=join(temporary,'courant');
 const report={date:'2026-12-13',node:process.version,v8:process.versions.v8,platform:process.platform,arch:process.arch,base,historical,candidate,annexes:checkZip(process.argv.find(x=>x.startsWith('--zip='))?.slice(6)??'C:/Users/fanny/Downloads/files.zip'),sources:{historical:sourceManifest(historical),current:sourceManifest(base,true)}};
 try{
  materialize(historyDir,historical);materialize(currentDir,base,true);
  for(const [label,dir] of [['historical',historyDir],['current',currentDir]]){
   const official=execute(dir,'validation/tests-verificateurs-proto08-v1.mjs');
   const probes=execute(dir,'validation/tests-complementaires-cl02.mjs',['--json']);
   assert.ok(official.results&&probes.results,label+' JSON de recette');
   json(label+'-officielle.json',official);json(label+'-40-sondes.json',probes);
   report[label]={official:suiteSummary(official),probes:suiteSummary(probes)};
   console.log(label,JSON.stringify(report[label]));
  }
  const counters=execute(currentDir,'validation/proto-node/contre-epreuves.mjs');
  json('current-contre-epreuves.json',counters);report.current.counter=suiteSummary(counters);
  assert.equal(report.current.official.passed,69,'Les 69 contrôles initiaux doivent rester verts avant mutation');
  assert.equal(counters.exitCode,0,'Aucune mutation mesurée avec une suite témoin déjà rouge');
  const historicalMutations=[],currentMutations=[];
  for(const [i,m] of mutations.entries()){
   historicalMutations.push(runMutation(historyDir,m,false));
   currentMutations.push(runMutation(currentDir,currentMutation(m),true));
   if((i+1)%10===0)console.log('Mutations exécutées',i+1,'/ 74, historique et courant');
  }
  json('historical-74-mutations.json',historicalMutations);json('current-74-mutations.json',currentMutations);
  const summarize=rows=>({total:rows.length,detected:rows.filter(m=>m.status==='detecte').length,survivors:rows.filter(m=>m.status==='survivant').map(m=>({id:m.id,description:m.description})),invalid:rows.filter(m=>!['detecte','survivant'].includes(m.status)),detectedByOfficial:rows.filter(m=>m.official?.exitCode!==0&&m.official).length});
  report.historical.mutations=summarize(historicalMutations);report.current.mutations=summarize(currentMutations);
  report.testHarness={counterSha256:hash(readFileSync(join(root,'validation/proto-node/contre-epreuves.mjs'))),runnerSha256:hash(readFileSync(fileURLToPath(import.meta.url)))};
  const legacy=JSON.parse(readFileSync(join(annex,'CL-02-annexe-mutation-resultats.json'),'utf8'));
  report.historical.archivedResultsAgreement=legacy.length===historicalMutations.length&&legacy.every((m,i)=>m[0]===historicalMutations[i].file&&m[1]===historicalMutations[i].description&&m[2]===(historicalMutations[i].status==='detecte'?'TUÉ':'SURVIVANT'));
  json('bilan.json',report);console.log(JSON.stringify(report.current.mutations,null,2));
  assert.equal(report.current.official.passed,69);assert.equal(report.current.counter.failed.length,0);
  assert.equal(report.historical.archivedResultsAgreement,true,'Reproduction historique distincte et conforme au résultat original');
 }finally{
  assert.ok(resolve(temporary).startsWith(resolve(tmpdir())+sep));
  rmSync(temporary,{recursive:true,force:true});
 }
}
