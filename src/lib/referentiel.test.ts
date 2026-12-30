import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { icdEntries } from '../icd10-data.js';
import { searchIcdCodes } from './analyzer';
import { verifierCode } from './code-format';
import { getFamily } from './icd-hierarchy';
import {
  chargerReferentiel,
  etatReferentiel,
  FICHIER_REFERENTIEL,
  installerReferentiel,
  lireReferentiel,
  trouverCode,
  type Referentiel,
} from './referentiel';
import { suggestFromText } from './suggestions';
import { cleDeMot, termesOfficiels } from './termes-officiels';
import { normalizeForMatch } from './texte';

/**
 * LE VRAI FICHIER, pas un extrait : ce que ces tests tiennent, c'est que
 * l'application montre ce que l'ATIH a publié.
 */
const octets = readFileSync(`public/${FICHIER_REFERENTIEL}`);
let r: Referentiel;

beforeAll(async () => {
  r = await lireReferentiel(octets);
  installerReferentiel(r);
});
afterAll(() => installerReferentiel(null));

describe('le fichier de l’ATIH', () => {
  it('est livré intact, à l’empreinte annoncée dans LISEZMOI.txt', () => {
    const empreinte = createHash('sha256').update(octets).digest('hex');
    expect(empreinte).toBe(
      'bf17ad53042316beeacca2a02d7fe429dce33adeaf417fc918904e0e49c4e729'
    );
    expect(readFileSync('public/referentiel/LISEZMOI.txt', 'utf8')).toContain(
      empreinte
    );
  });

  it('se lit en entier, accents compris', () => {
    expect(r.codes).toHaveLength(42_901);
    expect(trouverCode(r, 'A00.0')?.label).toBe(
      'Choléra à Vibrio cholerae 01, biovar cholerae'
    );
    expect(trouverCode(r, 'R53.+0')?.label).toBe(
      "Altération [baisse] de l'état général"
    );
  });

  it('tronqué, il est refusé : un code manquant passerait pour inexistant', async () => {
    await expect(lireReferentiel(octets.subarray(0, 1000))).rejects.toThrow(
      /incomplet/
    );
  });
});

describe('le dictionnaire des termes courants suit l’ATIH', () => {
  it.each(icdEntries.map(e => [e.code, e.label]))(
    '%s porte le libellé officiel',
    (code, label) => {
      const officiel = trouverCode(r, code);
      expect(officiel?.label).toBe(label);
      expect(officiel?.supprime).toBe(false);
    }
  );

  it('aucun synonyme n’est le nom officiel d’une AUTRE catégorie', () => {
    const index = termesOfficiels(r);
    const ecarts = icdEntries.flatMap(e =>
      e.synonyms.flatMap(s => {
        const text = normalizeForMatch(s);
        const t = index
          .get(cleDeMot(text.split(' ')[0]!))
          ?.find(x => x.text === text);
        return t && t.code.slice(0, 3) !== e.code.slice(0, 3)
          ? [`${s} : ${e.code} au lieu de ${t.code} (${t.label})`]
          : [];
      })
    );
    expect(ecarts).toEqual([]);
  });
});

describe('chercher dans toute la classification', () => {
  const codes = (q: string) => searchIcdCodes(q, 12).map(h => h.code);

  it('trouve ce que le dictionnaire courant ignore', () => {
    expect(codes('rougeole')).toContain('B05.9');
    expect(codes('maladie de lyme')[0]).toBe('A69.2');
  });

  it('garde les termes courants en tête', () => {
    expect(codes('dt2')[0]).toBe('E11.9');
    expect(codes('hta')[0]).toBe('I10');
    expect(codes('diabète').slice(0, 3)).toEqual(
      expect.arrayContaining(['E10.9', 'E11.9'])
    );
  });

  it('accepte les mots dans le désordre et une faute de frappe', () => {
    expect(codes('fracture femur col')).toContain('S72.00');
    expect(codes('rougeolle')).toContain('B05.9');
  });

  it('descend sous une catégorie, avec ou sans point', () => {
    expect(codes('E11.9')).toEqual(['E11.9', 'E11.90', 'E11.98']);
    expect(codes('e119')).toEqual(['E11.9', 'E11.90', 'E11.98']);
  });

  it('dit qu’une catégorie est à préciser, et tait les codes retirés', () => {
    const [categorie, precis] = searchIcdCodes('E11.9');
    expect(categorie?.aPreciser).toBe(true);
    expect(precis?.aPreciser).toBeUndefined();
    expect(codes('A90')).toEqual([]);
  });

  it('trois lettres ne se cherchent pas au milieu d’un mot', () => {
    expect(searchIcdCodes('hta').some(h => /phtalmi/.test(h.label))).toBe(
      false
    );
  });

  it('« pneumopathie » ne rend que des pneumopathies', () => {
    // Un synonyme composé (« pneumopathie hypoxémiante ») y glissait J96.0,
    // l'insuffisance respiratoire. « hypoxémiante » seul la trouve toujours.
    const hits = searchIcdCodes('pneumopathie', 12);
    expect(hits).toHaveLength(12);
    expect(hits.filter(h => !/pneumopathie/i.test(h.label))).toEqual([]);
    expect(codes('hypoxémiante')).toContain('J96.0');
  });
});

describe('contrôler un code saisi', () => {
  it('reconnaît un code absent du dictionnaire courant', () => {
    expect(verifierCode('e1190')).toMatchObject({
      code: 'E11.90',
      complet: true,
      aPreciser: false,
      proches: [],
      reference: {
        label: 'Diabète sucré de type 2 insulinotraité, sans complication',
      },
    });
  });

  it('une catégorie propose ses précisions', () => {
    const v = verifierCode('E11.9');
    expect(v).toMatchObject({ aPreciser: true });
    expect(v.statut === 'valide' && v.proches.map(p => p.code)).toEqual([
      'E11.90',
      'E11.98',
    ]);
  });

  it('un code retiré est dit retiré ; un code américain, absent', () => {
    expect(verifierCode('A90')).toMatchObject({ supprime: true });
    expect(verifierCode('E11.65')).toMatchObject({
      statut: 'valide',
      reference: null,
      complet: true,
    });
  });

  it('les apparentés sont ceux de la vraie catégorie', () => {
    const { parent, siblings } = getFamily('J45.9');
    expect(parent?.label).toBe('Asthme');
    expect(siblings.map(s => s.code)).toEqual(['J45.0', 'J45.1', 'J45.8']);
  });
});

describe('analyser un compte-rendu', () => {
  const codes = (texte: string) => suggestFromText(texte).map(s => s.code);

  it('reconnaît un libellé officiel écrit comme on l’écrit', () => {
    expect(codes('Enfant de 5 ans, varicelle et impétigo.')).toEqual(
      expect.arrayContaining(['B01.9', 'L01.0'])
    );
    expect(codes('Hépatite virale chronique C.')).toContain('B18.2');
    expect(codes('Toux.')).toContain('R05');
  });

  it('le terme le plus long l’emporte sur celui qu’il contient', () => {
    expect(codes('Migraine avec aura.')).toEqual(['G43.1']);
    expect(codes('Douleur thoracique.')).not.toContain('R52.9');
  });

  it('une ressemblance cède devant un nom exact', () => {
    expect(codes('Varicelle.')).toEqual(['B01.9']);
  });

  it('respecte la négation et l’antécédent', () => {
    expect(codes('Pas de méningite.')).toEqual([]);
    expect(suggestFromText('ATCD de rougeole.')[0]).toMatchObject({
      code: 'B05.9',
      contexte: 'antecedent',
    });
  });

  it('propose le code admis plutôt que sa catégorie', () => {
    expect(codes('Carie dentaire.')).toEqual(['K02.9']);
  });

  it('un mot seul ne dépasse pas une confiance moyenne', () => {
    expect(suggestFromText('Rougeole.')[0]?.confidence).toBeLessThanOrEqual(
      0.5
    );
  });
});

describe('charger', () => {
  it('un échec laisse les termes courants répondre, et se réessaie', async () => {
    installerReferentiel(null);
    const reseau = vi
      .fn()
      .mockResolvedValueOnce(new Response('', { status: 503 }))
      .mockResolvedValueOnce(new Response(new Uint8Array(octets)));
    vi.stubGlobal('fetch', reseau);
    try {
      expect(await chargerReferentiel()).toBeNull();
      expect(etatReferentiel()).toBe('echec');
      expect(searchIcdCodes('hta')[0]?.code).toBe('I10');

      // Deux demandes en même temps, un seul téléchargement.
      await Promise.all([chargerReferentiel(), chargerReferentiel()]);
      expect(etatReferentiel()).toBe('pret');
      expect(reseau).toHaveBeenCalledTimes(2);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
