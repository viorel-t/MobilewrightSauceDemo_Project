import {test, expect} from '@mobilewright/test';
import * as allure from 'allure-js-commons';

test('Catalogul afiseaza titlul Products', async ({screen}) => {
  await allure.description('La pornirea aplicatiei Sauce Labs Demo, ecranul ' + 
    'initial trebuie sa afiseze titlul exact „Products”.');
  await allure.feature('Catalog produse');
  await allure.severity('normal');
  await allure.tag('smoke');

  await allure.step('Verifica dacă titlul Products este vizibil', async () => {
    await expect(screen.getByText('Products', {exact: true})).toBeVisible();
  }); 
});


test('Catalogul afisează cel putin un produs', async ({ screen }) => {
  await allure.description('Verifica daca in catalog este vizibil ' + 
    'titlul a cel putin unui produs.');
  await allure.feature('Catalog produse');
  await allure.severity('normal');
  await allure.tag('smoke');

  const primulTitluDeProdus = screen
    .getByTestId('com.saucelabs.mydemoapp.android:id/titleTV')
    .nth(0);

  await allure.step('Verifica vizibilitatea titlului primului produs', async () => {
    await expect(primulTitluDeProdus).toBeVisible();
  });
});