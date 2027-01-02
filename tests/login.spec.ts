import { test, expect } from '@mobilewright/test';
import * as allure from 'allure-js-commons';

import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';

test('Autentificarea cu date valide deschide catalogul', async ({ screen }) => {
  const login = new LoginPage(screen);
  const catalog = new ProductsPage(screen);

  await allure.description(
    'Verifica daca utilizatorul se poate autentifica folosind date valide ' +
    'si daca dupa autentificare este afisat catalogul de produse.',
  );
  await allure.feature('Autentificare');
  await allure.story('Date valide');
  await allure.severity('critical');
  await allure.tag('smoke');

  await allure.step('Deschide formularul de autentificare', async () => {
    await login.deschide();

    await expect(login.campUtilizator()).toBeVisible();
    await expect(login.campParola()).toBeVisible();
  });

  await allure.step('Completeaza datele valide', async () => {
    await login.completeazaDate('bod@example.com', '10203040');
  });

  await allure.step('Trimite formularul de autentificare', async () => {
    await login.autentificare();
  });

  await allure.step('Verifica revenirea la catalog', async () => {
    await expect(catalog.titluCatalog()).toBeVisible();
    await expect(login.campUtilizator()).not.toBeVisible();
    await expect(login.butonLogin()).not.toBeVisible();
  });
});


test('Autentificarea cu parola incorecta este respinsa', async ({ screen }) => {
  const login = new LoginPage(screen);

  await allure.description(
    'Verifica daca autentificarea cu un utilizator valid si o parola ' +
    'incorecta este respinsa, cu afisarea unui mesaj de eroare.',
  );
  await allure.feature('Autentificare');
  await allure.story('Parola incorecta');
  await allure.severity('critical');
  await allure.tag('regression');

  await allure.step('Deschide formularul de logare', async () => {
    await login.deschide();

    await expect(login.campUtilizator()).toBeVisible();
    await expect(login.campParola()).toBeVisible();
  });

  await allure.step('Completeaza utilizatorul valid si parola incorecta', async () => {
    await login.completeazaDate('bod@example.com', 'parola-gresita');
  });

  await allure.step('Trimite formularul de logare', async () => {
    await login.autentificare();
  });

  await allure.step('Verifica respingerea autentificarii', async () => {
    await expect(login.mesajEroareAutentificare()).toBeVisible();
    await expect(login.campUtilizator()).toBeVisible();
    await expect(login.butonLogin()).toBeVisible();
  });
});