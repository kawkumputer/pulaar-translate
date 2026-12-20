// Teste le détecteur français / pulaar de la page (public/langue.js).
//
//     node tools/test-langue.mjs
//
// Deux erreurs n'ont pas le même prix : une fausse alerte dérange un visiteur
// qui n'a rien fait de mal, un oubli laisse la page comme avant.

import { detecterLangue, sensPropose } from '../public/langue.js';

let echecs = 0;
function verifier(nom, obtenu, attendu) {
  const ok = obtenu === attendu;
  if (!ok) echecs++;
  console.log(`  ${ok ? 'ok   ' : 'ECHEC'} ${nom}${ok ? '' : ` — obtenu ${obtenu}, attendu ${attendu}`}`);
}

console.log('\n── Pulaar, avec ou sans ses lettres propres ────────────────────');
for (const s of ['jam ñalli', 'jam ñali', 'Mbiɗo yiɗi janngude pulaar', 'Mido yidi janngude pulaar',
  'Mi hooti galle amen', 'bamtaare', 'ɓernde']) verifier(s, detecterLangue(s), 'pul');

console.log('\n── Français ────────────────────────────────────────────────────');
for (const s of ['bonjour', 'bonjour monsieur', 'Je vais au marché demain.', 'pourquoi',
  'Que veut dire « ɓernde » en français ?']) verifier(s, detecterLangue(s), 'fr');

console.log('\n── Pas de fausse alerte ────────────────────────────────────────');
for (const s of ['Midi', 'Lundi', 'Jambe', 'Jeudi', 'malade', 'Merci beaucoup', 'ma mère', 'Hyène', 'Tornade',
  'On a ri', 'Il a dit oui']) verifier(`${s} (fr → pul)`, sensPropose(s, 'fr → pul'), null);
for (const s of ['Jam tan', 'Puccu', 'on diarama', 'Afo amen debbo ko cafroowo to Ndar.']) {
  verifier(`${s} (pul → fr)`, sensPropose(s, 'pul → fr'), null);
}
for (const s of ['', '   ', '123 !', 'ok', 'ɓ ɗ ŋ ñ ƴ', '😀']) verifier(`« ${s} »`, detecterLangue(s), null);

console.log('\n── Le sens proposé ─────────────────────────────────────────────');
verifier('pulaar dans fr → pul', sensPropose('jam ñalli', 'fr → pul'), 'pul → fr');
verifier('pulaar dans pul → fr', sensPropose('jam ñalli', 'pul → fr'), null);
verifier('français dans pul → fr', sensPropose('bonjour madame', 'pul → fr'), 'fr → pul');
verifier('français dans fr → pul', sensPropose('bonjour madame', 'fr → pul'), null);

console.log(echecs ? `\n${echecs} ECHEC(S)\n` : '\nTous les cas passent.\n');
process.exit(echecs ? 1 : 0);
