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


test('Utilizatorul poate reveni la catalog din detaliile produsului', async ({ screen }) => {
  const catalog = new ProductsPage(screen);
  const produs = new ProductDetailsPage(screen);

  await allure.description(
    'Verifica daca utilizatorul poate reveni din detaliile unui produs ' +
    'la catalog folosind butonul BACK al sistemului Android.'
  );
  await allure.feature('Catalog produse');
  await allure.story('Revenire la catalog');
  await allure.severity('normal');
  await allure.tag('smoke');

  await allure.step('Deschide detaliile primului produs', async () => {
    await catalog.deschideProdus();
    await expect(produs.butonAdaugaInCos()).toBeVisible();
  });

  await allure.step('Revenire la catalog', async () => {
    await produs.revinoLaCatalog();
  });

  await allure.step('Verifica titlul si prezenta unui produs in catalog', async () => {
    await expect(catalog.titluCatalog()).toBeVisible();
    await expect(catalog.titluProdus()).toBeVisible();
  });
});


test('Sortare dupa nume crescator verifica primele doua produse', async ({ screen }) => {
  const catalog = new ProductsPage(screen);

  await allure.description(
    'Verifica ordinea alfabetica a primelor doua produse dupa ' +
    'alegerea sortarii din lista, in crescator.'
  );
  await allure.feature('Catalog produse');
  await allure.story('Sortare dupa nume');
  await allure.severity('normal');

  await allure.step('Selecteaza sortarea crescatoare', async () => {
    await catalog.sorteazaDupaNumeCrescator();
  });

  await allure.step('Verifica ordinea primelor doua produse', async () => {
    const primulNume = await catalog.titluProdus(0).getText();
    const alDoileaNume = await catalog.titluProdus(1).getText();

    // comparam primul cu al doilea nume
    // daca localeCompare < 0 => primul nume este inaintea celui de-al doilea
    // daca localeCompare > 0 => primul nume este dupa cel de-al doilea
    expect(
      primulNume.localeCompare(alDoileaNume, 'en')
    ).toBeLessThan(0);
  });
});


test('Sortare dupa nume descrescator verifica primele doua produse', async ({ screen }) => {
  const catalog = new ProductsPage(screen);

  await allure.description(
    'Verifica ordinea invers alfabetica a primelor doua produse dupa ' +
    'alegerea sortarii din lista, in descrescator.'
  );
  await allure.feature('Catalog produse');
  await allure.story('Sortare dupa nume');
  await allure.severity('normal');

  await allure.step('Selecteaza sortarea descrescatoare', async () => {
    await catalog.sorteazaDupaNumeDescrescator();

    const primulNume = await catalog.titluProdus(0).getText();
    const alDoileaNume = await catalog.titluProdus(1).getText();

    // comparam primul cu al doilea nume
    // daca localeCompare < 0 => primul nume este inaintea celui de-al doilea
    // daca localeCompare > 0 => primul nume este dupa cel de-al doilea    
    expect(
      primulNume.localeCompare(alDoileaNume, 'en')
    ).toBeGreaterThan(0);
  });

});


test('Sortare dupa pret descrescator verifica primele doua produse', async ({ screen }) => {
  const catalog = new ProductsPage(screen);

  await allure.description(
    'Verifica ordinea descrescatoare a primelor doua produse dupa ' +
    'alegerea sortarii din lista, cu pret descrescator.'
  );
  await allure.feature('Catalog produse');
  await allure.story('Sortare dupa pret');
  await allure.severity('normal');

  await allure.step('Selecteaza sortarea descrescatoare', async () => {
    await catalog.sorteazaDupaPretDescrescator();

    const primulPretText = await catalog.pretProdus(0).getText();
    const alDoileaPretText = await catalog.pretProdus(1).getText();

    const primulPret = Number(primulPretText.replace('$', '').trim());
    const alDoileaPret = Number(alDoileaPretText.replace('$', '').trim());

    expect(Number.isFinite(primulPret)).toBe(true);
    expect(Number.isFinite(alDoileaPret)).toBe(true);
   
    expect(primulPret).toBeGreaterThan(0);
    expect(alDoileaPret).toBeGreaterThan(0);

    // comparam primul cu al doilea pret
    // daca primulPret >= cu al doileaPret: sortarea este corecta
    expect(primulPret).toBeGreaterThanOrEqual(alDoileaPret);
  });

});


test('Sortare dupa pret crescator verifica primele doua produse', async ({ screen }) => {
  const catalog = new ProductsPage(screen);

  await allure.description(
    'Verifica ordinea crescatoare a preturilor pentru ' +
    'primele doua produse, dupa alegerea sortarii din lista.'
  );
  await allure.feature('Catalog produse');
  await allure.story('Sortare dupa pret');
  await allure.severity('normal');

  await allure.step('Selecteaza sortarea crescatoare', async () => {
    await catalog.sorteazaDupaPretDescrescator();

    const primulPretText = await catalog.pretProdus(0).getText();
    const alDoileaPretText = await catalog.pretProdus(1).getText();

    const primulPret = Number(primulPretText.replace('$', '').trim());
    const alDoileaPret = Number(alDoileaPretText.replace('$', '').trim());

    expect(Number.isFinite(primulPret)).toBe(true);
    expect(Number.isFinite(alDoileaPret)).toBe(true);
   
    expect(primulPret).toBeGreaterThan(0);
    expect(alDoileaPret).toBeGreaterThan(0);

    // comparam primul pret cu al doilea pret
    // daca primulPret <= cu al doileaPret: sortarea este corecta
    expect(primulPret).toBeLessThanOrEqual(alDoileaPret);
  });

});


test('Derularea catalogului afiseaza produse din afara ecranului', async ({ screen }) => {
  //test.setTimeout(180_000);
  
  const catalog = new ProductsPage(screen);
  const numeProdus = 'Test.allTheThings() T-Shirt (purple)';
  const produsCautat = catalog.produsDupaNume(numeProdus);

  await allure.description(
    'Verifica daca un produs aflat initial in afara ecranului ' +
    'devine vizibil dupa derularea catalogului.'
  );
  await allure.feature('Catalog produse');
  await allure.story('Derularea catalogului');
  await allure.severity('normal');

  await allure.step('Verifica starea initiala a catalogului', async () => {
    await expect(catalog.titluCatalog()).toBeVisible();
    await expect(catalog.titluProdus()).toBeVisible();
    await expect(produsCautat).not.toBeVisible();
  });

  await allure.step('Deruleaza pana la produsul cautat', async () => {
    const numarMaximDerulari = 10;

    for (let i = 0; i < numarMaximDerulari; i++) {
      if (await produsCautat.isVisible()) {
        break;
      }

      await catalog.deruleazaCatalogul();
    }

    await expect(produsCautat).toBeVisible();
  });
});


test('Se deschid din catalog detaliile celui de-al doilea produs', async ({ screen }) => {
  // Produs: "Sauce Labs Backpack (green)"
  // al doilea produs la sortarea activa Name-Ascending
  // La selectarea acestuia se produce inchiderea aplicatiei.
  
  const catalog = new ProductsPage(screen);
  const produs = new ProductDetailsPage(screen);

  await allure.description(
    'Imediat dupa lansarea aplicatiei, deschid al doilea produs ' +
    '**(Sauce Labs Backpack (green))** ' +
    'din catalog si verific afisarea detaliilor.'
  );
  await allure.link(
    'https://github.com/viorel-t/MobilewrightSauceDemo_Project/issues/1#issue-6933292676',
    'Bug: inchidere aplicatie la selectarea produsului',
    'issue',
  );
  await allure.feature('Catalog produse');
  await allure.story('Detalii produs');
  await allure.severity('critical');

  await expect(catalog.titluCatalog()).toBeVisible();

  await allure.step('Deschid al doilea produs', async () => {
    await catalog.deschideProdus(1);
    await expect(produs.butonAdaugaInCos()).toBeVisible();
  });
});