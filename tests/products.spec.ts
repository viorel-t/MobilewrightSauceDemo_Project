import {test, expect} from '@mobilewright/test';
import * as allure from 'allure-js-commons';
import {ProductsPage} from '../pages/ProductsPage';
import {ProductDetailsPage} from '../pages/ProductDetailsPage';

test('Catalogul afiseaza titlul Products', async ({ screen }) => {
  const catalog = new ProductsPage(screen);

  await allure.description(
    'La pornirea aplicatiei, catalogul afiseaza titlul "Products".'
  );
  await allure.feature('Catalog produse');
  await allure.severity('normal');
  await allure.tag('smoke');

  await allure.step('Verifica titlul catalogului', async () => {
    await expect(catalog.titluCatalog()).toBeVisible();
  });
});


test('Catalogul afiseaza cel putin un produs', async ({ screen }) => {
  const catalog = new ProductsPage(screen);

  await allure.description(
    'Verifica daca in catalog este vizibil ' + 
    'titlul a cel putin un produs.');
  await allure.feature('Catalog produse');
  await allure.severity('normal');
  await allure.tag('smoke');

  await allure.step('Verifica vizibilitatea titlului produsului', async () => {
    await expect(catalog.titluProdus()).toBeVisible();
  });
});


test('Catalogul afiseaza detaliile produsului', async ({ screen }) => {
  const produs = new ProductDetailsPage(screen);
  const catalog = new ProductsPage(screen);

  await allure.description(
    'Verifica daca la tap pe un produs ' + 
    'apare fereastra de detalii.');
  await allure.feature('Catalog produse');
  await allure.severity('normal');
  await allure.tag('smoke');

  await allure.step('Verifica vizibilitatea paginii de detalii a produsului', async () => {
    await catalog.deschideProdus();
    await expect(produs.butonAdaugaInCos()).toBeVisible();
  });
});


test('Detaliile corespund produsului selectat', async ({ screen }) => {
  const produs = new ProductDetailsPage(screen);
  const catalog = new ProductsPage(screen);  

  await allure.description(
    'Verifica daca numele si pretul din detalii corespund ' +
    'produsului selectat din catalog.'
  );
  await allure.feature('Catalog produse');
  await allure.story('Detalii produs');
  await allure.severity('normal');

  const numeAsteptat = await catalog.titluProdus().getText();
  const pretAsteptat = await catalog.pretProdus().getText();

  await allure.step('Deschide detaliile primului produs', async () => {
    await catalog.deschideProdus();
    await expect(produs.butonAdaugaInCos()).toBeVisible();
  });

  await allure.step('Verifica numele produsului in detalii', async () => {
    await expect(produs.numeProdus(numeAsteptat)).toBeVisible();
  });

  await allure.step('Verifica pretul produsului in detalii', async () => {
    await expect(produs.pretProdus(pretAsteptat)).toBeVisible();
  });
});