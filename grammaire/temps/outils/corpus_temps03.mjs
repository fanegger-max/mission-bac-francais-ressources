// Lot TEMPS (LOT=03 par défaut, LOT=04…) : passe les 72 textes au vérificateur de corpus (inchangé), contre corpus/index.json + relevé local TEMPS-02.
import {inspectCorpus} from '../../../validation/verifier-corpus-v1.mjs';
import fs from 'fs';
const R=new URL('../../../',import.meta.url).pathname;
const idx=JSON.parse(fs.readFileSync(R+'corpus/index.json'));
const loc=JSON.parse(fs.readFileSync(R+'grammaire/temps/TEMPS-02-controle-doublons.json'));
const D=JSON.parse(fs.readFileSync(R+`grammaire/temps/TEMPS-${process.env.LOT||'03'}-donnees.json`));
const c=[];
for(const [s,ss] of Object.entries(D.supports))for(const [serie,qs] of Object.entries(ss))for(const q of qs)
 c.push({id:`${s}/${serie}/${q.id}`,texte:q.tokens.filter(t=>t!=='\n').join(' ')});
const r=inspectCorpus(c,{...idx,entrees:[...idx.entrees,...loc.entrees]});
console.log(JSON.stringify({candidats:r.candidates,index:r.index,comparaisons:r.comparisons,correspondances:r.matches.map(m=>({type:m.type,portee:m.scope,candidat:m.candidate,autre:m.other}))},null,1));
