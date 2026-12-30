/**
 * Le dictionnaire des TERMES COURANTS : les mots d'un compte-rendu (« hta »,
 * « avc ischémique ») et le code de la CIM-10 FR auquel ils mènent.
 *
 * Ce n'est plus LE référentiel : celui-ci est le fichier de l'ATIH, livré
 * intact (`public/referentiel/`, chargé par `lib/referentiel.ts`). Ce
 * dictionnaire apporte ce que le fichier n'a pas, les synonymes, et répond
 * seul tant que le fichier n'est pas chargé.
 *
 * LE LIBELLÉ EST CELUI DE L'ATIH, MOT POUR MOT, et un test le vérifie. Les
 * libellés étaient écrits à la main ; comparés au fichier officiel le
 * 30/12/2026, plusieurs menaient à une autre maladie : `I49.5` disait
 * « Syndrome du QT long » (c'est le dysfonctionnement sinusal), `Z95.1`
 * « implant cardiaque » (c'est un pontage), `O99.6` « système nerveux »
 * (c'est l'appareil digestif). Cinq codes n'existaient pas en France.
 *
 * AJOUTER UN SYNONYME : seulement si le libellé officiel du code le dit.
 */
export const icdEntries = [
  {
    code: 'I10',
    label: 'Hypertension essentielle (primitive)',
    synonyms: ['hypertension artérielle', 'hta', 'hypertendu', 'hypertension'],
  },
  {
    code: 'I11.9',
    label:
      'Cardiopathie hypertensive, sans insuffisance cardiaque (congestive)',
    synonyms: ['cardiopathie hypertensive'],
  },
  {
    code: 'I20.9',
    label: 'Angine de poitrine, sans précision',
    synonyms: ['angor', 'angine de poitrine', 'douleur thoracique angineuse'],
  },
  {
    code: 'I21.9',
    label:
      'Infarctus (aigu) du myocarde sans précision, prise en charge non précisée',
    synonyms: ['infarctus', 'iam', 'idm', 'crise cardiaque'],
  },
  {
    code: 'I25.1',
    label: 'Cardiopathie artérioscléreuse',
    synonyms: ['coronaropathie', 'maladie coronarienne', 'sténose coronaire'],
  },
  {
    code: 'I48.0',
    label: 'Fibrillation auriculaire paroxystique',
    synonyms: ['fibrillation auriculaire paroxystique'],
  },
  {
    code: 'I48.9',
    label: 'Fibrillation et flutter auriculaires, sans précision',
    synonyms: [
      'fibrillation auriculaire',
      'fibrillation atriale',
      'arythmie auriculaire',
      'flutter auriculaire',
    ],
  },
  {
    code: 'I50.0',
    label: 'Insuffisance cardiaque congestive',
    synonyms: [
      'insuffisance cardiaque',
      'icc',
      'œdème pulmonaire cardiogénique',
    ],
  },
  {
    code: 'I63.9',
    label: 'Infarctus cérébral, sans précision',
    synonyms: ['ictus ischémique', 'avc ischémique', 'infarctus cérébral'],
  },
  {
    code: 'I64',
    label:
      'Accident vasculaire cérébral, non précisé comme étant hémorragique ou par infarctus',
    synonyms: ['avc', 'accident vasculaire'],
  },
  {
    code: 'E11.9',
    label: 'Diabète sucré de type 2, sans complication',
    synonyms: ['diabète type 2', 'dt2', 'diabète insulinorésistant'],
  },
  {
    code: 'E11.6',
    label: 'Diabète sucré de type 2, avec autres complications précisées',
    synonyms: [],
  },
  {
    code: 'E10.9',
    label: 'Diabète sucré de type 1, sans complication',
    synonyms: ['diabète type 1', 'dt1', 'diabète insulinodépendant'],
  },
  {
    code: 'E78.5',
    label: 'Hyperlipidémie, sans précision',
    synonyms: ['dyslipidémie', 'hyperlipidémie'],
  },
  {
    code: 'E78.0',
    label: 'Hypercholestérolémie essentielle',
    synonyms: ['hypercholestérolémie'],
  },
  {
    code: 'E03.9',
    label: 'Hypothyroïdie, sans précision',
    synonyms: ['hypothyroïdie', 'thyroïde paresseuse'],
  },
  {
    code: 'E05.9',
    label: 'Thyréotoxicose, sans précision',
    synonyms: ['hyperthyroïdie'],
  },
  {
    code: 'E05.0',
    label: 'Thyréotoxicose avec goitre diffus',
    synonyms: ['maladie de basedow', 'basedow'],
  },
  {
    code: 'J44.1',
    label:
      'Maladie pulmonaire obstructive chronique avec épisodes aigus, sans précision',
    synonyms: ['exacerbation de bpco', 'bpco exacerbée', 'bpco décompensée'],
  },
  {
    code: 'J44.9',
    label: 'Maladie pulmonaire obstructive chronique, sans précision',
    synonyms: ['bpco', 'bronchopneumopathie chronique'],
  },
  {
    code: 'J18.9',
    label: 'Pneumopathie, sans précision',
    synonyms: [
      'pneumonie',
      'infection pulmonaire',
      'pneumopathie',
      'pneumopatgie',
      'pneumonie aigue',
      'pneumopathie infectieuse',
    ],
  },
  {
    code: 'J96.0',
    label: 'Insuffisance respiratoire aiguë',
    synonyms: [
      'insuffisance respiratoire aigue',
      'insuffisance respiratoire aiguë',
      'hypoxemie',
      'hypoxémie',
      'hypoxemiante',
      'hypoxémiante',
      'detresse respiratoire',
      'détresse respiratoire',
    ],
  },
  {
    code: 'N17.9',
    label: 'Insuffisance rénale aiguë, sans précision',
    synonyms: [
      'insuffisance renale aigue',
      'insuffisance rénale aiguë',
      'insuffisance renale aiguë',
      'ira',
      'ira aigue',
      'dysfonction renale aigue',
      'lésion renale aigue',
    ],
  },
  {
    code: 'R57.2',
    label: 'Choc septique',
    synonyms: [
      'choc septique',
      'choc infectieux',
      'septic shock',
      'etat de choc septique',
      'état de choc septique',
    ],
  },
  {
    code: 'A41.9',
    label: 'Sepsis, sans précision',
    synonyms: [
      'sepsis',
      'septicemie',
      'septicémie',
      'infection generalisee severe',
      'etat septique',
      'état septique',
    ],
  },
  {
    code: 'J00',
    label: 'Rhinopharyngite (aiguë) [rhume banal]',
    synonyms: ['rhinopharyngite', 'rhume'],
  },
  {
    code: 'J06.9',
    label: 'Infection des voies respiratoires supérieures, sans précision',
    synonyms: ['ivrs', 'refroidissement'],
  },
  {
    code: 'K21.9',
    label: 'Reflux gastro-oesophagien (sans oesophagite)',
    synonyms: ['rgp', 'reflux gastro-œsophagien', 'brûlures estomac'],
  },
  { code: 'K29.7', label: 'Gastrite, sans précision', synonyms: ['gastrite'] },
  {
    code: 'K59.1',
    label: 'Diarrhée fonctionnelle',
    synonyms: ['diarrhée', 'trouble fonctionnel intestinal'],
  },
  {
    code: 'K80.2',
    label: 'Calcul de la vésicule biliaire (sans cholécystite)',
    synonyms: ['lithiase biliaire', 'calcul biliaire', 'colique hépatique'],
  },
  {
    code: 'N18.9',
    label: 'Maladie rénale chronique, sans précision',
    synonyms: [
      'irc',
      'insuffisance rénale chronique',
      'maladie rénale chronique',
    ],
  },
  {
    code: 'N39.0',
    label: 'Infection des voies urinaires, siège non précisé',
    synonyms: ['infection urinaire', 'ivu'],
  },
  {
    code: 'M54.5',
    label: 'Lombalgie basse',
    synonyms: ['lombalgie', 'mal de dos', 'douleur lombaire'],
  },
  {
    code: 'M79.7',
    label: 'Fibromyalgie',
    synonyms: ['fibromyalgie', 'syndrome fibromyalgique'],
  },
  {
    code: 'G43.9',
    label: 'Migraine, sans précision',
    synonyms: ['migraine', 'céphalée migraineuse'],
  },
  {
    code: 'G44.2',
    label: 'Céphalée dite de tension',
    synonyms: ['céphalée de tension', 'mal de tête tension'],
  },
  {
    code: 'F32.9',
    label: 'Épisode dépressif, sans précision',
    synonyms: ['dépression', 'épisode dépressif'],
  },
  {
    code: 'F41.1',
    label: 'Anxiété généralisée',
    synonyms: ['tag', 'anxiété généralisée'],
  },
  {
    code: 'F41.9',
    label: 'Trouble anxieux, sans précision',
    synonyms: ['trouble anxieux', 'anxiété'],
  },
  {
    code: 'F43.1',
    label: 'État de stress post-traumatique',
    synonyms: ['tspt', 'stress post traumatique'],
  },
  {
    code: 'B34.9',
    label: 'Infection virale, sans précision',
    synonyms: ['virose', 'infection virale'],
  },
  {
    code: 'A09.9',
    label: "Gastroentérites et colites d'origine non précisée",
    synonyms: ['gastro entérite', 'gastro', 'gastro-enterite'],
  },
  {
    code: 'L20.9',
    label: 'Dermite atopique, sans précision',
    synonyms: ['dermatite atopique'],
  },
  {
    code: 'L30.9',
    label: 'Dermite, sans précision',
    synonyms: ['dermatite', 'eczéma non spécifié', 'eczéma'],
  },
  {
    code: 'H10.9',
    label: 'Conjonctivite, sans précision',
    synonyms: ['conjonctivite'],
  },
  {
    code: 'H66.9',
    label: 'Otite moyenne, sans précision',
    synonyms: ['otite', 'infection oreille'],
  },
  {
    code: 'R50.9',
    label: 'Fièvre, sans précision',
    synonyms: ['fièvre', 'hyperthermie', 'température élevée'],
  },
  {
    code: 'R06.0',
    label: 'Dyspnée',
    synonyms: ['dyspnée', 'essoufflement', 'difficulté respiratoire'],
  },
  {
    code: 'R10.4',
    label: 'Douleurs abdominales, autres et non précisées',
    synonyms: ['douleur abdominale', 'mal au ventre'],
  },
  { code: 'R51', label: 'Céphalée', synonyms: ['céphalée', 'mal de tête'] },
  {
    code: 'R53',
    label: 'Malaise et fatigue',
    synonyms: ['asthénie', 'fatigue', 'faiblesse générale'],
  },
  {
    code: 'Z00.8',
    label: 'Autres examens généraux',
    synonyms: ['bilan de santé', 'visite médicale'],
  },
  {
    code: 'Z09.8',
    label:
      "Examen de contrôle après d'autres traitements pour d'autres affections",
    synonyms: ['suivi post thérapeutique'],
  },
  {
    code: 'C34.9',
    label: 'Tumeur maligne de bronche ou du poumon, sans précision',
    synonyms: ['cancer du poumon', 'carcinome pulmonaire'],
  },
  {
    code: 'C50.9',
    label: 'Tumeur maligne du sein, sans précision',
    synonyms: ['cancer du sein', 'carcinome mammaire'],
  },
  {
    code: 'C61',
    label: 'Tumeur maligne de la prostate',
    synonyms: ['cancer de la prostate', 'adénocarcinome prostatique'],
  },
  {
    code: 'D64.9',
    label: 'Anémie, sans précision',
    synonyms: ['anémie', 'anémie non spécifiée'],
  },
  {
    code: 'D50.9',
    label: 'Anémie par carence en fer, sans précision',
    synonyms: ['anémie ferriprive'],
  },
  {
    code: 'S72.0',
    label: 'Fracture du col du fémur',
    synonyms: ['fracture col fémoral', 'fracture hanche'],
  },
  {
    code: 'T14.9',
    label: 'Lésion traumatique, sans précision',
    synonyms: ['traumatisme', 'blessure non spécifiée'],
  },
  {
    code: 'U07.1',
    label: 'Maladie à coronavirus 2019 [COVID-19]',
    synonyms: ['covid', 'covid-19', 'coronavirus sars-cov-2'],
  },
  {
    code: 'F10.2',
    label:
      "Troubles mentaux et du comportement liés à l'utilisation d'alcool : syndrome de dépendance",
    synonyms: ['alcoolisme', 'dépendance alcoolique'],
  },
  {
    code: 'F17.2',
    label:
      "Troubles mentaux et du comportement liés à l'utilisation de tabac : syndrome de dépendance",
    synonyms: ['tabagisme', 'dépendance tabac', 'sevrage tabagique'],
  },
  {
    code: 'I67.9',
    label: 'Maladie cérébrovasculaire, sans précision',
    synonyms: ['maladie vasculaire cérébrale'],
  },
  {
    code: 'G40.9',
    label: 'Épilepsie, sans précision',
    synonyms: ['épilepsie', 'crise d épilepsie'],
  },
  {
    code: 'N40',
    label: 'Hyperplasie de la prostate',
    synonyms: ['adénome prostatique', 'hypertrophie prostate'],
  },
  {
    code: 'K57.3',
    label: 'Diverticulose du côlon, (sans perforation ni abcès)',
    synonyms: ['diverticulose', 'diverticules coliques'],
  },
  {
    code: 'M17.9',
    label: 'Gonarthrose, sans précision',
    synonyms: ['gonarthrose', 'arthrose genou'],
  },
  {
    code: 'M19.9',
    label: 'Arthrose, sans précision',
    synonyms: ['arthrose', 'arthrite dégénérative'],
  },
  { code: 'H40.9', label: 'Glaucome, sans précision', synonyms: ['glaucome'] },
  {
    code: 'H81.1',
    label: 'Vertige bénin paroxystique',
    synonyms: ['vertige positionnel', 'vppb'],
  },
  {
    code: 'E66.9',
    label: 'Obésité, sans précision',
    synonyms: ['obésité', 'surpoids sévère'],
  },
  {
    code: 'F90.0',
    label: "Perturbation de l'activité et de l'attention",
    synonyms: ['tdah', 'hyperactivité', 'trouble attention'],
  },
  {
    code: 'G47.0',
    label: "Troubles de l'endormissement et du maintien du sommeil [insomnies]",
    synonyms: ['insomnie', 'trouble du sommeil'],
  },
  {
    code: 'K25.9',
    label:
      "Ulcère de l'estomac non précisé comme étant aigu ou chronique, sans hémorragie ni perforation",
    synonyms: ['ulcère gastrique', 'ulcère estomac'],
  },
  {
    code: 'K26.9',
    label:
      'Ulcère du duodénum non précisé comme étant aigu ou chronique, sans hémorragie ni perforation',
    synonyms: ['ulcère duodénal'],
  },
  {
    code: 'J45.9',
    label: 'Asthme, sans précision',
    synonyms: ['asthme', 'crise d asthme'],
  },
  {
    code: 'B02.9',
    label: 'Zona (sans complication)',
    synonyms: ['zona', 'herpès zoster'],
  },
  { code: 'A46', label: 'Érysipèle', synonyms: ['érysipèle'] },
  {
    code: 'L03.9',
    label: 'Phlegmon, sans précision',
    synonyms: ['cellulite infectieuse', 'infection tissus mous'],
  },
  {
    code: 'I83.9',
    label: 'Varices des membres inférieurs sans ulcère ou inflammation',
    synonyms: ['varices', 'varices jambes'],
  },
  {
    code: 'K92.2',
    label: 'Hémorragie gastro-intestinale, sans précision',
    synonyms: ['hémorragie digestive'],
  },
  { code: 'K92.1', label: 'Mélaena', synonyms: ['méléna', 'melaena'] },
  {
    code: 'R07.4',
    label: 'Douleur thoracique, sans précision',
    synonyms: ['douleur thoracique', 'douleur poitrine'],
  },
  {
    code: 'T78.4',
    label: 'Allergie, sans précision',
    synonyms: ['allergie', 'réaction allergique'],
  },
  {
    code: 'Z95.1',
    label: "Présence d'un pontage aorto-coronaire",
    synonyms: ['pontage coronarien'],
  },
  {
    code: 'Z95.5',
    label: "Présence d'implant et de greffe vasculaires coronaires",
    synonyms: ['stent coronaire'],
  },
  {
    code: 'Z95.0',
    label: 'Présence de dispositifs électroniques cardiaques',
    synonyms: [
      'pacemaker',
      'stimulateur cardiaque',
      'défibrillateur implantable',
    ],
  },
  {
    code: 'E87.1',
    label: 'Hypo-osmolarité et hyponatrémie',
    synonyms: ['hyponatremie', 'hyponatrémie', 'natremie basse'],
  },
  {
    code: 'E87.5',
    label: 'Hyperkaliémie',
    synonyms: ['hyperkaliemie', 'hyperkaliémie', 'potassium eleve'],
  },
  {
    code: 'E86',
    label: 'Hypovolémie',
    synonyms: [
      'deshydratation',
      'déshydratation',
      'hypovolemie',
      'hypovolémie',
    ],
  },
  {
    code: 'E89.0',
    label: 'Hypothyroïdie après un acte à visée diagnostique et thérapeutique',
    synonyms: ['hypothyroidie post operatoire'],
  },
  {
    code: 'R73.9',
    label: 'Hyperglycémie, sans précision',
    synonyms: ['hyperglycemie', 'hyperglycémie', 'glycemie elevee'],
  },
  {
    code: 'E16.2',
    label: 'Hypoglycémie, sans précision',
    synonyms: ['hypoglycemie', 'hypoglycémie', 'glycemie basse'],
  },
  {
    code: 'I47.2',
    label: 'Tachycardie ventriculaire',
    synonyms: ['tachycardie ventriculaire', 'tv', 'arythmie ventriculaire'],
  },
  {
    code: 'I49.5',
    label: 'Syndrome de dysfonctionnement sinusal',
    synonyms: ['dysfonction sinusale'],
  },
  {
    code: 'I26.9',
    label: 'Embolie pulmonaire, (sans mention de coeur pulmonaire aigu)',
    synonyms: [
      'embolie pulmonaire',
      'embolie pulmonaire aigue',
      'thrombo embolie pulmonaire',
    ],
  },
  {
    code: 'I71.4',
    label: 'Anévrisme aortique abdominal, sans mention de rupture',
    synonyms: ['anévrisme aorte abdominale', 'anévrisme aortique abdominal'],
  },
  {
    code: 'I71.9',
    label:
      'Anévrisme aortique de localisation non précisée, (sans mention de rupture)',
    synonyms: ['anévrisme aortique', 'anévrisme de l aorte'],
  },
  {
    code: 'I71.0',
    label: "Dissection de l'aorte [toute localisation]",
    synonyms: ['dissection aortique'],
  },
  {
    code: 'I95.1',
    label: 'Hypotension orthostatique',
    synonyms: ['hypotension orthostatique', 'malaise orthostatique'],
  },
  {
    code: 'I89.0',
    label: 'Lymphoedème, non classé ailleurs',
    synonyms: ['lymphoedeme', 'lymphœdème', 'œdeme lymphatique'],
  },
  {
    code: 'I80.2',
    label:
      "Phlébite et thrombophlébite d'autres vaisseaux profonds (des membres inférieurs)",
    synonyms: ['thrombose veineuse profonde', 'tvp'],
  },
  {
    code: 'I80.3',
    label: 'Phlébite et thrombophlébite des membres inférieurs, sans précision',
    synonyms: ['phlébite', 'thrombophlébite'],
  },
  {
    code: 'G45.9',
    label: 'Accident ischémique cérébral transitoire, sans précision',
    synonyms: ['ait', 'accident ischemique transitoire', 'micro avc'],
  },
  {
    code: 'G93.1',
    label: 'Lésion cérébrale anoxique, non classée ailleurs',
    synonyms: ['anoxie cerebrale', 'encéphalopathie hypoxique'],
  },
  {
    code: 'G35',
    label: 'Sclérose en plaques',
    synonyms: ['sclerose en plaques', 'sep'],
  },
  {
    code: 'G20',
    label: 'Maladie de Parkinson',
    synonyms: ['parkinson', 'maladie parkinson'],
  },
  {
    code: 'G30.9',
    label: "Maladie d'Alzheimer, sans précision",
    synonyms: ['alzheimer', 'demence alzheimer', 'démence type alzheimer'],
  },
  {
    code: 'R56.8',
    label: 'Convulsions, autres et non précisées',
    synonyms: ['convulsions', 'crise convulsive'],
  },
  {
    code: 'R42',
    label: 'Étourdissements et éblouissements',
    synonyms: ['vertige', 'étourdissement'],
  },
  {
    code: 'F20.9',
    label: 'Schizophrénie, sans précision',
    synonyms: ['schizophrenie', 'schizophrénie'],
  },
  {
    code: 'F31.9',
    label: 'Trouble affectif bipolaire, sans précision',
    synonyms: ['bipolaire', 'trouble bipolaire'],
  },
  {
    code: 'F12.9',
    label:
      "Troubles mentaux et du comportement liés à l'utilisation de dérivés du cannabis, sans précision",
    synonyms: ['cannabis', 'consommation cannabis'],
  },
  {
    code: 'F29',
    label: 'Psychose non organique, sans précision',
    synonyms: ['psychose'],
  },
  {
    code: 'F30.9',
    label: 'Épisode maniaque, sans précision',
    synonyms: ['épisode maniaque', 'manie'],
  },
  {
    code: 'K85.9',
    label: 'Pancréatite aiguë, sans précision',
    synonyms: ['pancreatite aigue', 'pancréatite aiguë', 'pancreatite'],
  },
  {
    code: 'K56.7',
    label: 'Iléus, sans précision',
    synonyms: ['ileus', 'iléus', 'occlusion fonctionnelle'],
  },
  {
    code: 'K56.5',
    label: "Adhérences de l'intestin (brides), avec occlusion",
    synonyms: ['brides'],
  },
  {
    code: 'K56.6',
    label: 'Occlusions intestinales, autres et sans précision',
    synonyms: ['occlusion intestinale', 'syndrome occlusif'],
  },
  {
    code: 'K51.9',
    label: 'Recto-colite hémorragique, sans précision',
    synonyms: ['rectocolite hemorragique', 'rch', 'colite ulcereuse'],
  },
  {
    code: 'K50.9',
    label: 'Maladie de Crohn, sans précision',
    synonyms: ['crohn', 'maladie crohn'],
  },
  {
    code: 'K74.6',
    label: 'Cirrhoses (du foie), autres et sans précision',
    synonyms: ['cirrhose', 'cirrhose hepatique'],
  },
  {
    code: 'K74.0',
    label: 'Fibrose hépatique',
    synonyms: ['fibrose hépatique'],
  },
  {
    code: 'R17',
    label: 'Hyperbilirubinémie, avec ou sans ictère, non classée ailleurs',
    synonyms: ['ictere', 'ictère', 'jaunisse'],
  },
  {
    code: 'N20.0',
    label: 'Calcul du rein',
    synonyms: ['calcul renal', 'lithiase renale', 'nephrolithiase'],
  },
  {
    code: 'N00.9',
    label: 'Syndrome néphritique aigu, sans précision',
    synonyms: [
      'glomerulonephrite aigue',
      'glomerulonephrite aiguë',
      'syndrome nephritique aigu',
    ],
  },
  {
    code: 'R80',
    label: 'Protéinurie isolée',
    synonyms: ['proteinurie', 'protéinurie', 'albuminurie'],
  },
  {
    code: 'D68.9',
    label: 'Anomalie de la coagulation, sans précision',
    synonyms: ['trouble coagulation', 'coagulopathie', 'tp allonge'],
  },
  {
    code: 'D65',
    label: 'Coagulation intravasculaire disséminée [syndrome de défibrination]',
    synonyms: ['civd', 'dic', 'coagulation intravasculaire disseminee'],
  },
  {
    code: 'D69.3',
    label: 'Purpura thrombopénique idiopathique',
    synonyms: ['pti', 'thrombopenie immune'],
  },
  {
    code: 'D69.6',
    label: 'Thrombopénie, sans précision',
    synonyms: ['thrombopénie'],
  },
  {
    code: 'C91.0',
    label: 'Leucémie lymphoblastique aigüe [LLA]',
    synonyms: ['lla', 'leucemie aigue lymphoblastique'],
  },
  {
    code: 'A16.9',
    label:
      "Tuberculose de l'appareil respiratoire sans précision, (sans mention de confirmation bactériologique ou histologique)",
    synonyms: ['tuberculose', 'tb pulmonaire', 'bacille de koch'],
  },
  {
    code: 'B37.9',
    label: 'Candidose, sans précision',
    synonyms: ['candidose', 'candida'],
  },
  {
    code: 'A49.9',
    label: 'Infection bactérienne, sans précision',
    synonyms: ['infection bacterienne', 'bacteriemie', 'bactériémie'],
  },
  {
    code: 'B99',
    label: 'Maladies infectieuses, autres et non précisées',
    synonyms: ['maladie infectieuse'],
  },
  {
    code: 'J03.9',
    label: 'Amygdalite (aiguë), sans précision',
    synonyms: ['angine', 'amygdalite', 'mal de gorge infectieux'],
  },
  {
    code: 'J02.9',
    label: 'Pharyngite (aiguë), sans précision',
    synonyms: ['pharyngite'],
  },
  {
    code: 'J12.9',
    label: 'Pneumopathie virale, sans précision',
    synonyms: ['pneumonie virale', 'pneumopathie virale'],
  },
  {
    code: 'J69.0',
    label: 'Pneumopathie due à des aliments et des vomissements',
    synonyms: [
      'pneumopathie aspiration',
      'fausse route',
      'pneumopathie d inhalation',
    ],
  },
  {
    code: 'J90',
    label: 'Épanchement pleural, non classé ailleurs',
    synonyms: [
      'epanchement pleural',
      'épanchement pleural',
      'pleuresie',
      'pleurésie',
    ],
  },
  {
    code: 'J93.1',
    label: 'Autres pneumothorax spontanés',
    synonyms: ['pneumothorax', 'pneumothorax spontane'],
  },
  {
    code: 'J43.9',
    label: 'Emphysème (pulmonaire), sans précision',
    synonyms: ['emphysème pulmonaire', 'emphysème'],
  },
  {
    code: 'J80',
    label: 'Syndrome de détresse respiratoire aigüe',
    synonyms: ['sdra', 'syndrome de détresse respiratoire aiguë'],
  },
  {
    code: 'E87.2',
    label: 'Acidose',
    synonyms: ['acidose', 'acidose metabolique', 'ph bas'],
  },
  { code: 'E87.3', label: 'Alcalose', synonyms: ['alcalose', 'ph eleve'] },
  {
    code: 'T88.7',
    label: "Effet indésirable d'un médicament, sans précision",
    synonyms: [
      'effet indésirable médicamenteux',
      'effet secondaire medicamenteux',
      'Allergie medicamenteuse',
    ],
  },
  {
    code: 'O80',
    label: 'Accouchement unique et spontané',
    synonyms: ['accouchement'],
  },
  {
    code: 'O14.9',
    label: 'Prééclampsie, sans précision',
    synonyms: ['pre eclampsie', 'prééclampsie'],
  },
  {
    code: 'O14.2',
    label: 'Syndrome HELLP',
    synonyms: ['hellp syndrome', 'hellp'],
  },
  {
    code: 'O15.9',
    label: 'Éclampsie, sans précision quant à la période',
    synonyms: ['éclampsie'],
  },
  {
    code: 'N73.9',
    label: 'Affection inflammatoire pelvienne de la femme, sans précision',
    synonyms: ['infection pelvienne', 'sipaf'],
  },
  { code: 'N30.9', label: 'Cystite, sans précision', synonyms: ['cystite'] },
  {
    code: 'N13.3',
    label: 'Hydronéphroses, autres et sans précision',
    synonyms: ['hydronéphrose', 'dilatation pyélocalicielle'],
  },
  {
    code: 'N70.9',
    label: 'Salpingite et ovarite, sans précision',
    synonyms: ['salpingite'],
  },
  {
    code: 'R62.9',
    label: 'Retard du développement physiologique, sans précision',
    synonyms: ['retard croissance', 'retard staturo ponderal'],
  },
  {
    code: 'R55',
    label: 'Syncope et collapsus (sauf choc)',
    synonyms: ['syncope', 'lipothymie'],
  },
  {
    code: 'P07.3',
    label: 'Autres enfants nés avant terme',
    synonyms: ['prematurite', 'prématurité', 'nouveau ne premature'],
  },
  {
    code: 'K90.0',
    label: 'Maladie coeliaque',
    synonyms: ['maladie coeliaque', 'cœliaque', 'gluten'],
  },
  {
    code: 'K72.1',
    label: 'Insuffisance hépatique chronique',
    synonyms: ['insuffisance hépatique chronique'],
  },
  {
    code: 'K72.9',
    label: 'Insuffisance hépatique, sans précision',
    synonyms: ['insuffisance hépatique'],
  },
  {
    code: 'K62.5',
    label: "Hémorragie de l'anus et du rectum",
    synonyms: ['rectorragie', 'rectorragies'],
  },
  {
    code: 'M16.9',
    label: 'Coxarthrose, sans précision',
    synonyms: ['coxarthrose', 'arthrose hanche'],
  },
  {
    code: 'S06.9',
    label: 'Lésion traumatique intracrânienne, sans précision',
    synonyms: ['tcc', 'traumatisme cranien'],
  },
  {
    code: 'S06.0',
    label: 'Commotion cérébrale',
    synonyms: ['commotion cérébrale'],
  },
  {
    code: 'T81.4',
    label:
      'Infection après un acte à visée diagnostique et thérapeutique, non classée ailleurs',
    synonyms: ['infection du site operatoire', 'infection post operatoire'],
  },
  {
    code: 'Z51.5',
    label: 'Soins palliatifs',
    synonyms: ['soins palliatifs', 'palliatif'],
  },
  {
    code: 'Z08',
    label: "Examen de contrôle après traitement d'une tumeur maligne",
    synonyms: ['suivi cancer', 'surveillance oncologique'],
  },
  {
    code: 'Z92.1',
    label:
      "Antécédents personnels d'utilisation (actuelle) à long terme d'anticoagulants",
    synonyms: ['sous anticoagulant', 'anticoagulation'],
  },
];
