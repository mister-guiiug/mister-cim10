/**
 * Catalogue de messages FR + EN de l'interface (chrome applicatif uniquement).
 *
 * Ce qui vit ici : navigation, écrans, boutons, libellés de formulaire,
 * placeholders, aria-labels, états vides, messages et erreurs.
 *
 * Ce qui N'y vit PAS : les libellés de codes CIM-10 / CIM-11 et les termes
 * diagnostiques officiels — ce sont des DONNÉES issues du jeu de codes.
 *
 * `fr` fait foi (locale de repli). `en` doit garder EXACTEMENT la même forme.
 * Les valeurs dynamiques passent par des placeholders `{nom}`.
 */
export const messages = {
  fr: {
    common: {
      appName: 'Mister CIM-10',
      cancel: 'Annuler',
      confirmTitle: 'Confirmation',
      alertTitle: 'Information',
      add: 'Ajouter',
      close: 'Fermer',
      validate: 'Valider',
      validated: 'Validé',
      reject: 'Rejeter',
      remove: 'Retirer',
      analyze: 'Analyser',
      share: 'Partager',
      email: 'E-mail',
      moduleUnavailable:
        'Cette fonction n’a pas pu se charger. Rechargez la page, puis réessayez.',
    },
    language: {
      fr: 'Français',
      en: 'English',
    },
    nav: {
      home: 'Cotation',
      settings: 'Paramètres',
      help: 'Aide',
      primary: 'Navigation principale',
    },
    doc: {
      // Titre de l'accueil = titre du HTML servi : Google et Bing indexent le
      // titre après rendu, et un titre court y est classé « trop court ».
      home: 'Mister CIM10 - aide au codage CIM-10 dans le navigateur',
      settings: 'Paramètres — Mister CIM-10',
      help: 'Aide — Mister CIM-10',
    },
    trust: {
      label: 'Statut des référentiels',
      localReady: 'CIM-10 · termes courants',
      localLoading: 'CIM-10 FR 2027 · chargement',
      localComplete: 'CIM-10 FR 2027 · complète',
      omsReady: 'CIM-11 OMS · en ligne',
      omsUnavailable: 'CIM-11 OMS · hors ligne',
      threshold: 'Seuil ≥ {pct} %',
      privacy: 'Données sur cet appareil · aucun compte',
    },
    home: {
      disclaimerHide: 'Masquer cet avertissement',
      disclaimerTitle: 'Suggestions indicatives',
      disclaimerBody:
        'Vous restez responsable des codes retenus et des règles en vigueur (ATIH).',
    },
    workspace: {
      tabsLabel: 'Étapes de la cotation',
      tabCr: 'Texte',
      tabSuggestions: 'Suggestions',
      tabRetenus: 'Retenus',
    },
    report: {
      title: 'Compte-rendu',
      placeholder: 'Ex. : Patient diabétique type 2, HTA, suivi pour BPCO…',
      ariaLabel: 'Texte du compte-rendu',
      analyzing: 'Analyse…',
      clear: 'Effacer le texte',
      newSession: 'Nouvelle session',
      dictationHint:
        'Vous pouvez dicter : micro du clavier sur mobile ou bouton Dictée si proposé.',
      resetConfirm:
        'Réinitialiser la session ? Le compte-rendu et les diagnostics validés seront effacés.',
      enterKey: 'Entrée',
      shortcutDescription:
        '{touches} lance l’analyse sans quitter le compte-rendu.',
    },
    dictation: {
      button: 'Dictée',
      titleStart: 'Dicter dans le compte-rendu, au curseur',
      titleStop: 'Arrêter la dictée',
      preparing: 'Préparation de la dictée…',
      listeningDevice:
        'Écoute en cours — reconnaissance sur l’appareil : l’audio ne quitte pas votre navigateur.',
      listeningOnline:
        'Écoute en cours — service en ligne de votre navigateur. Pas de données identifiantes.',
      interim: 'Entendu : « {texte} »',
      stopped: 'Dictée arrêtée.',
      declined: 'Dictée annulée : aucun accord enregistré.',
      consentTitle: 'Dictée en ligne : où part votre voix',
      consentMessage:
        'Ce navigateur ne sait pas reconnaître la parole sur l’appareil. Pour dicter, il envoie l’enregistrement de votre voix au service de reconnaissance de son éditeur (Google pour Chrome, Microsoft pour Edge, Apple pour Safari…), hors de tout contrôle de Mister CIM-10.\n\nNe dictez aucune donnée identifiante : nom, date de naissance, numéro de sécurité sociale, adresse, numéro de dossier…\n\nVotre accord sera mémorisé sur ce navigateur seulement ; vous pourrez le retirer dans les Paramètres. Sans accord, rien n’est enregistré ni envoyé.',
      consentAccept: 'Accepter et dicter',
      consentDecline: 'Ne pas dicter',
      errors: {
        'micro-refuse':
          'Micro refusé : autorisez l’accès au micro pour ce site dans les réglages du navigateur, puis relancez la dictée.',
        'service-refuse':
          'Le navigateur bloque son service de reconnaissance vocale (réglage ou politique de l’établissement).',
        'rien-entendu':
          'Rien entendu : rapprochez-vous du micro, puis relancez la dictée.',
        'pas-de-micro':
          'Aucun micro utilisable : branchez-en un ou vérifiez qu’aucune autre application ne l’occupe.',
        reseau:
          'Le service de reconnaissance ne répond pas : vérifiez votre connexion, puis relancez la dictée.',
        'hors-ligne':
          'Hors connexion : la dictée passe ici par le service en ligne du navigateur, elle reprendra avec le réseau.',
        langue:
          'La reconnaissance vocale n’est pas disponible dans cette langue sur ce navigateur.',
        inconnue: 'La dictée s’est interrompue. Relancez-la.',
      },
    },
    sessions: {
      title: 'Dossiers enregistrés',
      countOne: '{count} dossier',
      countMany: '{count} dossiers',
      namePlaceholder: 'Nom du dossier (ex. séjour du 12/05)',
      nameAria: 'Nom du dossier à enregistrer',
      save: 'Enregistrer',
      saved: 'Dossier enregistré ✓',
      replaced: 'Dossier du même nom remplacé ✓',
      opened: '« {name} » rouvert.',
      deleted: '« {name} » supprimé.',
      open: 'Rouvrir',
      empty:
        'Aucun dossier enregistré. Donnez un nom au travail en cours pour le retrouver plus tard.',
      nothingToSave:
        'Rien à enregistrer pour l’instant : saisissez un compte-rendu ou retenez un diagnostic.',
      full: '{max} dossiers au maximum : enregistrer en fait sortir le plus ancien.',
      meta: '{date} · {count} diagnostic(s)',
      openConfirm:
        'Rouvrir « {name} » ? Le compte-rendu et les diagnostics en cours seront remplacés.',
      deleteConfirm: 'Supprimer définitivement le dossier « {name} » ?',
    },
    search: {
      title: 'Ajouter un code absent du compte-rendu',
      placeholder: 'Chercher par libellé ou par code (ex. diabète, E11)',
      aria: 'Chercher un code à ajouter',
      hint: 'Ce champ ne filtre pas les suggestions. La CIM-10 FR complète n’est pas chargée : seuls les termes courants répondent.',
      hintLoading:
        'Ce champ ne filtre pas les suggestions. Chargement de la CIM-10 FR complète : les termes courants répondent déjà.',
      hintComplete:
        'Ce champ cherche dans toute la CIM-10 FR 2027 de l’ATIH — il ne filtre pas les suggestions.',
      refine: '(catégorie : à préciser)',
      clear: 'Effacer',
      approx: 'Approchant',
      resultsOne: '{count} code trouvé',
      resultsMany: '{count} codes trouvés',
      resultsFirst:
        'Les {count} premiers codes. Précisez la recherche pour voir les autres.',
      resultsAria: 'Résultats de la recherche de codes',
      empty: 'Aucun terme courant ne correspond à « {query} ».',
      emptyComplete:
        'Aucun code de la CIM-10 FR 2027 ne correspond à « {query} ».',
    },
    favorites: {
      title: 'Favoris',
      countOne: '{count} code',
      countMany: '{count} codes',
      empty:
        'Aucun favori. L’étoile d’un code — retenu, suggéré ou trouvé par la recherche — le range ici.',
      listAria: 'Codes favoris',
      toggleAria: 'Favori {code}',
      add: 'Mettre en favori',
      remove: 'Retirer des favoris',
      added: '{code} ajouté aux favoris.',
      removed: '{code} retiré des favoris.',
      full: '{max} favoris au maximum : retirez-en un pour en ajouter un autre.',
      addTitle: 'Ajouter aux diagnostics retenus',
      addedToValidated: '{code} ajouté aux diagnostics retenus.',
      alreadyValidated: '{code} est déjà dans les diagnostics retenus.',
    },
    history: {
      groupAria: 'Annuler ou rétablir un geste sur les diagnostics retenus',
      undo: 'Annuler',
      redo: 'Rétablir',
      undoTitle: 'Annuler : {operation} ({touches})',
      redoTitle: 'Rétablir : {operation} ({touches})',
      nothingToUndo: 'Rien à annuler.',
      nothingToRedo: 'Rien à rétablir.',
      undone: 'Annulé : {operation}.',
      redone: 'Rétabli : {operation}.',
      op: {
        addOne: 'ajout de {code}',
        addMany: 'ajout de {count} codes',
        remove: 'retrait de {code}',
        edit: 'modification de {code}',
        replace: 'remplacement de {ancien} par {nouveau}',
        note: 'note de {code}',
        move: 'déplacement de {code}',
        role: '{code} en {role}',
        clear: 'vidage de la liste ({count})',
      },
    },
    codeEntry: {
      errorEmpty: 'Saisissez un code.',
      errorFormat:
        'Ce n’est pas la forme d’un code CIM-10 : une lettre, deux chiffres, puis une précision facultative après le point (ex. I10, E11.9, K80.20). Pour trouver un code par son libellé, passez par la recherche de codes.',
      errorFormatIcd11:
        'Ce n’est pas la forme d’un code CIM-11 (ex. BA00, 5A11, CA40.Z).',
      labelRequired:
        'Saisissez un libellé : ce code n’est pas dans le référentiel embarqué.',
      known: 'Dans le référentiel embarqué : « {label} ».',
      useReferenceLabel: 'Reprendre ce libellé',
      unknown:
        'Absent des termes courants ; la CIM-10 FR complète n’est pas chargée. Vérifiez ce code dans le référentiel officiel ; il peut être ajouté quand même.',
      refine:
        '« {label} » est une catégorie : le PMSI demande un code plus précis.',
      deleted:
        'Code retiré de la CIM-10 FR 2027 : « {label} ». Choisissez-en un autre.',
      unknownComplete:
        'Absent de la CIM-10 FR 2027 de l’ATIH. Vérifiez ce code ; il peut être ajouté quand même.',
      nearTitle: 'Codes de la même catégorie :',
      nearAria: 'Codes de la même catégorie dans le référentiel embarqué',
      codePlaceholderIcd11: 'Code (ex. BA00)',
      codeAriaIcd11: 'Code CIM-11',
    },
    results: {
      title: 'Suggestions',
      filterPlaceholder: 'Filtrer les suggestions ci-dessous',
      filterAria: 'Filtrer les suggestions déjà proposées',
      clearFilter: 'Effacer filtre',
      validateFiltered: 'Valider filtrées',
      rejectFiltered: 'Rejeter filtrées',
      shownOne: '{count} affichée',
      shownMany: '{count} affichées',
      analyzing: 'Analyse en cours…',
      emptyPristine:
        'Saisissez un compte-rendu, puis lancez l’analyse : les suggestions de codes s’afficheront ici.',
      emptyFiltered: 'Aucune suggestion ne correspond aux filtres actuels.',
      confidence: {
        high: 'Élevée',
        medium: 'Moyenne',
        low: 'Faible',
      },
      confidenceAria: 'Confiance {level}, {pct} %',
      announceValidated: '{code} retenu.',
      announceRejected: '{code} rejeté.',
      retainedOne: '{count} diagnostic retenu',
      retainedMany: '{count} diagnostics retenus',
      retainedSee: 'Voir',
      precisionsTitle: 'Autres précisions pour « {terme} »',
      matchedTerm: 'Terme repéré :',
      matchedTermTitle: 'Voir dans le compte-rendu',
      passageOms: 'Passage analysé (OMS) :',
      passageOmsTitle: 'Segment envoyé à l’OMS pour cette suggestion',
      compare: 'Comparer',
      compareTitle: 'Voir le code parent et les codes apparentés',
      compareEmpty: 'Aucun code apparenté dans le référentiel embarqué.',
      parent: 'Parent',
      related: 'Apparenté',
      relatedMore:
        'Et {count} autres codes : cherchez « {categorie} » dans la recherche de codes.',
      alreadyValidatedTitle: 'Déjà dans les diagnostics retenus',
      validateCodeTitle: 'Valider ce code',
      badgeIcd10: 'CIM-10',
      badgeIcd11: 'CIM-11',
      sourceApiTitle: 'Code issu de la classification CIM-11 de l’OMS',
      sourceLocalTitle: 'Code issu de la CIM-10 FR 2027 à usage PMSI (ATIH)',
      sectionApi: 'CIM-11 (OMS)',
      sectionLocal: 'CIM-10 embarqué',
      legend: 'Classées : {first} puis {second} · seuil ≥ {pct} %',
      keyboardHintBefore: 'Au clavier :',
      keyboardHintMove: 'd’une suggestion à l’autre,',
      keyboardHintValidate: 'valider,',
      keyboardHintReject: 'rejeter.',
      contexte: {
        antecedent: 'Antécédent',
        antecedentTitle:
          'Mentionné comme antécédent : à coder, le cas échéant, en diagnostic associé.',
        familial: 'Familial',
        familialTitle:
          'Mentionné chez un proche : ce n’est pas, a priori, une maladie du patient.',
      },
    },
    validated: {
      title: 'Diagnostics retenus',
      empty: 'Les codes que vous retenez s’afficheront ici, prêts à exporter.',
      note: 'Note',
      notePlaceholder: 'Note libre…',
      addManual: '+ Ajouter un code manuellement',
      codePlaceholder: 'Code (ex. I10)',
      codeAria: 'Code CIM-10',
      labelPlaceholder: 'Libellé libre',
      labelAria: 'Libellé du diagnostic',
      duplicate: 'Ce code est déjà dans les diagnostics retenus.',
      edit: 'Modifier',
      editAria: 'Modifier {code}',
      save: 'Enregistrer',
      moveUp: 'Monter',
      moveDown: 'Descendre',
      moveUpAria: 'Monter {code}',
      moveDownAria: 'Descendre {code}',
      moved: '{code} déplacé en position {position}',
      removed: '{code} retiré.',
      edited: '{code} modifié.',
      replaced: '{ancien} remplacé par {nouveau}.',
      added: '{code} ajouté aux diagnostics retenus.',
      addedUnknown:
        '{code} ajouté aux diagnostics retenus — absent du référentiel embarqué, à vérifier.',
      clear: 'Vider la liste',
      clearedOne:
        'Liste vidée : {count} diagnostic retiré. « Annuler » le rétablit.',
      clearedMany:
        'Liste vidée : {count} diagnostics retirés. « Annuler » les rétablit.',
      orderHint:
        'L’ordre de cette liste est celui des exports, de la copie et de l’impression.',
      roleAria: 'Rôle PMSI de {code}',
      roleTitle:
        'Rôle dans le résumé PMSI : un seul diagnostic principal (placé en tête), un seul relié (juste après), les autres associés.',
      roleOption: {
        dp: 'DP',
        dr: 'DR',
        das: 'DAS',
      },
      roleOptionLong: {
        dp: 'DP — diagnostic principal',
        dr: 'DR — diagnostic relié',
        das: 'DAS — diagnostic associé',
      },
      roleSet: '{code} désigné {role}, en position {position}.',
    },
    export: {
      clipboard: 'Presse-papiers',
      download: 'Télécharger',
      sendShare: 'Envoyer / partager',
      more: 'Autres formats',
      copyList: 'Copier pour DPI',
      copied: '✓ Copié pour DPI',
      txt: 'Texte (.txt)',
      csv: 'Tableur (.csv)',
      json: 'JSON',
      printPdf: 'Imprimer / PDF',
      emailTitle: 'Ouvre votre messagerie avec un résumé texte',
      shareTitle: 'Menu Partager : envoi d’un fichier texte ou du contenu',
      hint: 'Texte (.txt) : fichier lisible (date, diagnostics, compte-rendu). JSON : données structurées avec annotations. E-mail / Partager : même contenu sous forme de texte simple.',
      reportTitle: 'Compte-rendu — Mister CIM-10 — {date}',
      reportValidatedHeading: 'Diagnostics retenus :',
      reportSourceHeading: 'Texte source :',
      reportEmpty: '(vide)',
      csvHeader: 'code,libellé,note,validé_le',
      csvRoleHeader: 'rôle_pmsi',
      emailSubject: 'Mister CIM-10 — diagnostics',
      shareDocTitle: 'Mister CIM-10 — diagnostics',
    },
    settings: {
      kicker: 'Configuration',
      title: 'Paramètres',
      leadBefore:
        'Réglez la finesse des suggestions, et la connexion à l’OMS si vous utilisez votre propre compte. Pour en obtenir un, suivez le guide sur la page ',
      leadAfter: ' (section compte OMS).',
      sourceTitle: 'Suggestions',
      sourceHint:
        'L’analyse interroge les deux classifications. L’ordre d’affichage se règle ci-dessous ; hors connexion, seul le CIM-10 embarqué répond.',
      sampleNote:
        'CIM-10 FR 2027 à usage PMSI : fichier publié par l’ATIH le 3 décembre 2026, reproduit sans modification (CIM-10 © OMS). Cette application n’est pas éditée par l’ATIH ; vérifiez toujours le code retenu.',
      priorityTitle: 'Ordre d’affichage',
      priorityHint:
        'Les deux restent interrogées. Celle choisie apparaît en tête de la liste — comme sur les badges.',
      priorityApi: 'CIM-11',
      priorityApiHint: 'Classification OMS, en ligne',
      priorityLocal: 'CIM-10',
      priorityLocalHint: 'CIM-10 FR 2027 (ATIH), hors ligne',
      thresholdTitle: 'Seuil de confiance minimal',
      thresholdHint:
        'Les suggestions avec une confiance inférieure à ce seuil restent ignorées par défaut dans la liste.',
      thresholdFrom: 'Afficher à partir de',
      omsTitle: 'Connexion OMS (CIM-11)',
      omsResources: 'Ressources OMS',
      omsPortal: 'Portail ICD API',
      omsApiDoc: 'Documentation API',
      omsGateway: 'Passerelle',
      omsGatewaySite: 'celle du site',
      omsAccount: 'Compte OMS',
      omsAccountGateway: 'celui de la passerelle',
      omsAccountYours: 'le vôtre ({id}), en surcharge',
      omsOverridden: 'surchargée',
      omsFixedHint:
        'La configuration est fixée par l’installation : l’OMS répond sans rien à régler. Vous pouvez seulement la surcharger.',
      omsOverrideSummary: 'Surcharger la configuration',
      omsOverrideHint:
        'Pour un compte OMS à vous (vos requêtes partent alors sous vos identifiants et vos quotas), ou une autre version de la classification ou langue des libellés. Identifiant et mot secret vont ensemble : l’un sans l’autre est refusé.',
      omsDefaultOption: '{valeur} (installation)',
      omsReset: 'Revenir à la configuration du site',
      omsNoGateway:
        'Cette installation n’est pas reliée à l’OMS : seul le dictionnaire CIM-10 embarqué répond, et il n’y a rien à surcharger.',
      clientId: 'Identifiant',
      clientSecret: 'Mot secret',
      clientSecretSession:
        'Le mot secret n’est pas conservé : il vaut pour la session, et se ressaisit après un rechargement. Votre gestionnaire de mots de passe peut le remplir.',
      version: 'Version',
      labelLang: 'Langue des libellés',
      omsRisk:
        'Un compte saisi ici est enregistré dans ce navigateur : à éviter sur un poste partagé. Le mot secret ne quitte jamais l’appareil, pas même dans une sauvegarde.',
      appearanceTitle: 'Apparence',
      themeLabel: 'Thème',
      languageLabel: 'Langue de l’application',
      disclaimerHiddenTitle: 'Avertissement masqué',
      disclaimerHiddenHint:
        'Réaffichez sur l’accueil l’avertissement que vous auriez masqué.',
      disclaimerShown: 'Avertissement réaffiché ✓',
      disclaimerReshow: 'Réafficher l’avertissement',
      dataTitle: 'Données',
      dataSummaryHint: 'Sauvegarde et restauration',
      backupTitle: 'Sauvegarde et Restauration',
      backupHint:
        'Téléchargez vos données (compte-rendu en cours, diagnostics retenus, dossiers enregistrés, favoris, paramètres) dans un fichier pour les sauvegarder ou les transférer. Le mot secret OMS n’y figure pas : saisissez-le à nouveau sur l’appareil restauré. L’accord pour la dictée en ligne non plus : il ne vaut que pour ce navigateur.',
      dictationTitle: 'Dictée',
      dictationHint:
        'Quand le navigateur sait reconnaître la parole sur l’appareil, la dictée s’en sert et rien ne sort. Sinon, elle passe par le service en ligne de l’éditeur du navigateur (Google, Microsoft, Apple…), et seulement après votre accord.',
      dictationConsentGiven:
        'Accord donné le {date} pour la dictée en ligne, sur ce navigateur.',
      dictationNoConsent:
        'Aucun accord enregistré : la dictée en ligne vous le demandera avant de démarrer.',
      dictationRevoke: 'Retirer mon accord',
      dictationRevoked:
        'Accord retiré ✓ — la dictée en ligne le demandera de nouveau.',
      backupExport: 'Sauvegarder tout (.json)',
      backupImport: 'Restaurer tout…',
      appTitle: 'Application',
      appHint:
        'Une nouvelle version vous est annoncée par un bandeau. Si l’application vous semble figée sur une ancienne version, rechargez-la : le cache est vidé, vos données restent sur cet appareil.',
      appReload: 'Recharger l’application',
      familyTitle: 'Nos autres applications',
      familySummaryHint: 'Dix-neuf applications gratuites de la même famille',
      familyHint: 'D’autres applications gratuites de la même famille.',
      restoreConfirm:
        'Restaurer les données ? Les paramètres et données actuels seront écrasés. L’application va redémarrer.',
      importError: 'Erreur lors de l’import. Fichier invalide.',
    },
    help: {
      title: 'Aide à l’utilisation',
      leadBefore:
        'Comment utiliser l’application au quotidien, et comment obtenir un ',
      leadStrong: 'compte développeur OMS',
      leadAfter:
        ' pour activer les suggestions issues du service de classification de l’OMS (ICD-11).',
      tocLabel: 'Sommaire',
      tocUse: 'Utiliser l’application',
      tocAccount: 'Créer un compte et une application API OMS',
      tocGateway: 'Passerelle et confidentialité',
      tocLinks: 'Liens utiles',
      useLead:
        'Rien à configurer pour commencer : la CIM-10 FR 2027 répond aussi hors connexion, une fois chargée. L’OMS (CIM-11) s’ajoute dès que la passerelle est joignable.',
      use1Strong: 'Configurer la source des suggestions',
      use1Mid: 'dans la page ',
      use1After:
        ' : dictionnaire CIM-10 embarqué (hors ligne), OMS en ligne (classification CIM-11), ou les deux combinés.',
      use2Strong: 'Saisir le compte-rendu',
      use2Mid: 'sur l’',
      use2Link: 'accueil',
      use2After:
        ', éventuellement à la voix (dictée du navigateur ou du clavier sur mobile).',
      use3: 'Cliquer sur Analyser pour obtenir des propositions de codes.',
      use4: 'Retenir ou écarter chaque proposition. Le focus suit la liste : on peut enchaîner au clavier sans quitter les boutons.',
      use5: 'Les diagnostics retenus s’affichent à côté des suggestions sur grand écran, et sous elles sinon ; vous pouvez les exporter en texte (.txt) ou tableur (.csv), et les envoyer par e-mail ou via le partage du système.',
      use6: 'Réglez l’ordre des diagnostics retenus avec Monter / Descendre : c’est celui des exports et de l’impression. Modifier corrige un code à sa place ; l’étoile range un code dans vos favoris, d’où il s’ajoute en un geste.',
      shortcuts:
        'Raccourcis : Ctrl + Entrée dans le compte-rendu lance l’analyse. Sur une suggestion, ↑ et ↓ passent à la précédente ou à la suivante, V la valide, R la rejette. Hors d’un champ de saisie, Ctrl + Z annule le dernier geste sur les diagnostics retenus, Ctrl + Maj + Z ou Ctrl + Y le rétablit (⌘ au lieu de Ctrl sur Mac).',
      useSourceNoteBefore:
        'Pour ajouter la classification CIM-11 de l’OMS aux suggestions, voir « Aller plus loin » ci-dessous, puis la page ',
      useSourceNoteAfter: '. Ce n’est pas nécessaire pour coter.',
      useNote:
        'Les suggestions sont indicatives : vous restez responsable du choix final des codes et du respect des règles de cotation en vigueur.',
      advancedTitle: 'Aller plus loin : utiliser votre propre compte OMS',
      advancedHint: 'Facultatif — l’application est déjà reliée à un compte',
      accountTitle: 'Créer un compte pour utiliser l’API de l’OMS',
      accountIntro:
        'L’application interroge déjà le service officiel de classification ICD-11 (MMS) avec un compte fourni : vous n’avez rien à créer pour vous en servir. Créez le vôtre seulement si vous préférez que vos requêtes partent sous vos identifiants et vos quotas. L’OMS demande alors une authentification OAuth2 — identifiant client et mot secret. Voici le déroulement habituel.',
      accountDetailsSummary:
        'Voir les étapes détaillées (compte, application client, identifiants)',
      accountStep1Title: '1. Créer un compte sur le portail ICD API',
      openPortal: 'Ouvrez le portail : ',
      accountStep1b:
        'Créez un compte (inscription) ou connectez-vous si vous en avez déjà un.',
      accountStep1c:
        'Acceptez les conditions d’usage du service API si demandé.',
      accountStep2Title: '2. Enregistrer une « application » client',
      accountStep2Intro:
        'L’OMS ne vous donne pas un simple mot de passe pour l’API : vous devez déclarer une application (souvent appelée « client ») qui représente votre usage automatisé (ici, cette page web).',
      accountStep2a:
        'Dans l’espace développeur du portail, créez une nouvelle application ou équivalent (libellé selon l’interface actuelle du site).',
      accountStep2b:
        'Choisissez le type d’authentification adapté à un serveur ou script : en général client credentials (identifiant + secret, sans interaction utilisateur à chaque requête).',
      accountStep2c:
        'À l’issue de la création, notez le Client ID et générez ou copiez le Client secret (mot secret). Le secret n’est souvent affiché qu’une fois : conservez-le dans un endroit sûr.',
      accountStep3Title: '3. Renseigner l’application Mister CIM-10',
      goTo: 'Allez dans ',
      accountStep3aAfter:
        ', section « Connexion OMS », ouvrez « Surcharger la configuration » et collez l’identifiant et le mot secret fournis par le portail. Ils remplacent le compte fourni ; « Revenir à la configuration du site » efface la surcharge.',
      accountNoteBefore:
        'Les écrans exacts du portail OMS peuvent évoluer ; en cas de doute, consultez la ',
      accountNoteLink: 'documentation officielle de l’API ICD',
      accountNoteAfter: ' et les FAQ du portail.',
      gatewayTitle: 'Pourquoi une passerelle ?',
      gatewayP1:
        'Depuis une page web, les navigateurs appliquent des règles de sécurité (CORS) qui empêchent d’appeler directement l’API de l’OMS. Une passerelle est un petit service intermédiaire qui reçoit les requêtes de cette application et les transmet à l’OMS. Celle-ci est déployée AVEC le projet : vous n’avez rien à installer, et c’est elle qui porte le compte OMS par défaut.',
      gatewayP2a: 'Sa source et son guide sont dans le dossier ',
      gatewayP2b: ' du dépôt (fichier proxy et ',
      gatewayP2c:
        ') — utiles seulement si vous déployez votre propre copie de l’application. Son adresse doit alors être posée au build : la politique de sécurité du site ne laisse joindre que celle-là.',
      gatewayNote:
        'Le dictionnaire CIM-10 embarqué répond dans la page, sans réseau. Les suggestions de l’OMS supposent en revanche que des segments du compte-rendu partent vers ses serveurs — c’est le prix de la CIM-11.',
      linkPortal: 'Portail ICD API (inscription / applications)',
      linkApiDoc: 'Documentation API ICD (version 2)',
      backHome: 'Retour à l’accueil',
    },
    errors: {
      emptyReport: 'Saisissez un compte-rendu avant de lancer l’analyse.',
      engineUnavailable:
        'Le moteur d’analyse n’a pas pu être chargé. Rechargez la page, une fois la connexion revenue.',
      oms: {
        proxyUnreachable:
          'Passerelle injoignable — vérifiez votre connexion, puis réessayez.',
        credentialsRejected:
          'Identifiants OMS refusés (Client ID / mot secret).',
        gatewayAccountMissing:
          'La passerelle n’a pas de compte OMS utilisable : la CIM-11 est indisponible. Vous pouvez surcharger la configuration avec le vôtre, dans les Paramètres.',
        corsForbidden: 'Origine non autorisée par la passerelle (CORS).',
        authFailed: 'Authentification OMS impossible (HTTP {status}).',
        authInvalid: 'Réponse d’authentification OMS invalide.',
        proxyUnreachableAnalyze:
          'Passerelle injoignable pendant l’analyse OMS.',
        sessionExpired: 'Session OMS expirée — relancez l’analyse.',
        analyzeFailed: 'Erreur OMS pendant l’analyse (HTTP {status}).',
        unknown: 'Erreur inattendue pendant l’analyse.',
        offlineSkipped:
          'Hors connexion : seul le dictionnaire CIM-10 embarqué a répondu, la recherche OMS a été ignorée.',
        // Pas une erreur : l'app fonctionne, avec un référentiel sur deux. Elle
        // le dit parce que sur un outil de cotation, savoir QUELLE
        // classification a répondu fait partie du résultat.
        notConfigured:
          'Cette installation n’est pas reliée à l’OMS : seul le dictionnaire CIM-10 embarqué a répondu. La passerelle se pose au déploiement, elle ne se règle pas depuis l’application.',
        // La passerelle a échoué, le dictionnaire local avait déjà répondu :
        // le message porte la raison exacte de l'échec ET dit que les codes
        // locaux sont toujours là, sinon l'alerte donne à croire que l'analyse
        // entière est perdue.
        localKept:
          '{raison} Les codes du dictionnaire CIM-10 embarqué restent affichés.',
      },
    },
    footer: {
      privacy:
        'Aucune donnée clinique n’est stockée sur nos serveurs : compte-rendu et analyse restent dans votre navigateur. Quand la passerelle OMS répond, des segments du compte-rendu lui sont transmis pour obtenir la CIM-11 ; hors connexion, rien ne sort. La dictée en ligne, si vous l’acceptez, envoie votre voix au service de votre navigateur. Seuls vos réglages peuvent être mémorisés localement sur cet appareil.',
      source: 'Code source sur GitHub',
      // L'émoji ☕ est retiré : le composant du socle rend déjà une icône tasse
      // devant le libellé, on affichait deux cafés côte à côte.
      coffee: 'Buy me a coffee',
    },
  },
  en: {
    common: {
      appName: 'Mister CIM-10',
      cancel: 'Cancel',
      confirmTitle: 'Confirmation',
      alertTitle: 'Information',
      add: 'Add',
      close: 'Close',
      validate: 'Validate',
      validated: 'Validated',
      reject: 'Reject',
      remove: 'Remove',
      analyze: 'Analyze',
      share: 'Share',
      email: 'Email',
      moduleUnavailable:
        'This feature could not load. Reload the page, then try again.',
    },
    language: {
      fr: 'Français',
      en: 'English',
    },
    nav: {
      home: 'Coding',
      settings: 'Settings',
      help: 'Help',
      primary: 'Main navigation',
    },
    doc: {
      home: 'Mister CIM10 - ICD-10 coding assistant in your browser',
      settings: 'Settings — Mister CIM-10',
      help: 'Help — Mister CIM-10',
    },
    trust: {
      label: 'Reference status',
      localReady: 'ICD-10 · common terms',
      localLoading: 'French ICD-10 2027 · loading',
      localComplete: 'French ICD-10 2027 · complete',
      omsReady: 'WHO ICD-11 · online',
      omsUnavailable: 'WHO ICD-11 · offline',
      threshold: 'Threshold ≥ {pct} %',
      privacy: 'Data on this device · no account',
    },
    home: {
      disclaimerHide: 'Hide this notice',
      disclaimerTitle: 'Indicative suggestions',
      disclaimerBody:
        'You remain responsible for the codes you keep and for the rules in force.',
    },
    workspace: {
      tabsLabel: 'Coding steps',
      tabCr: 'Text',
      tabSuggestions: 'Suggestions',
      tabRetenus: 'Retained',
    },
    report: {
      title: 'Report',
      placeholder:
        'e.g. Type 2 diabetic patient, hypertension, followed for COPD…',
      ariaLabel: 'Report text',
      analyzing: 'Analyzing…',
      clear: 'Clear text',
      newSession: 'New session',
      dictationHint:
        'You can dictate: use your keyboard microphone on mobile, or a Dictation button if available.',
      resetConfirm:
        'Reset the session? The report and validated diagnoses will be cleared.',
      enterKey: 'Enter',
      shortcutDescription:
        '{touches} runs the analysis without leaving the report.',
    },
    dictation: {
      button: 'Dictation',
      titleStart: 'Dictate into the report, at the cursor',
      titleStop: 'Stop dictation',
      preparing: 'Preparing dictation…',
      listeningDevice:
        'Listening — on-device recognition: the audio does not leave your browser.',
      listeningOnline:
        'Listening — your browser’s online service. No identifying data.',
      interim: 'Heard: “{texte}”',
      stopped: 'Dictation stopped.',
      declined: 'Dictation cancelled: no consent recorded.',
      consentTitle: 'Online dictation: where your voice goes',
      consentMessage:
        'This browser cannot recognize speech on the device. To dictate, it sends the recording of your voice to its vendor’s recognition service (Google for Chrome, Microsoft for Edge, Apple for Safari…), beyond any control of Mister CIM-10.\n\nDo not dictate any identifying data: name, date of birth, social security number, address, record number…\n\nYour consent will be remembered in this browser only; you can withdraw it in Settings. Without consent, nothing is recorded or sent.',
      consentAccept: 'Accept and dictate',
      consentDecline: 'Do not dictate',
      errors: {
        'micro-refuse':
          'Microphone blocked: allow microphone access for this site in the browser settings, then start dictation again.',
        'service-refuse':
          'The browser blocks its speech recognition service (setting or organization policy).',
        'rien-entendu':
          'Nothing heard: move closer to the microphone, then start dictation again.',
        'pas-de-micro':
          'No usable microphone: plug one in or check that no other application is using it.',
        reseau:
          'The recognition service is not answering: check your connection, then start dictation again.',
        'hors-ligne':
          'Offline: dictation goes through the browser’s online service here, it will work again once connected.',
        langue:
          'Speech recognition is not available in this language on this browser.',
        inconnue: 'Dictation stopped unexpectedly. Start it again.',
      },
    },
    sessions: {
      title: 'Saved cases',
      countOne: '{count} case',
      countMany: '{count} cases',
      namePlaceholder: 'Case name (e.g. stay of 12/05)',
      nameAria: 'Name of the case to save',
      save: 'Save',
      saved: 'Case saved ✓',
      replaced: 'Case with the same name replaced ✓',
      opened: '“{name}” reopened.',
      deleted: '“{name}” deleted.',
      open: 'Reopen',
      empty:
        'No saved case yet. Name the work in progress to find it again later.',
      nothingToSave:
        'Nothing to save yet: enter a report or keep a diagnosis first.',
      full: '{max} cases at most: saving pushes out the oldest one.',
      meta: '{date} · {count} diagnosis(es)',
      openConfirm:
        'Reopen “{name}”? The current report and diagnoses will be replaced.',
      deleteConfirm: 'Permanently delete the case “{name}”?',
    },
    search: {
      title: 'Add a code missing from the report',
      placeholder: 'Search by label or code (e.g. diabetes, E11)',
      aria: 'Search an ICD-10 code to add',
      hint: 'This field does not filter the suggestions. The complete French ICD-10 is not loaded: only common terms answer.',
      hintLoading:
        'This field does not filter the suggestions. Loading the complete French ICD-10: common terms already answer.',
      hintComplete:
        'This field searches the whole French ICD-10 2027 (ATIH) — it does not filter the suggestions.',
      refine: '(category: needs a more precise code)',
      clear: 'Clear',
      approx: 'Close match',
      resultsOne: '{count} code found',
      resultsMany: '{count} codes found',
      resultsFirst: 'First {count} codes. Refine the search to see the others.',
      resultsAria: 'Code search results',
      empty: 'No common term matches “{query}”.',
      emptyComplete: 'No code in the French ICD-10 2027 matches “{query}”.',
    },
    favorites: {
      title: 'Favorites',
      countOne: '{count} code',
      countMany: '{count} codes',
      empty:
        'No favorites yet. The star on a code — kept, suggested or found by the search — puts it here.',
      listAria: 'Favorite codes',
      toggleAria: 'Favorite {code}',
      add: 'Add to favorites',
      remove: 'Remove from favorites',
      added: '{code} added to favorites.',
      removed: '{code} removed from favorites.',
      full: '{max} favorites at most: remove one to add another.',
      addTitle: 'Add to the kept diagnoses',
      addedToValidated: '{code} added to the kept diagnoses.',
      alreadyValidated: '{code} is already in the kept diagnoses.',
    },
    history: {
      groupAria: 'Undo or redo an action on the kept diagnoses',
      undo: 'Undo',
      redo: 'Redo',
      undoTitle: 'Undo: {operation} ({touches})',
      redoTitle: 'Redo: {operation} ({touches})',
      nothingToUndo: 'Nothing to undo.',
      nothingToRedo: 'Nothing to redo.',
      undone: 'Undone: {operation}.',
      redone: 'Redone: {operation}.',
      op: {
        addOne: 'adding {code}',
        addMany: 'adding {count} codes',
        remove: 'removing {code}',
        edit: 'editing {code}',
        replace: 'replacing {ancien} with {nouveau}',
        note: 'note on {code}',
        move: 'moving {code}',
        role: '{code} as {role}',
        clear: 'clearing the list ({count})',
      },
    },
    codeEntry: {
      errorEmpty: 'Enter a code.',
      errorFormat:
        'This is not the shape of an ICD-10 code: a letter, two digits, then an optional refinement after the dot (e.g. I10, E11.9, K80.20). To find a code by its label, use the code search.',
      errorFormatIcd11:
        'This is not the shape of an ICD-11 code (e.g. BA00, 5A11, CA40.Z).',
      labelRequired:
        'Enter a label: this code is not in the built-in reference.',
      known: 'In the built-in reference: “{label}”.',
      useReferenceLabel: 'Use this label',
      unknown:
        'Not among the common terms; the complete French ICD-10 is not loaded. Check this code against the official reference; it can still be added.',
      refine:
        '“{label}” is a category: French hospital coding needs a more precise code.',
      deleted:
        'Code removed from the French ICD-10 2027: “{label}”. Choose another one.',
      unknownComplete:
        'Not in the French ICD-10 2027 (ATIH). Check this code; it can still be added.',
      nearTitle: 'Codes from the same category:',
      nearAria: 'Codes from the same category in the built-in reference',
      codePlaceholderIcd11: 'Code (e.g. BA00)',
      codeAriaIcd11: 'ICD-11 code',
    },
    results: {
      title: 'Suggestions',
      filterPlaceholder: 'Filter the suggestions below',
      filterAria: 'Filter the suggestions already proposed',
      clearFilter: 'Clear filter',
      validateFiltered: 'Validate filtered',
      rejectFiltered: 'Reject filtered',
      shownOne: '{count} shown',
      shownMany: '{count} shown',
      analyzing: 'Analyzing…',
      emptyPristine:
        'Enter a report, then run the analysis: code suggestions will appear here.',
      emptyFiltered: 'No suggestion matches the current filters.',
      confidence: {
        high: 'High',
        medium: 'Medium',
        low: 'Low',
      },
      confidenceAria: 'Confidence {level}, {pct}%',
      announceValidated: '{code} retained.',
      announceRejected: '{code} rejected.',
      retainedOne: '{count} diagnosis retained',
      retainedMany: '{count} diagnoses retained',
      retainedSee: 'View',
      precisionsTitle: 'Other refinements for “{terme}”',
      matchedTerm: 'Matched term:',
      matchedTermTitle: 'View in the report',
      passageOms: 'Passage analysed (WHO):',
      passageOmsTitle: 'Segment sent to the WHO for this suggestion',
      compare: 'Compare',
      compareTitle: 'View the parent code and related codes',
      compareEmpty: 'No related code in the built-in reference.',
      parent: 'Parent',
      related: 'Related',
      relatedMore:
        'And {count} more codes: search for “{categorie}” in the code search.',
      alreadyValidatedTitle: 'Already in the kept diagnoses',
      validateCodeTitle: 'Validate this code',
      badgeIcd10: 'ICD-10',
      badgeIcd11: 'ICD-11',
      sourceApiTitle: 'Code from the WHO ICD-11 classification',
      sourceLocalTitle: 'Code from the French ICD-10 2027 (ATIH)',
      sectionApi: 'ICD-11 (WHO)',
      sectionLocal: 'Built-in ICD-10',
      legend: 'Ordered: {first} then {second} · threshold ≥ {pct} %',
      keyboardHintBefore: 'Keyboard:',
      keyboardHintMove: 'move between suggestions,',
      keyboardHintValidate: 'validate,',
      keyboardHintReject: 'reject.',
      contexte: {
        antecedent: 'History',
        antecedentTitle:
          'Mentioned as past history: code it, if relevant, as a secondary diagnosis.',
        familial: 'Family',
        familialTitle:
          'Mentioned in a relative: not, a priori, a condition of the patient.',
      },
    },
    validated: {
      title: 'Kept diagnoses',
      empty: 'The codes you keep will appear here, ready to export.',
      note: 'Note',
      notePlaceholder: 'Free note…',
      addManual: '+ Add a code manually',
      codePlaceholder: 'Code (e.g. I10)',
      codeAria: 'ICD-10 code',
      labelPlaceholder: 'Free label',
      labelAria: 'Diagnosis label',
      duplicate: 'This code is already in the kept diagnoses.',
      edit: 'Edit',
      editAria: 'Edit {code}',
      save: 'Save',
      moveUp: 'Move up',
      moveDown: 'Move down',
      moveUpAria: 'Move up {code}',
      moveDownAria: 'Move down {code}',
      moved: '{code} moved to position {position}',
      removed: '{code} removed.',
      edited: '{code} edited.',
      replaced: '{ancien} replaced with {nouveau}.',
      added: '{code} added to the kept diagnoses.',
      addedUnknown:
        '{code} added to the kept diagnoses — not in the built-in reference, to be checked.',
      clear: 'Clear the list',
      clearedOne:
        'List cleared: {count} diagnosis removed. “Undo” brings it back.',
      clearedMany:
        'List cleared: {count} diagnoses removed. “Undo” brings them back.',
      orderHint:
        'The order of this list is the order of the exports, the copy and the print-out.',
      roleAria: 'PMSI role of {code}',
      roleTitle:
        'Role in the French PMSI summary: one principal diagnosis (placed first), one related diagnosis (right after), the others secondary.',
      roleOption: {
        dp: 'DP',
        dr: 'DR',
        das: 'DAS',
      },
      roleOptionLong: {
        dp: 'DP — principal diagnosis',
        dr: 'DR — related diagnosis',
        das: 'DAS — secondary diagnosis',
      },
      roleSet: '{code} set as {role}, at position {position}.',
    },
    export: {
      clipboard: 'Clipboard',
      download: 'Download',
      sendShare: 'Send / share',
      more: 'Other formats',
      copyList: 'Copy for EHR',
      copied: '✓ Copied for EHR',
      txt: 'Text (.txt)',
      csv: 'Spreadsheet (.csv)',
      json: 'JSON',
      printPdf: 'Print / PDF',
      emailTitle: 'Opens your email app with a text summary',
      shareTitle: 'Share menu: send a text file or the content',
      hint: 'Text (.txt): readable file (date, diagnoses, report). JSON: structured data with annotations. Email / Share: the same content as plain text.',
      reportTitle: 'Report — Mister CIM-10 — {date}',
      reportValidatedHeading: 'Kept diagnoses:',
      reportSourceHeading: 'Source text:',
      reportEmpty: '(empty)',
      csvHeader: 'code,label,note,validated_at',
      csvRoleHeader: 'pmsi_role',
      emailSubject: 'Mister CIM-10 — diagnoses',
      shareDocTitle: 'Mister CIM-10 — diagnoses',
    },
    settings: {
      kicker: 'Configuration',
      title: 'Settings',
      leadBefore:
        'Tune how fine the suggestions are, and the WHO connection if you use your own account. To get one, follow the guide on the ',
      leadAfter: ' page (WHO account section).',
      sourceTitle: 'Suggestions',
      sourceHint:
        'The analysis queries both classifications. Display order is set below; offline, only built-in ICD-10 answers.',
      sampleNote:
        'French ICD-10 2027 for hospital coding: file published by ATIH on 3 December 2026, reproduced unmodified (ICD-10 © WHO). This app is not published by ATIH; always check the code you keep.',
      priorityTitle: 'Display order',
      priorityHint:
        'Both are still queried. The one you choose appears first in the list — as on the badges.',
      priorityApi: 'ICD-11',
      priorityApiHint: 'WHO classification, online',
      priorityLocal: 'ICD-10',
      priorityLocalHint: 'French ICD-10 2027 (ATIH), offline',
      thresholdTitle: 'Minimum confidence threshold',
      thresholdHint:
        'Suggestions with a confidence below this threshold stay hidden from the list by default.',
      thresholdFrom: 'Show from',
      omsTitle: 'WHO connection (ICD-11)',
      omsResources: 'WHO resources',
      omsPortal: 'ICD API portal',
      omsApiDoc: 'API documentation',
      omsGateway: 'Gateway',
      omsGatewaySite: 'the site’s own',
      omsAccount: 'WHO account',
      omsAccountGateway: 'the gateway’s',
      omsAccountYours: 'yours ({id}), overriding',
      omsOverridden: 'overridden',
      omsFixedHint:
        'The configuration is set by this installation: WHO answers with nothing to configure. You can only override it.',
      omsOverrideSummary: 'Override the configuration',
      omsOverrideHint:
        'For a WHO account of your own (your requests then go out under your credentials and quotas), or another classification version or label language. Client ID and secret go together: one without the other is rejected.',
      omsDefaultOption: '{valeur} (installation)',
      omsReset: 'Back to the site configuration',
      omsNoGateway:
        'This installation is not connected to WHO: only the built-in ICD-10 dictionary answers, and there is nothing to override.',
      clientId: 'Client ID',
      clientSecret: 'Client secret',
      clientSecretSession:
        'The secret is not stored: it lasts for the session and must be entered again after a reload. Your password manager can fill it in.',
      version: 'Version',
      labelLang: 'Label language',
      omsRisk:
        'An account entered here is saved in this browser: avoid on shared computers. The client secret never leaves the device — not in a shared link, not in a backup.',
      appearanceTitle: 'Appearance',
      themeLabel: 'Theme',
      languageLabel: 'App language',
      disclaimerHiddenTitle: 'Hidden notice',
      disclaimerHiddenHint:
        'Show again on the home screen the notice you may have hidden.',
      disclaimerShown: 'Notice shown again ✓',
      disclaimerReshow: 'Show the notice again',
      dataTitle: 'Data',
      dataSummaryHint: 'Backup and restore',
      backupTitle: 'Backup and restore',
      backupHint:
        'Download your data (current report, kept diagnoses, saved cases, favorites, settings) to a file to back it up or transfer it. The WHO client secret is not included: enter it again on the restored device. Nor is the consent for online dictation: it only applies to this browser.',
      dictationTitle: 'Dictation',
      dictationHint:
        'When the browser can recognize speech on the device, dictation uses it and nothing leaves. Otherwise it goes through the browser vendor’s online service (Google, Microsoft, Apple…), and only after your consent.',
      dictationConsentGiven:
        'Consent given on {date} for online dictation, in this browser.',
      dictationNoConsent:
        'No consent recorded: online dictation will ask for it before starting.',
      dictationRevoke: 'Withdraw my consent',
      dictationRevoked:
        'Consent withdrawn ✓ — online dictation will ask for it again.',
      backupExport: 'Back up everything (.json)',
      backupImport: 'Restore everything…',
      appTitle: 'Application',
      appHint:
        'A banner announces each new version. If the app seems stuck on an old version, reload it: the cache is cleared, your data stays on this device.',
      appReload: 'Reload the app',
      familyTitle: 'Our other apps',
      familySummaryHint: 'Nineteen free apps from the same family',
      familyHint: 'More free apps from the same family.',
      restoreConfirm:
        'Restore data? Current settings and data will be overwritten. The app will restart.',
      importError: 'Import failed. Invalid file.',
    },
    help: {
      title: 'Usage help',
      leadBefore: 'How to use the app day to day, and how to get a ',
      leadStrong: 'WHO developer account',
      leadAfter:
        ' to enable suggestions from the WHO classification service (ICD-11).',
      tocLabel: 'Contents',
      tocUse: 'Using the app',
      tocAccount: 'Create a WHO API account and application',
      tocGateway: 'Gateway and privacy',
      tocLinks: 'Useful links',
      useLead:
        'Nothing to set up to get started: the built-in ICD-10 dictionary (sample) works offline. WHO ICD-11 is added as soon as the gateway is reachable.',
      use1Strong: 'Set the suggestion source',
      use1Mid: 'in the ',
      use1After:
        ' page: built-in ICD-10 dictionary (offline), WHO online (ICD-11 classification), or both combined.',
      use2Strong: 'Enter the report',
      use2Mid: 'on the ',
      use2Link: 'home page',
      use2After:
        ', optionally by voice (browser or mobile keyboard dictation).',
      use3: 'Click Analyze to get code suggestions.',
      use4: 'Keep or dismiss each suggestion. Focus follows the list: you can work through it from the keyboard without leaving the buttons.',
      use5: 'Kept diagnoses appear next to the suggestions on a wide screen, and below them otherwise; you can export them as text (.txt) or spreadsheet (.csv), and send them by email or via the system share.',
      use6: 'Set the order of the kept diagnoses with Move up / Move down: it is the order of the exports and of the print-out. Edit corrects a code in place; the star puts a code in your favorites, from which it is added in one gesture.',
      shortcuts:
        'Shortcuts: Ctrl + Enter in the report runs the analysis. On a suggestion, ↑ and ↓ move to the previous or next one, V validates it, R rejects it. Outside a text field, Ctrl + Z undoes the last action on the kept diagnoses, Ctrl + Shift + Z or Ctrl + Y redoes it (⌘ instead of Ctrl on a Mac).',
      useSourceNoteBefore:
        'To add the WHO ICD-11 classification to the suggestions, see “Going further” below, then the ',
      useSourceNoteAfter: ' page. It is not required for coding.',
      useNote:
        'Suggestions are indicative: you remain responsible for the final choice of codes and for complying with the applicable coding rules.',
      advancedTitle: 'Going further: using your own WHO account',
      advancedHint: 'Optional — the app is already linked to an account',
      accountTitle: 'Create an account to use the WHO API',
      accountIntro:
        'The app already queries the official ICD-11 (MMS) classification service with a provided account: you need not create anything to use it. Create your own only if you would rather your requests went under your credentials and quotas. The WHO then requires OAuth2 authentication — a client ID and a client secret. Here is the usual process.',
      accountDetailsSummary:
        'See the detailed steps (account, client application, credentials)',
      accountStep1Title: '1. Create an account on the ICD API portal',
      openPortal: 'Open the portal: ',
      accountStep1b:
        'Create an account (sign up) or log in if you already have one.',
      accountStep1c: 'Accept the API service terms of use if prompted.',
      accountStep2Title: '2. Register a client “application”',
      accountStep2Intro:
        'The WHO does not give you a simple password for the API: you must declare an application (often called a “client”) that represents your automated usage (here, this web page).',
      accountStep2a:
        'In the portal developer area, create a new application or equivalent (wording depends on the current interface of the site).',
      accountStep2b:
        'Choose the authentication type suited to a server or script: usually client credentials (ID + secret, with no user interaction on each request).',
      accountStep2c:
        'Once created, note the Client ID and generate or copy the Client secret. The secret is often shown only once: keep it somewhere safe.',
      accountStep3Title: '3. Fill in the Mister CIM-10 app',
      goTo: 'Go to ',
      accountStep3aAfter:
        ', “WHO connection” section, open “Override the configuration” and paste the client ID and client secret provided by the portal. They replace the provided account; “Back to the site configuration” clears the override.',
      accountNoteBefore:
        'The exact WHO portal screens may change; when in doubt, see the ',
      accountNoteLink: 'official ICD API documentation',
      accountNoteAfter: ' and the portal FAQs.',
      gatewayTitle: 'Why a gateway?',
      gatewayP1:
        'From a web page, browsers apply security rules (CORS) that prevent calling the WHO API directly. A gateway is a small intermediary service that receives this app’s requests and forwards them to the WHO. This one is deployed WITH the project: nothing for you to install, and it is what carries the WHO account by default.',
      gatewayP2a: 'Its source and guide live in the ',
      gatewayP2b: ' folder of the repository (proxy file and ',
      gatewayP2c:
        ') — useful only if you deploy your own copy of the app. Its address must then be set at build time: the site’s security policy only lets that one through.',
      gatewayNote:
        'The built-in ICD-10 dictionary answers in the page, with no network. WHO suggestions, on the other hand, mean segments of the report are sent to its servers — that is the price of ICD-11.',
      linkPortal: 'ICD API portal (sign-up / applications)',
      linkApiDoc: 'ICD API documentation (version 2)',
      backHome: 'Back to home',
    },
    errors: {
      emptyReport: 'Enter a report before running the analysis.',
      engineUnavailable:
        'The analysis engine could not be loaded. Reload the page once you are back online.',
      oms: {
        proxyUnreachable:
          'Gateway unreachable — check your connection, then try again.',
        credentialsRejected: 'WHO credentials rejected (Client ID / secret).',
        gatewayAccountMissing:
          'The gateway has no usable WHO account: ICD-11 is unavailable. You can override the configuration with your own, in Settings.',
        corsForbidden: 'Origin not allowed by the gateway (CORS).',
        authFailed: 'WHO authentication failed (HTTP {status}).',
        authInvalid: 'Invalid WHO authentication response.',
        proxyUnreachableAnalyze: 'Gateway unreachable during WHO analysis.',
        sessionExpired: 'WHO session expired — run the analysis again.',
        analyzeFailed: 'WHO error during analysis (HTTP {status}).',
        unknown: 'Unexpected error during analysis.',
        offlineSkipped:
          'Offline: only the built-in ICD-10 dictionary answered, the WHO lookup was skipped.',
        notConfigured:
          'This installation is not connected to the WHO: only the built-in ICD-10 dictionary answered. The gateway is set at deployment time, not from the application.',
        localKept:
          '{raison} The built-in ICD-10 dictionary codes are still shown.',
      },
    },
    footer: {
      privacy:
        'No clinical data is stored on our servers: the report and analysis stay in your browser. When the WHO gateway answers, segments of the report are sent to it to obtain ICD-11 codes; offline, nothing leaves. Online dictation, if you accept it, sends your voice to your browser’s service. Only your settings may be saved locally on this device.',
      source: 'Source code on GitHub',
      coffee: 'Buy me a coffee',
    },
  },
} as const;

export type Locale = keyof typeof messages;
export type Messages = (typeof messages)['fr'];
