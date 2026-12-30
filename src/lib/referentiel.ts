/**
 * LE RÉFÉRENTIEL COMPLET : la CIM-10 FR à usage PMSI publiée par l'ATIH.
 *
 * LE FICHIER EST LIVRÉ INTACT, à l'octet près (`public/referentiel/`). Ni
 * trié, ni converti au build : c'est la condition de sa réutilisation, et
 * c'est aussi ce qui permet de prouver, par une empreinte, que l'application
 * montre bien ce que l'ATIH a publié. Tout ce qui suit se calcule en mémoire.
 *
 * IL N'EST PAS DANS LE JAVASCRIPT, ni dans le précache : 7 Mo (0,6 Mo
 * transférés) que tout visiteur paierait avant de voir l'écran. Il est chargé
 * au repos, ou dès qu'on cherche un code, puis gardé sur l'appareil pour
 * répondre hors connexion. Tant qu'il n'est pas là, le dictionnaire des termes
 * courants (`icd10-data.ts`) répond seul, et l'écran le dit.
 */
import { normalizeForMatch } from './texte';
import type { ICD10Code } from '../types/index';

export const VERSION_REFERENTIEL = '2027';
export const SOURCE_REFERENTIEL =
  'https://www.atih.sante.fr/recueillir-les-donnees/guides-et-documentations/cim-10-2027-nomenclature-au-format-texte';
export const FICHIER_REFERENTIEL = 'referentiel/cim10-fr-2027.txt';
/** Un fichier tronqué ferait croire qu'un code n'existe pas : on compte. */
export const LIGNES_REFERENTIEL = 42_901;

const CACHE = 'cim10-referentiel';

export interface Referentiel {
  /** Sans point, comme dans le fichier : `E1190`, `R53+0`. */
  codes: string[];
  /** Le libellé complet, mot pour mot. */
  labels: string[];
  /** Champ « Type MCO/HAD » : 3 = catégorie ou code père, non admis tel quel. */
  types: string[];
  /** Libellés normalisés pour la recherche. */
  textes: string[];
  parCode: Map<string, number>;
  parCategorie: Map<string, number[]>;
}

export type EtatReferentiel = 'absent' | 'chargement' | 'pret' | 'echec';

let referentiel: Referentiel | null = null;
let etat: EtatReferentiel = 'absent';
let enCours: Promise<Referentiel | null> | null = null;
const ecouteurs = new Set<() => void>();

function passerA(suivant: EtatReferentiel): void {
  etat = suivant;
  for (const f of ecouteurs) f();
}

export const etatReferentiel = (): EtatReferentiel => etat;
/** Le référentiel s'il est en mémoire ; sinon `null`, sans le charger. */
export const referentielPret = (): Referentiel | null => referentiel;
export function abonnerReferentiel(f: () => void): () => void {
  ecouteurs.add(f);
  return () => ecouteurs.delete(f);
}

/** `E1190` → `E11.90`. */
export const avecPoint = (code: string): string =>
  code.length > 3 ? `${code.slice(0, 3)}.${code.slice(3)}` : code;
export const sansPoint = (code: string): string => code.replace('.', '');

/** Rend la main au navigateur : la lecture ne doit pas figer une frappe. */
const souffler = () => new Promise<void>(r => setTimeout(r, 0));

/** Lit le fichier de l'ATIH. Lève s'il n'est pas celui qu'on attend. */
export async function lireReferentiel(
  octets: ArrayBuffer | Uint8Array,
  lignesAttendues = LIGNES_REFERENTIEL
): Promise<Referentiel> {
  const lignes = new TextDecoder('windows-1252')
    .decode(octets)
    .split('\r\n')
    .filter(l => l !== '');
  if (lignes.length !== lignesAttendues) {
    throw new Error(
      `Référentiel incomplet : ${lignes.length} lignes au lieu de ${lignesAttendues}`
    );
  }
  const r: Referentiel = {
    codes: [],
    labels: [],
    types: [],
    textes: [],
    parCode: new Map(),
    parCategorie: new Map(),
  };
  for (const [i, ligne] of lignes.entries()) {
    if (i % 3000 === 2999) await souffler();
    const champs = ligne.split('|');
    if (champs.length !== 6) throw new Error(`Ligne ${i + 1} illisible`);
    const code = champs[0]!.trim();
    r.codes.push(code);
    r.types.push(champs[1]!);
    r.labels.push(champs[5]!);
    r.textes.push(normalizeForMatch(champs[5]!));
    r.parCode.set(code, i);
    const categorie = code.slice(0, 3);
    const freres = r.parCategorie.get(categorie);
    if (freres) freres.push(i);
    else r.parCategorie.set(categorie, [i]);
  }
  return r;
}

/** Du stockage de l'appareil si possible, du réseau sinon. */
async function obtenirOctets(): Promise<ArrayBuffer> {
  const url = `${import.meta.env.BASE_URL}${FICHIER_REFERENTIEL}`;
  // `caches` manque hors contexte sécurisé, et peut lever en navigation privée.
  const cache =
    typeof caches === 'undefined'
      ? null
      : await caches.open(CACHE).catch(() => null);
  const garde = await cache?.match(url).catch(() => undefined);
  if (garde) return garde.arrayBuffer();

  const reponse = await fetch(url);
  if (!reponse.ok) throw new Error(`Référentiel : HTTP ${reponse.status}`);
  const copie = reponse.clone();
  const octets = await reponse.arrayBuffer();
  if (cache) {
    // Rangé sans attendre, et sans conséquence s'il n'y a plus de place.
    void (async () => {
      for (const ancienne of await cache.keys()) await cache.delete(ancienne);
      await cache.put(url, copie);
    })().catch(() => undefined);
  }
  return octets;
}

/**
 * Charge le référentiel, une seule fois. Ne lève jamais : un échec laisse le
 * dictionnaire courant répondre, et l'appel suivant réessaie.
 */
export function chargerReferentiel(): Promise<Referentiel | null> {
  if (referentiel) return Promise.resolve(referentiel);
  if (enCours) return enCours;
  passerA('chargement');
  enCours = obtenirOctets()
    .then(o => lireReferentiel(o))
    .then(r => {
      installerReferentiel(r);
      return r;
    })
    .catch(async () => {
      // Un fichier gardé mais illisible ne doit pas condamner l'appareil.
      if (typeof caches !== 'undefined')
        await caches.delete(CACHE).catch(() => false);
      passerA('echec');
      return null;
    })
    .finally(() => {
      enCours = null;
    });
  return enCours;
}

/** Met un référentiel en service (`null` le retire : pour les tests). */
export function installerReferentiel(r: Referentiel | null): void {
  referentiel = r;
  passerA(r ? 'pret' : 'absent');
}

/** Le code a été retiré de la classification : l'ATIH préfixe son libellé. */
export const estSupprime = (label: string): boolean => label.startsWith('***');

/** Un code du référentiel, avec ce que l'ATIH en dit. */
export interface CodeOfficiel extends ICD10Code {
  /** Catégorie ou code père : le PMSI demande un code plus précis. */
  aPreciser: boolean;
  supprime: boolean;
}

export function codeA(r: Referentiel, i: number): CodeOfficiel {
  const label = r.labels[i]!;
  return {
    code: avecPoint(r.codes[i]!),
    label,
    aPreciser: r.types[i] === '3',
    supprime: estSupprime(label),
  };
}

export function trouverCode(r: Referentiel, code: string): CodeOfficiel | null {
  const i = r.parCode.get(sansPoint(code));
  return i === undefined ? null : codeA(r, i);
}

/** Les codes ADMIS de la même catégorie, dans l'ordre de la classification. */
export function codesDeCategorie(r: Referentiel, code: string): CodeOfficiel[] {
  return (r.parCategorie.get(sansPoint(code).slice(0, 3)) ?? [])
    .map(i => codeA(r, i))
    .filter(c => !c.aPreciser && !c.supprime)
    .sort((a, b) => a.code.localeCompare(b.code));
}
