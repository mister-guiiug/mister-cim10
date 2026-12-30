import { useSyncExternalStore } from 'react';
import {
  abonnerReferentiel,
  etatReferentiel,
  type EtatReferentiel,
} from './referentiel';

/** L'état du référentiel complet ; le composant se redessine quand il arrive. */
export function useReferentiel(): EtatReferentiel {
  return useSyncExternalStore(
    abonnerReferentiel,
    etatReferentiel,
    etatReferentiel
  );
}
