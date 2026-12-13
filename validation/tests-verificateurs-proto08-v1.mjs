import {readFileSync} from "node:fs";
import {inspect} from "./verifier-structure-gram04-v1.mjs";
import {inspectCorpus} from "./verifier-corpus-v1.mjs";
import {compareTwins} from "./verifier-jumeaux-gram04-v1.mjs";
import {inspectCompetences} from "./verifier-competences-gram04-v1.mjs";
function runTests(inspect,inspectCorpus,compareTwins,inspectCompetences,data,model){
 const results=[],clone=x=>JSON.parse(JSON.stringify(x)),test=(group,name,fn)=>{try{results.push({group,name,ok:fn()===true})}catch(e){results.push({group,name,ok:false,error:String(e)})}},q=x=>x.series[0].questions[0],r=x=>q(x).analyses[0].rubric[0],mut=(fn,reason)=>{const x=clone(data);fn(x);return inspect(x,model).errors.some(e=>e.reason===reason)};
 test("B","original valide",()=>inspect(data,model).errors.length===0);
 for(const [name,fn,reason] of [["série manquante",x=>x.series.pop(),"série absente"],["question manquante",x=>x.series[0].questions.pop(),"structure différente du modèle"],["ID répété",x=>x.series[0].questions[1].id=q(x).id,"identifiant absent ou répété"],["borne invalide",x=>q(x).clauses[0].end=999,"délimitation invalide"],["analyse manquante",x=>q(x).analyses=[],"analyse manquante"],["poids négatif",x=>r(x).weight=-1,"poids invalide"],["maximum modifié",x=>r(x).weight=2,"maximum différent du modèle"],["correction vide",x=>r(x).correction="","correction ou réponses absentes"],["réponses vides",x=>r(x).accepted=[],"correction ou réponses absentes"]])test("B",name,()=>mut(fn,reason));

 for(const [name,fn,reason] of [["indice hors limites",x=>r(x).accepted=[[999]],"réponse acceptée invalide"],["réponse tableau vide",x=>r(x).accepted=[[]],"réponse acceptée invalide"],["réponse null",x=>r(x).accepted=[null],"réponse acceptée invalide"],["réponse blanche",x=>r(x).accepted=[" "],"réponse acceptée invalide"],["texte divergent",x=>q(x).texte="Autre texte","tokens différents du texte"],["token null",x=>q(x).tokens[0]=null,"tokens invalides"],["marker hors limites",x=>q(x).analyses[0].marker=[99,100],"repère hors des tokens"],["question null",x=>x.series[0].questions[0]=null,"structure question invalide"],["clause null",x=>q(x).clauses[0]=null,"délimitation invalide"],["analyse null",x=>q(x).analyses[0]=null,"analyse sans clause unique"],["critère null",x=>q(x).analyses[0].rubric[0]=null,"critère absent ou répété"],["croisement",x=>q(x).clauses=[{id:"a",start:0,end:3},{id:"b",start:1,end:4}],"délimitations qui se croisent"],["bornes identiques",x=>q(x).clauses=[{id:"a",start:0,end:3},{id:"b",start:0,end:3}],"délimitations identiques"]])test("B",name,()=>mut(fn,reason));
 const cmp=(a,b)=>inspectCorpus([{id:"a",texte:a}],{entrees:[{id:"b",texte:b}]}).matches;
 test("C","exact normalisé",()=>cmp("« ÉTÉ ! »","été")[0]?.type==="exact");
 test("C","inclusion",()=>cmp("Il voit la mer.","la mer")[0]?.type==="inclusion");
 test("C","frontière de mot",()=>cmp("merveille","mer").length===0);
 test("C","accents conservés",()=>cmp("cote","côte").length===0);
 test("C","interne",()=>inspectCorpus([{id:"a",texte:"Oui."},{id:"b",texte:"oui"}],{entrees:[{id:"c",texte:"Non"}]}).matches.some(m=>m.scope==="interne"));
 test("C","index vide refusé",()=>{try{inspectCorpus([{id:"a",texte:"oui"}],{entrees:[]});return false}catch{return true}});
 test("C","exclusion exacte",()=>inspectCorpus([{id:"a",texte:"Un loup survint."}],{entrees:[{id:"b",texte:"Autre."}],exclusions:[{texte:"Un loup survint.",motif:"refus",competence_id:"test"}]}).matches.some(m=>m.scope==="exclusion"&&m.type==="exact"&&m.motif==="refus"&&m.competence_id==="test"));
 test("C","exclusion inclusion",()=>inspectCorpus([{id:"a",texte:"Un loup survint."}],{entrees:[{id:"b",texte:"Autre."}],exclusions:[{texte:"Un loup"}]}).matches.some(m=>m.scope==="exclusion"&&m.type==="inclusion"));
 test("C","invisible",()=>cmp("merveille","mer\u00adveille")[0]?.type==="exact"&&cmp("merveille","mer\u200bveille")[0]?.type==="exact");
 test("C","inclusion inverse",()=>cmp("la mer","Il voit la mer.")[0]?.type==="inclusion");
 test("C","NFKC",()=>cmp("ﬁn","fin")[0]?.type==="exact");
 test("C","chiffres conservés",()=>cmp("an 1","an 2").length===0);
 test("C","limites et compteur",()=>{const x=inspectCorpus([{id:"a",texte:"oui"}],{entrees:[{id:"b",texte:"non"}],exclusions:[{texte:"jamais"}],couverture:"partielle"});return x.comparisons===2&&x.exclusions===1&&x.coverage==="partielle"&&x.limits.length>0});
 test("C","exclusion invalide",()=>{try{inspectCorpus([{id:"a",texte:"oui"}],{entrees:[{id:"b",texte:"non"}],exclusions:[null]});return false}catch{return true}});
 const left={id:"A",twinId:"B",support:"moteur_autonome",data:clone(data)},right={id:"B",twinId:"A",support:"espace_enseignant",data:clone(data)};
 // Textes artificiels uniquement pour tester le comparateur, aucune validité linguistique.
 for(const s of right.data.series)for(const q of s.questions){q.id="test-"+q.id;q.tokens=q.tokens.map((_,i)=>"fixture"+i+q.id.replace(/\W/g,""));q.texte=q.tokens.join(" ")}
 test("D","jumeau absent",()=>compareTwins(left,null,model).status==="bloque");
 test("D","structure équivalente fictive",()=>compareTwins(left,right,model).status==="a_examiner");
 test("D","corpus partagé",()=>{const x=clone(right);q(x.data).texte=q(left.data).texte;q(x.data).tokens=[...q(left.data).tokens];return compareTwins(left,x,model).status==="echec"});
 test("D","lien erroné",()=>compareTwins(left,{...right,twinId:"X"},model).status==="echec");
 test("D","distribution différente",()=>{const x=clone(right);q(x.data).analyses[0].kind="fixture";return compareTwins(left,x,model).summary.some(s=>!s.distributionIdentical)});
 test("D","supports inversés",()=>compareTwins({...left,support:right.support},{...right,support:left.support},model).status==="echec");
 test("D","id partagé",()=>{const x=clone(right);q(x.data).id=q(left.data).id;return compareTwins(left,x,model).errors.some(e=>typeof e==="string"&&e.includes("Identifiant de question partagé"))});
 test("D","lien gauche erroné",()=>compareTwins({...left,twinId:"X"},right,model).status==="echec");
 test("D","identités identiques",()=>compareTwins(left,{...right,id:left.id},model).status==="echec");
 test("D","structure invalide",()=>{const x=clone(right);q(x.data).tokens=[];return compareTwins(left,x,model).status==="echec"});
 test("D","doublon interne droit",()=>{const x=clone(right),a=q(x.data),b=x.data.series[0].questions[1];b.texte=a.texte;b.tokens=[...a.tokens];return compareTwins(left,x,model).errors.some(e=>e.type==="exact"&&e.scope==="interne")});
 test("D","compétences différentes",()=>{const x=clone(right);r(x.data).competenceIds=["test"];return compareTwins(left,x,model).summary.some(s=>!s.distributionIdentical)});
 test("D","tokens identiques",()=>{const x=clone(right);q(x.data).tokens=[...q(left.data).tokens];q(x.data).texte=q(left.data).texte;return compareTwins(left,x,model).errors.some(e=>e.type==="tokens_identiques")});
 test("E","170 absences",()=>inspectCompetences(data).issues.length===170&&inspectCompetences(data).issues.every(i=>i.type==="absent"));
 for(const [name,value,type] of [["doublon",["test","test"],"invalide"],["inconnu",["x"],"inconnu"],["type invalide","test","invalide"]])test("E",name,()=>{const x=clone(data);r(x).competenceIds=value;return inspectCompetences(x,["test"]).issues.some(i=>i.type===type)});
 test("E","association complète fictive",()=>{const x=clone(data);for(const s of x.series)for(const q of s.questions)for(const a of q.analyses)for(const r of a.rubric)r.competenceIds=["test"];return inspectCompetences(x,["test"]).status==="a_examiner"&&inspectCompetences(x).status==="bloque"});
 test("E","séries vides",()=>inspectCompetences({...data,series:[]},["test"]).status==="bloque");
 test("E","registre chaîne",()=>{const z=inspectCompetences(data,"test");return !z.registryChecked&&z.issues.some(i=>i.type==="registre_invalide")});
 test("E","registre vide",()=>!inspectCompetences(data,[]).registryChecked);
 test("E","registre invalide",()=>!inspectCompetences(data,[null]).registryChecked);
 for(const [name,value,type] of [["association vide",[],"absent"],["association blanche",[" "],"invalide"],["association null",[null],"invalide"]])test("E",name,()=>{const x=clone(data);r(x).competenceIds=value;return inspectCompetences(x,["test"]).issues.some(i=>i.type===type)});
 for(const [name,fn] of [["série null",x=>x.series[0]=null],["question null",x=>x.series[0].questions[0]=null],["analyse null",x=>q(x).analyses[0]=null],["critère null",x=>q(x).analyses[0].rubric[0]=null],["barème vide",x=>q(x).analyses[0].rubric=[]],["série manquante",x=>x.series.pop()],["série répétée",x=>x.series.push(x.series[0])]])test("E",name,()=>{const x=clone(data);fn(x);const z=inspectCompetences(x,["test"]);return z.status==="bloque"&&z.issues.some(i=>i.type==="structure_invalide")});
 return results;
}
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),"utf8"));
const results=runTests(inspect,inspectCorpus,compareTwins,inspectCompetences,read("../variantes/moteur/gram-04-donnees-communes-v4.json"),read("../modeles-pedagogiques/grammaire/MOD-GRAM-001.json"));
console.log(JSON.stringify(results,null,2));if(results.some(r=>!r.ok))process.exitCode=1;
