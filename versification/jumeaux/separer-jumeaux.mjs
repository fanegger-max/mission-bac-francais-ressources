// Separates the versification prototypes into twin exercises: one file for autonomous revision (engine),
// one file for the teacher space. The original prototypes (both supports in one file) stay archived as
// they are; this script reads them by commit and writes derived files only.
//
//   node versification/jumeaux/separer-jumeaux.mjs            (from the repository root)
//
// For each prototype:
//   - every support-indexed bank (const data/sets/D/banks/groups/extra = [moteur, enseignant]) keeps only
//     the bank of the target support; the kept bank is copied character for character;
//   - the support switch (buttons and the statements that drive them) is removed;
//   - technical labels (internal IDs, versions, "prototype", "aperçu", "jumeaux") are replaced by the
//     series label "Série <couleur> <étoiles>";
//   - nothing else changes: questions, interactions, hints, corrections and scores are untouched.
// Checks: kept banks are identical to the originals, no teacher-bank text is left in the engine file
// (and conversely), no switch or technical mention is left. Results go to separation.json.
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const git = (...a) => execFileSync(process.env.MBF_GIT || 'git', a, { maxBuffer: 1 << 26 });
const ARCHIVE = { commit: '1ad2acc8d01b92a3d276b2c54bfd27a454aa8c77', dir: 'versification/archives/VERS-INT-01-20261213/prototypes/' };
const VERS04 = { commit: '50760624004249bf4a9d0024139561f52f4c24e0', dir: 'versification/correctifs/VERS-04-clear-20261213/' };
const OUT = 'versification/jumeaux/';
const LEVELS = { bleue: 'Série bleue ★', verte: 'Série verte ★★', violette: 'Série violette ★★★' };
const SUPPORTS = { moteur: 0, enseignant: 1 };

const PROTOTYPES = [
  ['VERS-01', 'versification-01C-bleue.html', 'versification-01C-verte.html', 'versification-01C-violette.html'],
  ['VERS-02', 'versification-02B-bleue.html', 'versification-02B-verte-v3.html', 'versification-02B-violette-audit-v5.html'],
  ['VERS-03', 'versification-03B-bleue.html', 'versification-03B-verte-audit-v3.html', 'versification-03B-violette-audit-v2.html'],
  ['VERS-04', 'versification-04B-bleue-clear-corrige.html', 'versification-04B-verte-audit-v3-clear-corrige.html', 'versification-04B-violette-clear-corrige.html'],
  ['VERS-05', 'versification-05B-bleue.html', 'versification-05B-verte-audit-v5.html', 'versification-05B-violette.html'],
  ['VERS-06', 'versification-06B-bleue-v2.html', 'versification-06B-verte-v2.html', 'versification-06B-violette-v2.html'],
  ['VERS-07', 'versification-07B-bleue.html', 'versification-07B-verte.html', 'versification-07B-violette-v5.html'],
  ['VERS-08A', 'versification-08A-bleue.html', 'versification-08A-verte-v2.html', 'versification-08A-violette-v2.html'],
  ['VERS-08B', 'versification-08B-bleue.html', 'versification-08B-verte-corpus-v2.html', 'versification-08B-violette.html'],
  ['VERS-09', 'versification-09B-bleue-v3.html', 'versification-09B-verte-v11.html', 'versification-09B-violette-v2.html'],
];
const BANK_NAMES = ['data', 'sets', 'D', 'banks', 'groups', 'extra'];

// Bracket scanner aware of strings and template literals. Returns the end index and the top-level commas.
function scanArray(text, open) {
  assert.equal(text[open], '[');
  const stack = [], commas = [];
  for (let i = open; i < text.length; i++) {
    const c = text[i];
    if (c === '"' || c === "'" || c === '`') {
      for (i++; i < text.length && text[i] !== c; i++) {
        if (text[i] === '\\') i++;
        else if (c === '`' && text[i] === '$' && text[i + 1] === '{') throw new Error('template expression inside a bank at ' + i);
      }
      continue;
    }
    if (c === '[' || c === '{' || c === '(') stack.push(c);
    else if (c === ']' || c === '}' || c === ')') { stack.pop(); if (!stack.length) return { end: i, commas }; }
    else if (c === ',' && stack.length === 1) commas.push(i);
  }
  throw new Error('unterminated array');
}
const evaluate = (literal) => vm.runInNewContext('(' + literal + ')', Object.create(null), { timeout: 1000 });
function leaves(value, out = []) {
  if (typeof value === 'string') out.push(value);
  else if (value && typeof value === 'object') for (const v of Object.values(value)) leaves(v, out);
  return out;
}

// Splits every support-indexed bank; returns the new text and, per bank, the kept and dropped values.
function splitBanks(text, keep) {
  const banks = [];
  let skeleton = text;
  for (const name of BANK_NAMES) {
    const re = new RegExp('(?:\\bconst\\s+|,\\s*)' + name + '\\s*=\\s*\\[', 'g');
    const found = [...text.matchAll(re)];
    if (!found.length) continue;
    assert.equal(found.length, 1, 'bank ' + name + ' declared more than once');
    const open = found[0].index + found[0][0].length - 1, { end, commas } = scanArray(text, open);
    const literal = text.slice(open, end + 1), value = evaluate(literal);
    if (!Array.isArray(value) || value.length !== 2 || !value.every(Array.isArray)) continue;
    assert.equal(commas.length, 1, 'bank ' + name + ' must have exactly two supports');
    const parts = [text.slice(open + 1, commas[0]), text.slice(commas[0] + 1, end)];
    const kept = '[' + parts[keep] + ']';
    assert.ok(JSON.stringify(evaluate(kept)) === JSON.stringify([value[keep]]), 'bank ' + name + ' kept exactly');
    banks.push({ name, kept: value[keep], dropped: value[1 - keep], questions: value[keep].length, droppedQuestions: value[1 - keep].length });
    text = text.slice(0, open) + kept + text.slice(end + 1);
    skeleton = skeleton.replace(literal, '[]');
  }
  assert.ok(banks.length, 'no support-indexed bank found');
  return { text, banks, skeleton };
}

// The support switch: markup and the statements that drive it, in the forms used by the ten prototypes.
const SWITCH = [
  /<div class="(?:tabs|row|controls)"><button[^>]*>Moteur de révision<\/button><button[^>]*>Espace enseignant<\/button><\/div>/g,
  /<nav><button[^>]*>Moteur de révision<\/button><button[^>]*>Espace enseignant<\/button><\/nav>(?:<hr>)?/g,
  /<nav id="tabs"><\/nav>/g,
  /document\.querySelector\('#tabs'\)\.innerHTML=\['Moteur de révision','Espace enseignant'\]\.map\(\(x,j\)=>`<button class="\$\{tab===j\?'on':''\}" onclick="reset\(\$\{j\}\)">\$\{x\}<\/button>`\)\.join\(''\);/g,
  /\$\((["'])(?:mot|ens|m|e|t0|t1)\1\)\.classList\.toggle\([^()]*\);?/g,
  /\$\((["'])(?:mot|ens)\1\)\.(?:className=[^;]*;|onclick=\(\)=>\{[^{}]*\};?)/g,
  /document\.querySelector\((["'])#(?:mot|ens|m|e)\1\)\.(?:onclick=\(\)=>[\w(),]*|className=[^;]*);?/g,
  /\b(?:mot|ens)\.(?:onclick=\(\)=>[\w(),]*|className=[^;]*);?/g,
];
const SWITCH_LEFT = /Moteur de révision|Espace enseignant|id="(?:mot|ens|m|e|t0|t1|tabs)"|#(?:mot|ens|tabs)\b|\$\((["'])(?:mot|ens|m|e|t0|t1)\1\)|\b(?:mot|ens)\.(?:onclick|className)/;

// Technical labels shown to students, replaced by plain labels. The series label comes from the level.
function relabel(text, level, title) {
  const label = LEVELS[level];
  text = text.replace(/<title>[^<]*<\/title>/, '<title>' + title + '</title>');
  text = text.replace(/<h1>🚀 Mission Bac Français<\/h1>/, '<h1>' + title + '</h1>');
  // Series eyebrows such as "🚀 MISSION BAC FRANÇAIS · VERS-01.B · Série bleue ★" or "VERS-08A · Série verte · Deux exercices jumeaux · Aperçu pédagogique".
  text = text.replace(/>([^<>$]*(?:MISSION BAC FRANÇAIS|VERS-\d{2}[A-Z]?(?:\.B(?:\.\d)?)?\s·)[^<>$]*)</g, (all, inner) => (/\$\{/.test(inner) ? all : '>' + label + '<'));
  text = text.replace(/VERS-\d{2}[A-Z]?(?:\.B(?:\.\d)?)? · /g, '');
  text = text.replace(/Deux exercices jumeaux — (?=\d)/g, '');
  text = text.replace(/<(p|small|span|div)( class="[^"]*")?>Deux exercices jumeaux(?: — aperçu pédagogique)?<\/\1>/g, '');
  text = text.replace(/>Deux exercices jumeaux(?: — aperçu pédagogique)?</g, '><');
  text = text.replace(/Prototype pédagogique · /g, '');
  text = text.replace(/Corpus littéraire — aperçu/g, 'Corpus littéraire');
  text = text.replace(/Support schématique provisoire/g, 'Support schématique');
  return text;
}
const TECHNICAL = /VERS-\d|jumea|jumell|enseignant|Moteur de révision|prototype|aperçu(?![a-zà-ÿ])|à valider|\(provisoire\)|schématique provisoire|\baudit\b|MISSION BAC|\bV\d+\b|corrections groupées/i;

const report = { schema: 'mbf-versification-jumeaux-v1', generator: OUT + 'separer-jumeaux.mjs', sources: { archive: ARCHIVE, vers04: VERS04 }, files: [] };
for (const [module, ...files] of PROTOTYPES) {
  files.forEach((file, n) => {
    const level = ['bleue', 'verte', 'violette'][n], from = module === 'VERS-04' ? VERS04 : ARCHIVE;
    const path = from.dir + file, original = git('show', from.commit + ':' + path).toString('utf8');
    // The exercise title is the h1, except in VERS-04 where the h1 is the site name and the title sits in the eyebrow.
    const h1 = (original.match(/<h1[^>]*>([^<]+)<\/h1>/) || [])[1]?.trim() || '';
    const title = /Mission Bac Français/i.test(h1) ? original.match(/VERS-\d{2}[A-Z]?\.B\.\d · ([^·<]+?) ·/)[1] : h1.replace(/^🚀\s*/, '');
    const entry = { module, niveau: level, source: { commit: from.commit, chemin: path, blob: git('rev-parse', from.commit + ':' + path).toString('utf8').trim() }, supports: {} };
    for (const [support, keep] of Object.entries(SUPPORTS)) {
      let { text, banks, skeleton } = splitBanks(original, keep);
      const removed = SWITCH.map((re) => (text.match(re) || []).length);
      for (const re of SWITCH) text = text.replace(re, '');
      assert.ok(!SWITCH_LEFT.test(text), path + ' (' + support + '): support switch left: ' + (text.match(SWITCH_LEFT) || [])[0]);
      text = relabel(text, level, title);
      const technical = text.match(new RegExp(TECHNICAL.source, 'gi')) || [];
      assert.equal(technical.length, 0, path + ' (' + support + '): technical mention left: ' + technical.join(', '));
      // No text of the other support may remain: every string of its banks (10 characters or more) that is not
      // also part of the kept banks or of the shared program text must be absent from the derived file.
      const keptText = banks.flatMap((b) => leaves(b.kept));
      const foreign = banks.flatMap((b) => leaves(b.dropped)).filter((s) => s.length >= 10 && !keptText.some((k) => k.includes(s)) && !skeleton.includes(s));
      const left = foreign.filter((s) => text.includes(s));
      assert.equal(left.length, 0, path + ' (' + support + '): other support text left: ' + left.slice(0, 3).join(' | '));
      const out = OUT + support + '/' + module + '-' + level + '.html';
      mkdirSync(OUT + support, { recursive: true });
      writeFileSync(out, text);
      entry.supports[support] = {
        chemin: out, sha256: createHash('sha256').update(text).digest('hex'), octets: Buffer.byteLength(text),
        banques: banks.map((b) => ({ nom: b.name, elements: b.questions })), autreSupportAbsent: foreign.length, interrupteurRetire: removed.reduce((a, b) => a + b, 0),
      };
    }
    report.files.push(entry);
  });
}
writeFileSync(OUT + 'separation.json', JSON.stringify(report, null, 2) + '\n');
console.log('Separated ' + report.files.length + ' prototypes into ' + report.files.length * 2 + ' twin files.');
