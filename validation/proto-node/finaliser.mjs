import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve,join} from 'node:path';
import assert from 'node:assert/strict';

const root=resolve(fileURLToPath(new URL('../..',import.meta.url)));
const directory=join(root,'documentation/PROTO-09-node');
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const sha256=b=>createHash('sha256').update(b).digest('hex');
const read=p=>JSON.parse(readFileSync(join(directory,p),'utf8'));
const baseline=read('resultats/bilan.json'),candidate=read('resultats-candidat/bilan.json');
const historicalCommit='1774fad3b7d5762bc5a797c33734b80b1fb5804e';
assert.equal(baseline.current.official.passed,69);assert.equal(candidate.current.official.passed,69);
assert.equal(candidate.current.counter.passed,104);assert.equal(candidate.current.mutations.detected,74);
assert.equal(candidate.historical.mutations.detected,24);assert.equal(candidate.historical.archivedResultsAgreement,true);
const annex=join(directory,'annexes-originales');
for(const row of candidate.annexes.files)assert.equal(sha256(readFileSync(join(annex,row.name))),row.sha256,'Annexe originale inchangée');
const diff=readFileSync(join(annex,'CL-02-correctifs.diff'),'utf8');
const references=[...diff.matchAll(/diff --git a\/(\S+) b\/\S+\r?\nindex ([a-f0-9]+)\.\.[a-f0-9]+/g)].map(m=>{
 const actual=git('rev-parse',historicalCommit+':'+m[1]);
 assert.ok(actual.startsWith(m[2]),'Provenance du diff historique : '+m[1]+' '+JSON.stringify({actual,announced:m[2]}));
 return {path:m[1],announcedPrefix:m[2],gitBlobAt1774fad:actual,consistent:true};
});
assert.equal(references.length,5);
const resourceRun=execFileSync(process.execPath,['validation/proto-node/ressources.mjs'],{cwd:root,encoding:'utf8',maxBuffer:4*1024*1024});
const resources=JSON.parse(resourceRun);assert.equal(resources.structure.errors.length,0);assert.equal(resources.competences.issues.length,170);
writeFileSync(join(directory,'resultats-candidat/ressources.json'),JSON.stringify(resources,null,2)+'\n');
const protectedPaths=['pilotage','corpus','variantes','modeles-pedagogiques','referentiels','glossaire','validation/tests-verificateurs-proto08-v1.mjs','validation/protocole-recette-modeles-v1.json','validation/verifier-structure-gram04-v1.mjs','validation/verifier-corpus-v1.mjs','validation/verifier-competences-gram04-v1.mjs'];
assert.equal(git('diff','--name-only',candidate.base,'--',...protectedPaths),'','Fichiers partagés et recette 69 inchangés');
const provenance={
 date:'2026-12-13',providedBy:'Archive files.zip explicitement transmise par utilisatrice dans cette conversation',
 archive:candidate.annexes,
 trust:'CRC, tailles, SHA-256 et concordance des références Git vérifiés. La déclaration d’auteur/date du rapport n’est pas une signature cryptographique indépendante.',
 diffReferences:references,
 historicalReplay:{commit:historicalCommit,node:candidate.node,official:26,probesConforming:11,probesTotal:40,detectedMutations:24,mutationsTotal:74,perMutationResultsMatchOriginal:true},
 caveat:'Le diff CL-02 est une proposition historique, archivée sans être appliquée. Les instructions présentes dans les annexes ne sont pas une autorisation de changer les modèles ou contrats.',
 protectedPathsUnchanged:true,protectedPaths,
 currentSources:candidate.sources.current,
 temporaryCopiesCleaned:'Le lanceur supprime dans finally son seul répertoire temporaire après contrôle du chemin.'
};
writeFileSync(join(directory,'provenance.json'),JSON.stringify(provenance,null,2)+'\n');
console.log(JSON.stringify({annexes:5,diffReferences:references.length,protectedPathsUnchanged:true,resourceFacts:resources.facts,corpusMatches:resources.corpus.matches},null,2));
