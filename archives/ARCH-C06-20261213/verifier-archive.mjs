import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {resolve,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const directory=fileURLToPath(new URL('.',import.meta.url)),root=resolve(directory,'../..');
const sha=b=>createHash('sha256').update(b).digest('hex');
const blob=b=>createHash('sha1').update(Buffer.from(`blob ${b.length}\0`)).update(b).digest('hex');
const json=p=>JSON.parse(readFileSync(p,'utf8'));
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const source=process.argv.find(a=>a.startsWith('--source='))?.slice(9);
const put=(path,bytes)=>{const target=join(directory,path);mkdirSync(resolve(target,'..'),{recursive:true});if(existsSync(target))assert.deepEqual(readFileSync(target),bytes,'Refus de remplacer une archive différente');else writeFileSync(target,bytes);};
if(source){
 const read=p=>readFileSync(join(source,p)),rows=name=>json(join(source,name));
 const advanced=rows('advanced-change.json'),c062=rows('c062-changes.json');
 const specs=[{name:'enseignant-V55-advanced-corrige.html',baseline:'enseignant-V55.html',expected:advanced.corrected_sha256,original:advanced.original_sha256,changes:advanced.changes,support:'espace enseignant, prototype V55 local, MOD-GRAM-002/003',documentationCommit:'010dbf0ebe4aeaded24fcdd980679ab8673dc23b'},...c062.proofs.map(p=>({name:p.corrected_file,baseline:p.source,expected:p.corrected_sha256,original:p.original_sha256,changes:p.changes,support:p.name==='V6'?'moteur autonome V6, MOD-GRAM-001':'moteur autonome ergo, MOD-GRAM-001',documentationCommit:'e3b7b8d6a5eb48eb165bff5117a1736c0640a266'}))];
 assert.equal(specs.length,3);
 const artifacts=specs.map(spec=>{
  const bytes=read('sources/'+spec.name),baseline=read('sources/'+spec.baseline);
  assert.equal(sha(bytes),spec.expected);assert.equal(sha(baseline),spec.original);
  let reversed=bytes.toString('utf8');
  for(const change of [...spec.changes].reverse()){
   assert.equal(reversed.split(change.after).length-1,1,'Modification inverse unique');reversed=reversed.replace(change.after,change.before);
  }
  assert.deepEqual(Buffer.from(reversed),baseline,'Seules les corrections historiques annoncées diffèrent');
  put('html/'+spec.name,bytes);
  const text=bytes.toString('utf8');
  const references=[...text.matchAll(/(?:src|href)=["']([^"']+)["']/g)].map(m=>m[1]);
  const imports=[...text.matchAll(/(?:import[^;\n]*?from\s*|import\s*\()(["'])(.*?)\1/g)].map(m=>m[2]);
  return {file:'html/'+spec.name,sha256:sha(bytes),gitBlob:blob(bytes),bytes:bytes.length,support:spec.support,localSource:'exports/C05/sources/'+spec.name,baseline:{file:spec.baseline,sha256:sha(baseline),gitBlob:blob(baseline)},reverseChangesVerifiedByteExact:true,changes:spec.changes,documentationCommit:spec.documentationCommit,references,imports};
 });
 const names=['advanced-change.json','advanced-results.json','c062-changes.json','c062-results.json','c062-first-attempt.json','c062-before-feedback-selector-fix.json','summary.json','all-results.json','source-equivalence.json','remote-manifest.json','parite-results.json','c062-V6-mobile.png','c062-ergo-mobile.png'];
 const proofs=names.map(name=>{const bytes=read(name);put('preuves-originales/'+name,bytes);return {file:'preuves-originales/'+name,sha256:sha(bytes),bytes:bytes.length,source:'exports/C05/'+name};});
 const statuses=items=>items.reduce((r,x)=>(r[x.status]=(r[x.status]??0)+1,r),{});
 assert.deepEqual(statuses(rows('advanced-results.json')),{PASS:24});assert.deepEqual(statuses(rows('c062-results.json')),{PASS:36});
 const all=rows('all-results.json');assert.equal(all.length,280);assert.deepEqual(statuses(all),{PASS:255,FAIL:17,BLOQUE:8});
 const upstream=rows('upstream-references.json').find(r=>r.path==='js/experimental/socle/gram04-preview-v3.html');
 assert.equal(blob(Buffer.from(upstream.content)),upstream.sha);
 const ergoOriginal=read('sources/ergo-gram04-preview-v3.html').toString('utf8');
 assert.equal(ergoOriginal.replaceAll('\r\n','\n').trimEnd(),upstream.content.replaceAll('\r\n','\n').trimEnd());
 const arch=json(join(root,'pilotage/chantiers/ARCH.json'));
 const later=arch.tests.delimitation_rectification;
 const manifest={date:'2026-12-13',scope:'Archivage uniquement, aucun HTML reconstruit ou modifié',node:process.version,base:git('rev-parse','HEAD'),artifacts,proofs,historicalResults:{C05:{PASS:255,FAIL:17,BLOQUE:8,total:280},advanced:{PASS:24,affected:12,directRegressions:12},C062:{PASS:36,affected:4,directRegressions:32},replayedThisMission:false},ergoUpstream:{repo:'fanegger-max/mission-bac-francais-revisions',ref:'7d58232dd591fbe92b0ae628e32738c15a3109bd',path:upstream.path,blob:upstream.sha,localMaterializationBlob:blob(Buffer.from(ergoOriginal)),equalExceptLineEndingsAndFinalNewline:true},laterDelimitationCopies:later??null,reservations:['Les deux fichiers ultérieurs de rectification de délimitation ne font pas partie des trois HTML retrouvés. Ne pas leur attribuer les empreintes des copies C06.2 archivées.','Les résultats fonctionnels sont historiques et non rejoués dans cette mission.','Parité et intégration des deux supports non homologuées. Aucun test de compte, serveur ou progression.'],browserExecuted:false,protectedPathsChanged:false};
 writeFileSync(join(directory,'manifest.json'),JSON.stringify(manifest,null,2)+'\n');
 console.log(JSON.stringify({archivedHtml:artifacts.map(({file,sha256,bytes})=>({file,sha256,bytes})),archivedProofs:proofs.length,upstreamVerified:true,laterDelimitationCopies:later??null},null,2));
}else{
 const manifest=json(join(directory,'manifest.json'));
 for(const row of [...manifest.artifacts,...manifest.proofs]){const bytes=readFileSync(join(directory,row.file));assert.equal(bytes.length,row.bytes);assert.equal(sha(bytes),row.sha256,'Empreinte archive '+row.file);}
 assert.equal(git('diff','--name-only',manifest.base,'--','pilotage','corpus','variantes','modeles-pedagogiques','referentiels','glossaire','validation'),'','Fichiers partagés préservés');
 console.log(JSON.stringify({htmlVerified:manifest.artifacts.length,proofsVerified:manifest.proofs.length,protectedPathsUnchanged:true,browserExecuted:false,functionalTestsReplayed:false},null,2));
}
