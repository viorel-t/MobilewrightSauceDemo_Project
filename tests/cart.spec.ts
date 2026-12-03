import { test, expect } from '@mobilewright/test';
import * as allure from 'allure-js-commons';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

test('Cosul fara produse afiseaza mesajul de cos gol', async ({ screen }) => {
  const catalog = new ProductsPage(screen);
  const cos = new CartPage(screen);

  await allure.description(
    'Verifica daca la deschiderea cosului fara produse ' +
    'se afiseaza mesajul corespunzator.'
  );
  await allure.feature('Cos de cumparaturi');
  await allure.story('Cos gol');
  await allure.severity('normal');
  await allure.tag('smoke');

  await allure.step('Verifica afisarea catalogului', async () => {
    await expect(catalog.titluCatalog()).toBeVisible();
  });

  await allure.step('Deschide cosul de cumparaturi', async () => {
    await cos.deschideCosul();
  });

  await allure.step('Verifica mesajul pentru cosul gol', async () => {
    await expect(cos.mesajCosGol()).toBeVisible();
  });
});

test('Produsul adaugat apare in cos cu nume si pret corect', async ({ screen }) => {
  test.setTimeout(180_000);
  
  const catalog = new ProductsPage(screen);
  const produs = new ProductDetailsPage(screen);
  const cos = new CartPage(screen);

  await allure.description(
    'Pornind de la cosul gol, adauga al treilea produs cu cantitatea 1 ' +
    'si verifica numele si pretul afisate in cos.'
  );
  await allure.feature('Cos de cumparaturi');
  await allure.story('Adaugare produs');
  await allure.severity('critical');
  await allure.tag('smoke');

  await expect(catalog.titluCatalog()).toBeVisible();

  const numeAsteptat = await catalog.titluProdus(2).getText();
  const pretAsteptat = await catalog.pretProdus(2).getText();

  await allure.step('Deschide detaliile produsului', async () => {
    await catalog.deschideProdus(2);
    await expect(produs.butonAdaugaInCos()).toBeVisible();
  });

  await allure.step('Adauga produsul si deschide cosul', async () => {
    await produs.adaugaInCos();
    await cos.deschideCosul();
  });

  await allure.step('Verifica numele, pretul si cantitatea produsului din cos', async () => {
    await expect(cos.numeProdus(numeAsteptat)).toBeVisible();
    await expect(cos.pretProdus(pretAsteptat)).toBeVisible();
    await expect(cos.cantitateProdus()).toHaveText('1');
  });
});

test('Userul poate adauga trei bucati din acelasi produs', async ({ screen }) => {
  test.setTimeout(180_000);
  
  const catalog = new ProductsPage(screen);
  const produs = new ProductDetailsPage(screen);
  const cos = new CartPage(screen);

  await allure.description(
    'Pornind de la un cos gol, selecteaza cantitatea 3 in detalii ' +
    'si verifica produsul si cantitatea din cos.'
  );
  await allure.feature('Cos cumparaturi');
  await allure.story('Adaugare mai multe bucati');
  await allure.severity('critical');

  await expect(catalog.titluCatalog()).toBeVisible();

  const numeAsteptat = await catalog.titluProdus(0).getText();
  const pretAsteptat = await catalog.pretProdus(0).getText();

  await allure.step('Deschide detaliile produsului', async () => {
    await catalog.deschideProdus(0);
    await expect(produs.butonAdaugaInCos()).toBeVisible();
    await expect(produs.cantitateProdus()).toHaveText('1');
  });

  await allure.step('Selecteaza trei bucati', async () => {
    await produs.maresteCantitatea();
    await expect(produs.cantitateProdus()).toHaveText('2');

    await produs.maresteCantitatea();
    await expect(produs.cantitateProdus()).toHaveText('3');
  });

  await allure.step('Adauga produsul si deschide cosul', async () => {
    await produs.adaugaInCos();
    await cos.deschideCosul();
  });

  await allure.step('Verifica produsul si cantitatea din cos', async () => {
    await expect(cos.numeProdus(numeAsteptat)).toBeVisible();
    await expect(cos.pretProdus(pretAsteptat)).toBeVisible();
    await expect(cos.cantitateProdus()).toHaveText('3');
  });
});