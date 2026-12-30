/**
 * Les libellés de l'ATIH, préparés pour être RECONNUS dans un compte-rendu.
 *
 * Personne n'écrit « Migraine, sans précision » : on écrit « migraine ». On
 * compare donc le texte au libellé débarrassé de ce qui n'est pas le nom de la
 * maladie : « sans précision », « non classé ailleurs », les parenthèses et
 * crochets. Le libellé MONTRÉ, lui, reste celui de l'ATIH, mot pour mot.
 *
 * MOT À MOT SEULEMENT. L'approché, sur quinze mille libellés, proposerait une
 * maladie rare pour chaque adjectif. Écartés aussi : le chapitre XX (causes
 * externes), les codes retirés, et les catégories dès qu'un code admis porte
 * le même nom.
 */
import { normalizeForMatch } from './texte';
import { avecPoint, estSupprime, type Referentiel } from './referentiel';

export interface TermeOfficiel {
  code: string;
  label: string;
  tokens: string[];
  text: string;
}

const CAUSE_EXTERNE = /^[V-Y]/;
/** Ce qu'un libellé ajoute au nom de la maladie, en fin de libellé. */
const QUEUES =
  /,? (sans autre indication|sans précision|non précisée?s?|non classée?s? ailleurs|siège non précisé)$/iu;
/** Des mots seuls trop généraux pour désigner un diagnostic. */
const TROP_GENERAL = new Set([
  'adoption',
  'agression',
  'autres',
  'charbon',
  'complications',
  'conseil',
  'convalescence',
  'isolement',
  'jumeaux',
  'malformations',
  'simulateur',
  'surveillance',
  'troubles',
]);

function variantes(label: string): string[] {
  let court = label
    .replace(/\s*\[[^\]]*\]/gu, '')
    .replace(/\s*\([^)]*\)/gu, '')
    .trim();
  for (let avant = ''; avant !== court;) {
    avant = court;
    court = court.replace(QUEUES, '').trim();
  }
  return [...new Set([label, court].map(normalizeForMatch))];
}

/** Même clé au singulier et au pluriel ; la comparaison exacte suit. */
export const cleDeMot = (w: string): string =>
  w.replace(/aux$/u, 'al').replace(/[sx]$/u, '');

const prepares = new WeakMap<Referentiel, Map<string, TermeOfficiel[]>>();

/** Les termes, rangés par leur premier mot : un texte n'en essaie que peu. */
export function termesOfficiels(r: Referentiel): Map<string, TermeOfficiel[]> {
  const deja = prepares.get(r);
  if (deja) return deja;

  /** Pour un même terme, le code admis l'emporte, puis le plus court. */
  const parTexte = new Map<string, number>();
  const mieux = (a: number, b: number) => {
    const pere = (i: number) => (r.types[i] === '3' ? 1 : 0);
    return (
      pere(a) - pere(b) ||
      r.codes[a]!.length - r.codes[b]!.length ||
      // « Sans précision » (.9) est le bon défaut d'un terme nu.
      Number(r.codes[b]!.endsWith('9')) - Number(r.codes[a]!.endsWith('9'))
    );
  };
  r.labels.forEach((label, i) => {
    if (CAUSE_EXTERNE.test(r.codes[i]!) || estSupprime(label)) return;
    for (const text of variantes(label)) {
      const mots = text.split(' ');
      if (mots.length === 1 && (text.length < 4 || TROP_GENERAL.has(text)))
        continue;
      // Au-delà, c'est une définition : aucun compte-rendu ne l'écrit.
      if (mots.length > 12) continue;
      const autre = parTexte.get(text);
      if (autre === undefined || mieux(i, autre) < 0) parTexte.set(text, i);
    }
  });

  const index = new Map<string, TermeOfficiel[]>();
  for (const [text, i] of parTexte) {
    const tokens = text.split(' ');
    const cle = cleDeMot(tokens[0]!);
    const terme = {
      code: avecPoint(r.codes[i]!),
      label: r.labels[i]!,
      tokens,
      text,
    };
    const liste = index.get(cle);
    if (liste) liste.push(terme);
    else index.set(cle, [terme]);
  }
  prepares.set(r, index);
  return index;
}
