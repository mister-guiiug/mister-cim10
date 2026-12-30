import { expect, test } from '@playwright/test';

/**
 * LA CIM-10 FR COMPLÈTE, DANS UN VRAI NAVIGATEUR. Les tests unitaires lisent
 * le fichier sur le disque ; ce qu'ils ne peuvent pas voir, c'est qu'il est
 * bien servi, lu, puis GARDÉ : sans cela, « répond hors connexion » serait
 * faux au premier rechargement sans réseau.
 */
test('un code hors des termes courants se trouve, puis hors connexion @critical', async ({
  page,
  context,
  browserName,
}) => {
  // Au téléphone, la recherche est derrière un onglet ; au bureau, elle est là.
  const ouvrirRecherche = async () => {
    const onglet = page.getByRole('tab', { name: /retenus|retained/i });
    await expect(champ.or(onglet).first()).toBeVisible();
    if (await onglet.isVisible()) await onglet.click();
  };

  await page.goto('/');
  const champ = page.getByRole('searchbox', {
    name: /chercher un code|search an icd-10 code/i,
  });
  const resultats = page.getByRole('list', {
    name: /résultats de la recherche|code search results/i,
  });
  const complete = page.getByText(
    /toute la CIM-10 FR 2027|whole French ICD-10/i
  );

  await ouvrirRecherche();
  await champ.fill('maladie de lyme');
  await expect(complete).toBeVisible({ timeout: 15_000 });
  await expect(resultats.getByText('A69.2', { exact: true })).toBeVisible();

  // La liste est bornée : elle dit qu'il reste des codes, sans quoi « 12 codes
  // trouvés » passerait pour le compte entier.
  await champ.fill('pneumopathie');
  await expect(
    page.getByText(/les 12 premiers codes|first 12 codes/i)
  ).toBeVisible();

  // Hors connexion après rechargement : la coquille vient du service worker,
  // le référentiel du stockage de l'appareil. Playwright ne sait couper le
  // réseau sous un service worker que dans Chromium.
  test.skip(browserName !== 'chromium', 'service worker : Chromium seulement');
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await expect
    .poll(() =>
      page.evaluate(async () => {
        const cache = await caches.open('cim10-referentiel');
        return (await cache.keys()).length;
      })
    )
    .toBe(1);
  await context.setOffline(true);
  await page.reload();
  await ouvrirRecherche();
  await champ.fill('maladie de lyme');
  await expect(complete).toBeVisible({ timeout: 15_000 });
  await expect(resultats.getByText('A69.2', { exact: true })).toBeVisible();
});
