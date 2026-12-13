import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import * as B from '../verifier-structure-gram04-v1.mjs';
import * as C from '../verifier-corpus-v1.mjs';
import * as D from '../verifier-jumeaux-gram04-v1.mjs';
import * as E from '../verifier-competences-gram04-v1.mjs';

const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
export const data=read('../../variantes/moteur/gram-04-donnees-communes-v4.json');
export const model=read('../../modeles-pedagogiques/grammaire/MOD-GRAM-001.json');
const clone=x=>structuredClone(x), first=x=>x.series[0].questions[0];
const rubric=x=>first(x).analyses[0].rubric[0];

export function runCounter(modules={B,C,D,E}) {
 const {B,C,D,E}=modules,results=[];
 const test=(id,origin,category,expectation,fn)=>{
  try {const observed=fn();results.push({id,origin,category,expectation,ok:true,observed});}
  catch(error){results.push({id,origin,category,expectation,ok:false,error:String(error)});}
 };
 const check=(id,origin,category,expectation,fn,predicate)=>test(id,origin,category,expectation,()=>{
  const observed=fn();assert.ok(predicate(observed),JSON.stringify(observed));return observed;
 });
 const mutate=fn=>{const x=clone(data);fn(x);return x;};
 const reject=(id,fn,reason,origin='extension de robustesse')=>check(id,origin,'protection_verificateur',reason,
  ()=>B.inspect(mutate(fn),model).errors,x=>x.some(e=>e.reason===reason));
 const compare=(a,b)=>C.inspectCorpus([{id:'candidate',texte:a}],{entrees:[{id:'reference',texte:b}]}).matches;
 const twins=()=>{
  const left={id:'fixture-gauche',twinId:'fixture-droite',support:'moteur_autonome',data:clone(data)};
  const right={id:'fixture-droite',twinId:'fixture-gauche',support:'espace_enseignant',data:clone(data)};
  for(const s of right.data.series)for(const q of s.questions){
   q.id='fixture-'+q.id;q.tokens=q.tokens.map((_,i)=>'artificiel'+i+q.id.replace(/\W/g,''));q.texte=q.tokens.join(' ');
  }
  return {left,right};
 };
 // Les identifiants locaux ci-dessous ne prétendent pas reproduire les identifiants d'annexes absentes.
 for(const [suffix,value] of [['hors-bornes',[[999]]],['vide',[[]]],['null',[null]],['blanc',['']]])
  reject('B-A01-'+suffix,x=>rubric(x).accepted=value,'réponse acceptée invalide','A.1 A01 / A.2');
 reject('B-A02-texte',x=>first(x).texte='Texte divergent.','tokens différents du texte','A.1 A02 / A.2');
 reject('B-A04-marker',x=>first(x).analyses[0].marker=[99,100],'repère hors des tokens','A.1 A04 / A.2');
 reject('B-A11-null',x=>x.series[0].questions[0]=null,'structure question invalide','A.1 A11 / A.2');
 for(const [id,value] of [['negatif',[-1,0]],['inverse',[2,1]],['fraction',[0,0.5]],['taille',[0,1,2]]])
  reject('B-target-'+id,x=>first(x).analyses[0].target=value,'repère hors des tokens');
 for(const [id,value] of [['doublon',[[5,5]]],['fraction',[[0.5]]],['negatif',[[-1]]],['objet',[{}]],['booleen',[true]]])
  reject('B-accepted-'+id,x=>rubric(x).accepted=value,'réponse acceptée invalide');
 reject('B-serie-null',x=>x.series[0]=null,'série invalide');
 reject('B-serie-inconnue',x=>x.series[0].id='inconnue','série inconnue ou répétée');
 reject('B-serie-repetee',x=>x.series.push(clone(x.series[0])),'série inconnue ou répétée');
 reject('B-questions-objet',x=>x.series[0].questions={a:1},'questions absentes');
 reject('B-id-interseries',x=>x.series[1].questions[0].id=first(x).id,'identifiant absent ou répété');
 reject('B-clause-repetee',x=>first(x).clauses.push(clone(first(x).clauses[0])),'délimitation invalide');
 reject('B-analyse-orpheline',x=>first(x).analyses[0].clauseId='absente','analyse sans clause unique');
 reject('B-rubric-vide',x=>first(x).analyses[0].rubric=[],'barème absent');
 reject('B-critere-repete',x=>first(x).analyses[0].rubric[1].id=rubric(x).id,'critère absent ou répété');
 reject('B-poids-zero',x=>rubric(x).weight=0,'poids invalide');
 reject('B-poids-chaine',x=>rubric(x).weight='1','poids invalide');
 reject('B-delimitations-violettes',x=>x.series[2].questions[0].clauses.pop(),'nombre de délimitations différent');
 check('B-positif-apostrophes','A.2 normalisation','temoin_positif','Apostrophes équivalentes acceptées',
  ()=>B.inspect(mutate(x=>{for(const s of x.series)for(const q of s.questions)q.texte=q.texte.replaceAll('’',"'");}),model).errors,x=>x.length===0);
 check('B-limite-poids','A.6 S08','limite_modele','Poids compensés non interdits par le modèle agrégé',
  ()=>B.inspect(mutate(x=>{first(x).analyses[0].rubric[0].weight=1.5;first(x).analyses[0].rubric[1].weight=0.5;}),model).errors,x=>x.length===0);
 check('B-limite-aides','A.6 S10','limite_pedagogique','Absence des aides non contrôlée statiquement',
  ()=>B.inspect(mutate(x=>{for(const s of x.series)for(const q of s.questions)for(const a of q.analyses)delete a.aides;}),model).errors,x=>x.length===0);
 check('B-limite-id-critere','A.6 S12','limite_modele','Liste normative des critères absente du modèle',
  ()=>B.inspect(mutate(x=>rubric(x).id='critere-artificiel'),model).errors,x=>x.length===0);
 check('B-limite-correction','extension sémantique','limite_pedagogique','Une correction fausse mais non vide nécessite une revue humaine',
  ()=>B.inspect(mutate(x=>rubric(x).correction='Correction linguistiquement fausse.'),model).errors,x=>x.length===0);
 check('C-A03-exclusion-reelle','A.1 A03 / A.3','protection_verificateur','Exclusion réelle retrouvée, métadonnées conservées',()=>{
  const index=read('../../corpus/index.json'),row=index.exclusions[0];
  return C.inspectCorpus([{id:'fixture-exclusion',texte:row.texte}],index).matches.filter(m=>m.scope==='exclusion');
 },x=>x.some(m=>m.type==='exact'&&m.motif));
 check('C-A07-invisibles','A.1 A07 / A.3','protection_verificateur','Quatre caractères invisibles neutralisés',
  ()=>['\u00ad','\u200b','\u2060','\ufeff'].map(c=>compare('merveille','mer'+c+'veille')[0]?.type),x=>x.every(t=>t==='exact'));
 check('C-ligature-typographique','A.6 C03','temoin_positif','NFKC reconnaît ﬁ / fi',()=>compare('ﬁn','fin'),x=>x[0]?.type==='exact');
 check('C-limite-ligature-oe','A.6 C03','limite_textuelle','œ / oe reste une variante à examiner manuellement',()=>compare('cœur','coeur'),x=>x.length===0);
 check('C-limite-proximite','A.6 C04','limite_textuelle','Pas de détection sémantique ou approchée',
  ()=>compare('La mer est calme ce matin.','La mer semble calme ce matin.'),x=>x.length===0);
 check('C-limite-homoglyphes','A.6 C06','limite_textuelle','a cyrillique distinct du a latin',()=>compare('mаrin','marin'),x=>x.length===0);
 check('C-inclusion-bidirectionnelle','A.6 C10','limite_information','Inclusion détectée des deux côtés, sens non exposé',
  ()=>[compare('La mer est calme','La mer'),compare('La mer','La mer est calme')],x=>x.every(r=>r[0]?.type==='inclusion'&&!('direction' in r[0])));
 for(const [id,a,b,type] of [['apostrophe','l’ami','l\'ami','exact'],['ponctuation','Oui !','oui','exact'],['nfkc','ＡＢＣ','ABC','exact'],['frontiere','merveille','mer',null],['accent','cote','côte',null],['chiffre','an 1','an 2',null]])
  check('C-'+id,'extension normalisation','temoin_positif',type??'aucune correspondance',()=>compare(a,b),x=>type?x[0]?.type===type:x.length===0);
 for(const [id,rows,index] of [
  ['candidats-vides',[],{entrees:[{id:'r',texte:'Oui'}]}],
  ['ids-repetes',[{id:'a',texte:'Oui'},{id:'a',texte:'Non'}],{entrees:[{id:'r',texte:'Autre'}]}],
  ['texte-ponctuation',[{id:'a',texte:'!!!'}],{entrees:[{id:'r',texte:'Autre'}]}],
  ['exclusion-null',[{id:'a',texte:'Oui'}],{entrees:[{id:'r',texte:'Autre'}],exclusions:[null]}],
  ['index-absent',[{id:'a',texte:'Oui'}],{}]])
  test('C-refus-'+id,'extension entrée','protection_verificateur','Entrée refusée explicitement',()=>{assert.throws(()=>C.inspectCorpus(rows,index));return 'exception explicite';});
 check('C-compteur','A.3','protection_verificateur','3 candidats × (2 entrées + 1 exclusion) + 3 paires = 12',
  ()=>C.inspectCorpus(['Oui','Non','Jamais'].map((texte,i)=>({id:String(i),texte})),{entrees:[{id:'a',texte:'Autre'},{id:'b',texte:'Encore'}],exclusions:[{texte:'Interdit'}]}).comparisons,x=>x===12);
 const twinTest=(id,fn,predicate,expectation,category='protection_verificateur')=>check(id,'A.1 A02 / A.4 et extensions',category,expectation,()=>{
  const {left,right}=twins();fn(left,right);return D.compareTwins(left,right,model);
 },predicate);
 twinTest('D-temoin',()=>{},x=>x.status==='a_examiner'&&x.errors.length===0,'Paire artificielle cohérente, jamais homologuée','temoin_positif');
 twinTest('D-tokens-texte-divergents',(l,r)=>{first(r.data).tokens=[...first(l.data).tokens];},x=>x.status==='echec','Copie tokens avec texte divergent refusée');
 twinTest('D-copie-corpus',(l,r)=>{first(r.data).texte=first(l.data).texte;first(r.data).tokens=[...first(l.data).tokens];},x=>x.errors.some(e=>e.type==='exact')&&x.errors.some(e=>e.type==='tokens_identiques'),'Copie cohérente texte/tokens refusée');
 twinTest('D-corpus-interne-gauche',(l)=>{l.data.series[0].questions[1]=clone(first(l.data));l.data.series[0].questions[1].id='fixture-autre';},x=>x.status==='echec','Répétition interne gauche refusée');
 twinTest('D-corpus-interne-droit',(l,r)=>{const a=first(r.data),b=r.data.series[0].questions[1];b.texte=a.texte;b.tokens=[...a.tokens];},x=>x.errors.some(e=>e.scope==='interne'),'Répétition interne droite refusée');
 twinTest('D-distribution-nature',(l,r)=>first(r.data).analyses[0].kind='autre',x=>x.status==='a_examiner'&&x.review.length>0&&x.summary.some(s=>!s.distributionIdentical),'Distribution différente signalée pour revue');
 twinTest('D-lien-gauche',(l)=>l.twinId='autre',x=>x.status==='echec','Lien gauche incorrect refusé');
 twinTest('D-identite-blanche',(l)=>l.id=' ',x=>x.status==='echec','Identité blanche refusée');
 twinTest('D-id-question-partage',(l,r)=>first(r.data).id=first(l.data).id,x=>x.errors.some(e=>typeof e==='string'&&e.includes('Identifiant de question partagé')),'ID partagé refusé');
 twinTest('D-inclusion',(l,r)=>{const a=first(l.data),b=first(r.data);b.tokens=[...a.tokens,'addition'];b.texte=b.tokens.join(' ');},x=>x.status==='a_examiner'&&x.review.some(m=>m.type==='inclusion'),'Sous-extrait signalé sans décision pédagogique automatique');
 const mapped=()=>mutate(x=>{for(const s of x.series)for(const q of s.questions)for(const a of q.analyses)for(const r of a.rubric)r.competenceIds=['fixture-competence'];});
 check('E-ressource-170-absences','A.5 / A.6','reserve_ressource','170 associations absentes, 45/45/80, statut bloqué',
  ()=>E.inspectCompetences(data),x=>x.status==='bloque'&&x.issues.length===170&&x.issues.every(i=>i.type==='absent')&&x.series.map(s=>s.total).join('/')==='45/45/80');
 check('E-temoin-registre-Set','A.5','temoin_positif','Association fictive complète reste à examiner',()=>E.inspectCompetences(mapped(),new Set(['fixture-competence'])),x=>x.status==='a_examiner'&&x.registryChecked&&x.issues.length===0);
 check('E-sans-registre','A.5','protection_verificateur','Pas de validation sans registre',()=>E.inspectCompetences(mapped()),x=>x.status==='bloque'&&!x.registryChecked);
 check('E-A10-series-vides','A.1 A10 / A.5','protection_verificateur','Séries vides bloquées avec registre valide',()=>E.inspectCompetences({...data,series:[]},['fixture-competence']),x=>x.status==='bloque'&&x.issues.some(i=>i.type==='structure_invalide'));
 for(const value of [[],[' '],[null],'fixture-competence',{},new Set()])
  check('E-registre-'+results.length,'A.5','protection_verificateur','Registre invalide non déclaré vérifié',()=>E.inspectCompetences(mapped(),value),x=>x.status==='bloque'&&!x.registryChecked&&x.issues.some(i=>i.type==='registre_invalide'));
 for(const [id,fn] of [['serie-inconnue',x=>x.series[0].id='autre'],['serie-repetee',x=>x.series.push(clone(x.series[0]))],['rubric-vide',x=>first(x).analyses[0].rubric=[]],['critere-sans-id',x=>delete rubric(x).id]])
  check('E-'+id,'A.5','protection_verificateur','Structure invalide bloquée',()=>{const x=mapped();fn(x);return E.inspectCompetences(x,['fixture-competence']);},x=>x.status==='bloque'&&x.issues.some(i=>i.type==='structure_invalide'));
 check('E-competence-inconnue','A.5','protection_verificateur','Identifiant inconnu bloqué',()=>E.inspectCompetences(mapped(),['autre']),x=>x.status==='bloque'&&x.issues.some(i=>i.type==='inconnu'));
 // Renforcement guidé par les survivants des 74 mutations, sans changer les 69 tests existants.
 for(const [id,fn] of [['modele-id',m=>m.id='autre']])
  check('B-format-reference-'+id,'M01','protection_verificateur','Format non pris en charge',()=>{const m=clone(model);fn(m);return B.inspect(data,m).errors;},x=>x.some(e=>e.reason==='format non pris en charge'));
 for(const [id,fn] of [['modele-id',x=>x.modele_id='autre'],['version',x=>x.version=3]])
  reject('B-format-'+id,fn,'format non pris en charge','M02/M03');
 reject('B-mode-delimitation',x=>x.series[2].delimitation='fournie','structure différente du modèle','S14 / M06');
 reject('B-id-question-vide',x=>first(x).id=' ','identifiant absent ou répété','M08');
 reject('B-texte-vide',x=>first(x).texte='','structure question invalide','M10');
 reject('B-tokens-absents',x=>delete first(x).tokens,'structure question invalide','M11');
 reject('B-tokens-vides',x=>first(x).tokens=[],'structure question invalide','M11');
 reject('B-clauses-absentes',x=>delete first(x).clauses,'structure question invalide','M12');
 reject('B-clause-fraction',x=>first(x).clauses[0].start=5.5,'délimitation invalide','M14');
 reject('B-clause-negative',x=>first(x).clauses[0].start=-1,'délimitation invalide','M15');
 reject('B-clause-inversee',x=>first(x).clauses[0].end=first(x).clauses[0].start,'délimitation invalide','M16');
 reject('B-analyse-double',x=>first(x).analyses.push(clone(first(x).analyses[0])),'analyse sans clause unique','M19');
 reject('B-critere-vide',x=>rubric(x).id=' ','critère absent ou répété','M22');
 check('C-usages','M41','protection_verificateur','Les usages de la référence restent disponibles',()=>C.inspectCorpus([{id:'c',texte:'Phrase test'}],{entrees:[{id:'r',texte:'Phrase test',usages:[{support:'fixture'}]}]}).matches[0]?.otherUsages,x=>x?.[0]?.support==='fixture');
 twinTest('D-support-gauche',(l)=>l.support='incorrect',x=>x.status==='echec','Support gauche refusé indépendamment du droit');
 twinTest('D-support-droit',(l,r)=>r.support='incorrect',x=>x.status==='echec','Support droit refusé indépendamment du gauche');
 twinTest('D-identites-partagees',(l,r)=>{r.id=l.id;l.twinId=l.id;r.twinId=l.id;},x=>x.status==='echec','Identités identiques refusées malgré des liens cohérents');
 twinTest('D-profil-critere',(l,r)=>rubric(r.data).id='autre-critere',x=>x.status==='a_examiner'&&x.review.some(m=>typeof m==='string'&&m.includes('distribution')),'Critère différent signalé indépendamment des compétences');
 twinTest('D-profil-poids',(l,r)=>{first(r.data).analyses[0].rubric[0].weight=1.5;first(r.data).analyses[0].rubric[1].weight=0.5;},x=>x.status==='a_examiner'&&x.review.some(m=>typeof m==='string'&&m.includes('distribution')),'Poids compensés signalés dans la comparaison jumelle');
 twinTest('D-manual',()=>{},x=>Array.isArray(x.manual)&&x.manual.length===5,'Contrôles manuels toujours exposés');
 for(const [id,fn] of [['modele-id',x=>x.modele_id='autre'],['version',x=>x.version=3]])
  test('E-format-'+id,'M61/M62','protection_verificateur','Format non pris en charge refusé explicitement',()=>{const x=mapped();fn(x);assert.throws(()=>E.inspectCompetences(x,['fixture-competence']),/Format non pris en charge/);return 'exception explicite';});
 check('E-association-vide-type','M65','protection_verificateur','Association vide classée absente',()=>{const x=mapped();rubric(x).competenceIds=[];return E.inspectCompetences(x,['fixture-competence']);},x=>x.issues.length===1&&x.issues[0].type==='absent');
 check('E-compteur-mapped','M74','protection_verificateur','Compteurs explicites 45/45/80',()=>E.inspectCompetences(mapped(),['fixture-competence']).series,x=>x.map(s=>s.mapped).join('/')==='45/45/80');
 twinTest('D08-adapte-coherent',(l,r)=>{r.twinId='incorrect';first(r.data).texte=first(l.data).texte;first(r.data).tokens=[...first(l.data).tokens];},x=>x.status==='echec'&&new Set(x.errors.map(e=>typeof e)).size===2,'Hétérogénéité historique toujours présente avec fixture cohérente','limite_interface');
 // Défaut découvert au-delà de D01 : texte ponctué ET tokens cohérents, structure acceptée,
 // mais comparaison corpus impossible. Un échec structuré est requis, pas une exception.
 twinTest('D01-adapte-ponctuation',(l,r)=>{for(const s of r.data.series)for(const q of s.questions){q.tokens=q.tokens.map(()=>'.');q.texte=q.tokens.join(' ');}},x=>x.status==='echec'&&x.errors.some(e=>typeof e==='string'&&e.includes('Corpus non comparable')),'Corpus ponctuation seul refusé avec diagnostic');
 // Ces observations caractérisent les frontières de l'outil ; elles ne rendent pas les ressources valides.
 assert.equal(new Set(results.map(r=>r.id)).size,results.length,'Identifiants des contre-épreuves uniques');
 return results;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const results=runCounter();console.log(JSON.stringify(results,null,2));if(results.some(r=>!r.ok))process.exitCode=1;
}
