import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {data,model} from './contre-epreuves.mjs';
import {inspect} from '../verifier-structure-gram04-v1.mjs';
import {inspectCorpus} from '../verifier-corpus-v1.mjs';
import {inspectCompetences} from '../verifier-competences-gram04-v1.mjs';

const bytes=readFileSync(new URL('../../corpus/index.json',import.meta.url));
const index=JSON.parse(bytes);
const before=JSON.stringify({data,model,index});
const questions=data.series.flatMap(s=>s.questions);
const structure=inspect(data,model);
const corpus=inspectCorpus(questions.map(q=>({id:q.id,texte:q.texte})),index);
const competences=inspectCompetences(data);
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const result={
 snapshot:'5982dd3 (aucune prétention de couverture des productions simultanées)',
 indexSha256Raw:createHash('sha256').update(bytes).digest('hex'),
 structure,corpus,competences,
 facts:{questions:questions.length,points:structure.series.reduce((n,s)=>n+s.points,0),
  missingSource:questions.filter(q=>q.source==null).length,missingCorpusId:questions.filter(q=>q.corpus_id==null).length,
  normalizedIndexKeyDifferences:index.entrees.filter(e=>normalize(e.texte)!==e.cle_normalisee).map(e=>e.id)},
 interpretation:{
  structure:'Aucune erreur structurelle dans le format limité pris en charge ; pas de validation linguistique.',
  corpus:'Rapprochements à arbitrer ; un rapprochement ne constitue pas automatiquement un défaut de ressource.',
  competences:'170 associations explicites absentes : réserve des ressources, pas panne du vérificateur. Mapping externe non inspecté.',
  sources:'Champs null constatés, sans conclusion sur les attestations éventuellement conservées dans des fichiers sources distincts.',
  twins:'Aucune vraie paire enseignant/moteur homologuée fournie à cette recette ; fixtures techniques uniquement.',
  progression:'P3a/P3b/P5b et contribution réelle non testées ; aucun accès aux comptes ni à INFRA.'
 }
};
assert.equal(JSON.stringify({data,model,index}),before,'Les audits ne doivent pas muter les entrées');
result.inputsUnchangedInMemory=true;
console.log(JSON.stringify(result,null,2));
