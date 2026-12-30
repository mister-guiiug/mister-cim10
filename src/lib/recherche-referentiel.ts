/**
 * Chercher dans les 42 901 lignes du référentiel, à chaque frappe.
 *
 * Trois passes, de la plus sûre à la plus tolérante, et chacune ne joue que si
 * la précédente laisse de la place :
 *  1. le code, ou le libellé qui CONTIENT la requête telle quelle ;
 *  2. tous les mots de la requête, dans n'importe quel ordre (« fracture femur
 *     col » trouve « Fracture du col du fémur ») ;
 *  3. les fautes de frappe. Comparer la requête à chaque mot de chaque libellé
 *     coûterait trop : on la compare au VOCABULAIRE (les mots distincts), puis
 *     on relit les libellés avec les mots reconnus.
 */
import { avecPoint, type Referentiel } from './referentiel';
import { motsProches } from './texte';
import type { CodeSearchHit } from './analyzer';

/** Chapitre XX : 27 000 causes externes, presque jamais ce qu'on cherche. */
const CAUSE_EXTERNE = /^[V-Y]/;

const vocabulaires = new WeakMap<Referentiel, string[]>();
function vocabulaire(r: Referentiel): string[] {
  let v = vocabulaires.get(r);
  if (!v) {
    const mots = new Set<string>();
    for (const t of r.textes)
      for (const m of t.split(' ')) if (m.length >= 4) mots.add(m);
    v = [...mots];
    vocabulaires.set(r, v);
  }
  return v;
}

/** Tous les mots sont-ils au début d'un mot du libellé ? */
const contientMots = (texte: string, mots: string[]): boolean => {
  const t = ` ${texte}`;
  return mots.every(m => t.includes(` ${m}`));
};

export function chercherDansReferentiel(
  r: Referentiel,
  q: string,
  codeQuery: string | null,
  limite: number
): CodeSearchHit[] {
  const hits: CodeSearchHit[] = [];
  const vus = new Set<number>();
  const ajouter = (i: number, base: number, fuzzy: boolean) => {
    if (vus.has(i) || r.labels[i]!.startsWith('***')) return;
    vus.add(i);
    const aPreciser = r.types[i] === '3';
    hits.push({
      code: avecPoint(r.codes[i]!),
      label: r.labels[i]!,
      matchedTerm: r.textes[i]!,
      score:
        base - (CAUSE_EXTERNE.test(r.codes[i]!) ? 60 : 0) - (aPreciser ? 5 : 0),
      fuzzy,
      ...(aPreciser ? { aPreciser } : {}),
    });
  };

  if (codeQuery !== null) {
    r.codes.forEach((c, i) => {
      if (c.startsWith(codeQuery))
        ajouter(i, c === codeQuery ? 1000 : 900 - c.length, false);
    });
  }
  // Deux ou trois lettres au milieu d'un mot ne veulent rien dire : « hta »
  // sortait l'exophtalmie. On les cherche en début de mot.
  const debutDeMot = q.length < 4;
  r.textes.forEach((t, i) => {
    const ou = debutDeMot ? ` ${t}`.indexOf(` ${q}`) : t.indexOf(q);
    if (ou !== -1) {
      const part = Math.round((100 * q.length) / t.length);
      ajouter(i, 200 + (ou === 0 ? 60 : 0) + part, false);
    }
  });
  const mots = q.split(' ').filter(m => m.length >= 2);
  if (hits.length < limite && mots.length > 1) {
    r.textes.forEach((t, i) => {
      if (contientMots(t, mots))
        ajouter(i, 140 + Math.round((50 * q.length) / t.length), false);
    });
  }
  const longs = mots.filter(m => m.length >= 4);
  if (hits.length === 0 && longs.length > 0) {
    const reconnus = longs.map(m => motsProches(m, vocabulaire(r)));
    if (reconnus.every(l => l.length > 0)) {
      r.textes.forEach((t, i) => {
        const presents = new Set(t.split(' '));
        if (reconnus.every(l => l.some(m => presents.has(m))))
          ajouter(i, 80 + Math.round((20 * q.length) / t.length), true);
      });
    }
  }
  return hits
    .sort((a, b) => b.score - a.score || a.code.localeCompare(b.code))
    .slice(0, limite);
}
