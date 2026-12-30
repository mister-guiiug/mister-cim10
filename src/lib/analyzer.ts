import { icdEntries } from '../icd10-data.js';
import { chercherDansReferentiel } from './recherche-referentiel';
import { referentielPret, trouverCode } from './referentiel';
import {
  DERIVATION_SIM,
  estDerive,
  FUZZY_THRESHOLD,
  normalizeForMatch,
  trigramSim,
  trigrams,
} from './texte';

export { normalizeForMatch, trigrams };

export const randomId = (): string =>
  typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2, 12);

/**
 * Correspondance approchée : CHAQUE mot significatif de `needles` doit trouver,
 * dans `haystack`, un mot dont il est proche par trigrammes. Rend la similarité
 * moyenne, ou `null` dès qu'un mot n'a pas de répondant.
 *
 * LA DIRECTION N'EST PAS LA MÊME AUX DEUX APPELS, et c'est voulu.
 *  - `suggestFromText` cherche un TERME du référentiel dans un compte-rendu :
 *    tous les mots du terme doivent être présents dans le texte, sinon
 *    « diabète » ferait remonter « diabète gestationnel ».
 *  - `searchIcdCodes` fait l'inverse : tous les mots de la REQUÊTE doivent être
 *    présents dans le terme. C'est ce qu'attend un champ de recherche — on tape
 *    « diabete » et on veut les cinq codes de diabète, pas seulement celui dont
 *    le libellé tient en un mot.
 * D'où des paramètres nommés par leur rôle et non par leur origine : la
 * mécanique est la même, on ne l'écrit pas deux fois.
 */
export function fuzzyTermMatch(
  needles: string[],
  haystack: { w: string; tg: Set<string>; i?: number }[]
): { avgSim: number; positions: number[] } | null {
  const significant = needles.filter(w => w.length >= 4);
  if (significant.length === 0) return null;
  let totalSim = 0;
  // Où chaque mot a trouvé son répondant : `suggestFromText` en a besoin
  // pour lire la négation autour de la mention et en montrer l'extrait.
  const positions: number[] = [];
  for (const tw of significant) {
    const twTg = trigrams(tw);
    let best = 0;
    let at = -1;
    haystack.forEach(({ w, tg, i }, idx) => {
      let sim = trigramSim(twTg, tg);
      // Une dérivation compte comme une reconnaissance sûre, sans jamais
      // égaler une correspondance littérale.
      if (sim < DERIVATION_SIM && estDerive(tw, w)) sim = DERIVATION_SIM;
      if (sim > best) {
        best = sim;
        at = i ?? idx;
      }
    });
    if (best < FUZZY_THRESHOLD) return null;
    totalSim += best;
    positions.push(at);
  }
  return { avgSim: totalSim / significant.length, positions };
}

/* -------------------------------------------------------------------------
 * Recherche manuelle d'un code — l'autre sens du même moteur.
 *
 * POURQUOI ELLE EXISTE. `suggestFromText` part du compte-rendu : elle ne sait
 * proposer que ce que le texte contient déjà. Un professionnel qui doit coter
 * un terme ABSENT du compte-rendu — une comorbidité connue, un antécédent
 * dicté autrement — n'avait aucun moyen de le trouver : le seul champ de
 * l'écran filtrait les suggestions déjà calculées. Il fallait connaître le
 * code par cœur et le saisir avec son libellé à la main.
 * ---------------------------------------------------------------------- */

/** Un résultat de recherche manuelle. */
export interface CodeSearchHit {
  code: string;
  label: string;
  /** Le libellé ou synonyme qui a répondu — dit POURQUOI le code sort. */
  matchedTerm: string;
  score: number;
  /** Correspondance approchée (frappe ou terminologie voisine). */
  fuzzy: boolean;
  /** Catégorie ou code père : le PMSI demande un code plus précis. */
  aPreciser?: boolean;
}

interface IndexedTerm {
  text: string;
  /** Les mots du terme, dans l'ordre : la lecture d'un compte-rendu. */
  tokens: string[];
  /** Les mots de trois lettres et plus, avec leurs trigrammes : la recherche. */
  words: { w: string; tg: Set<string> }[];
}

interface IndexedEntry {
  code: string;
  label: string;
  terms: IndexedTerm[];
}

/**
 * Index des trigrammes, construit UNE fois à la première recherche.
 *
 * Sans lui, chaque frappe recalculerait les trigrammes des ~2 300 mots du
 * dictionnaire. C'est quelques millisecondes — mais la
 * recherche se déclenche à chaque caractère, et le coût est exactement le même
 * à chaque fois alors que les données, elles, ne bougent jamais.
 */
interface IcdEntry {
  code: string;
  label: string;
  synonyms?: string[];
}

let searchIndex: IndexedEntry[] | null = null;

export function getSearchIndex(): IndexedEntry[] {
  if (searchIndex !== null) return searchIndex;
  searchIndex = (icdEntries as IcdEntry[]).map(e => ({
    code: e.code,
    label: e.label,
    terms: [e.label, ...(e.synonyms ?? [])]
      .map(x => normalizeForMatch(x))
      .filter(t => t.length >= 2)
      .map(text => ({
        text,
        tokens: text.split(' '),
        words: text
          .split(' ')
          .filter(w => w.length >= 3)
          .map(w => ({ w, tg: trigrams(w) })),
      })),
  }));
  return searchIndex;
}

/** Une requête qui commence par une lettre puis un chiffre vise un code. */
const CODE_QUERY = /^[A-Z][0-9]/;

/**
 * Cherche un code par son libellé, un synonyme, ou le code lui-même.
 *
 * Trois façons de répondre, dans cet ordre de confiance :
 *  1. le code (exact, puis par préfixe : « E11 » sort E11, E11.9, E11.65…) ;
 *  2. le terme CONTIENT la requête — un préfixe de terme vaut mieux qu'un
 *     fragment au milieu, et un terme court vaut mieux qu'un terme long, qui
 *     dilue la requête ;
 *  3. la correspondance approchée par trigrammes, celle de `suggestFromText`,
 *     appelée dans l'autre sens (cf. `fuzzyTermMatch`) — « diabete » sans
 *     accent, « hypertention » mal orthographié.
 *
 * Le dictionnaire des termes courants répond d'abord (« dt2 », « hta » ne sont
 * dans aucun libellé officiel), puis le référentiel complet s'il est chargé.
 *
 * @param rawQuery ce que l'utilisateur a tapé, tel quel.
 * @param limit nombre maximal de résultats rendus.
 */
export function searchIcdCodes(rawQuery: string, limit = 20): CodeSearchHit[] {
  const q = normalizeForMatch(rawQuery);
  if (q.length < 2) return [];

  const codeQuery = rawQuery.trim().toUpperCase().replace(/\s+/g, '');
  const looksLikeCode = CODE_QUERY.test(codeQuery);
  const queryWords = q.split(' ').filter(w => w.length >= 3);

  const hits: CodeSearchHit[] = [];

  for (const entry of getSearchIndex()) {
    let best: CodeSearchHit | null = null;

    if (looksLikeCode && entry.code.startsWith(codeQuery)) {
      best = {
        code: entry.code,
        label: entry.label,
        matchedTerm: entry.code,
        score: entry.code === codeQuery ? 1000 : 900 - entry.code.length,
        fuzzy: false,
      };
    }

    for (const term of entry.terms) {
      const idx = term.text.indexOf(q);
      if (idx !== -1) {
        // Un terme court touché en tête est un meilleur candidat qu'un long
        // libellé où la requête n'est qu'un mot parmi douze.
        const score =
          200 +
          (idx === 0 ? 60 : 0) +
          Math.round((100 * q.length) / term.text.length);
        if (best === null || score > best.score) {
          best = {
            code: entry.code,
            label: entry.label,
            matchedTerm: term.text,
            score,
            fuzzy: false,
          };
        }
        continue;
      }
      if (best !== null && !best.fuzzy) continue;
      const approx = fuzzyTermMatch(queryWords, term.words);
      if (approx === null) continue;
      const score = Math.round(100 * approx.avgSim);
      if (best === null || score > best.score) {
        best = {
          code: entry.code,
          label: entry.label,
          matchedTerm: term.text,
          score,
          fuzzy: true,
        };
      }
    }

    if (best !== null) hits.push(best);
  }

  const parScore = (a: CodeSearchHit, b: CodeSearchHit) =>
    b.score - a.score || a.code.localeCompare(b.code);
  const complet = referentielPret();
  if (complet === null) return hits.sort(parScore).slice(0, limit);

  const parCode = new Map<string, CodeSearchHit>();
  for (const h of hits) {
    // Un code du dictionnaire est un code COURANT : à score voisin, il passe
    // devant. Une ressemblance approchée ne double pas un libellé exact.
    const aPreciser = trouverCode(complet, h.code)?.aPreciser === true;
    parCode.set(h.code, {
      ...h,
      score: h.score + (h.fuzzy ? 0 : 30),
      ...(aPreciser ? { aPreciser } : {}),
    });
  }
  const officiels = chercherDansReferentiel(
    complet,
    q,
    looksLikeCode ? codeQuery.replace('.', '') : null,
    limit
  );
  for (const h of officiels) {
    const deja = parCode.get(h.code);
    if (!deja || (deja.fuzzy && !h.fuzzy)) parCode.set(h.code, h);
  }
  return [...parCode.values()].sort(parScore).slice(0, limit);
}
