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
  await allure.feature('Cos cumparaturi');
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
  
  const catalog = new ProductsPage(screen);
  const produs = new ProductDetailsPage(screen);
  const cos = new CartPage(screen);

  await allure.description(
    'Pornind de la cosul gol, adauga al treilea produs cu cantitatea 1 ' +
    'si verifica numele si pretul afisate in cos.'
  );
  await allure.feature('Cos cumparaturi');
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


test('Userul poate adauga doua produse diferite in cos', async ({ screen }) => {
  
  const catalog = new ProductsPage(screen);
  const produs = new ProductDetailsPage(screen);
  const cos = new CartPage(screen);

  await allure.description(
    'Pornind de la un cos gol, adauga cate o bucata din doua produse ' +
    'diferite si verifica prezenta si cantitatea fiecaruia.'
  );
  await allure.feature('Cos cumparaturi');
  await allure.story('Adaugare doua produse diferite');
  await allure.severity('critical');

  await expect(catalog.titluCatalog()).toBeVisible();

  const primulNume = await catalog.titluProdus(0).getText();
  const alDoileaNume = await catalog.titluProdus(2).getText();

  expect(primulNume).not.toBe(alDoileaNume);

  await allure.step('Adauga primul produs cu cantitatea 1', async () => {
    await catalog.deschideProdus(0);
    await expect(produs.cantitateProdus()).toHaveText('1');
    await produs.adaugaInCos();
  });

  await allure.step('Revine la catalog', async () => {
    await produs.revinoLaCatalog();
    await expect(catalog.titluCatalog()).toBeVisible();
  });

  await allure.step('Adauga al treilea produs cu cantitatea 1', async () => {
    await catalog.deschideProdus(2);
    await expect(produs.cantitateProdus()).toHaveText('1');
    await produs.adaugaInCos();
  });
 
  await allure.step('Deschide cosul', async () => {
    await cos.deschideCosul();
  });

  await allure.step('Verifica primul produs din cos', async () => {
    await expect(cos.numeProdus(primulNume)).toBeVisible();
    await expect(cos.cantitateProdus(0)).toHaveText('1');
  });

  await allure.step('Deruleaza pana la al doilea produs', async () => {
    const cantitateAlDoileaProdus = cos.cantitateProdus(1);
    const numarMaximDerulari = 5;
    
    for (let i = 0; i < numarMaximDerulari; i++) {
      if (await cantitateAlDoileaProdus.isVisible()) {
        break;
      }

      await cos.deruleazaCosul();
    }
    
    await expect(cos.numeProdus(alDoileaNume)).toBeVisible();
    await expect(cantitateAlDoileaProdus).toHaveText('1');
    
  });

  await allure.step('Verifica numarul total de produse', async () => {
    await expect(cos.nrTotalBucati()).toHaveText('2 Items');
  });

});


test('Cresterea cantitatii din cos actualizeaza totalul', async ({ screen }) => {
  const catalog = new ProductsPage(screen);
  const produs = new ProductDetailsPage(screen);
  const cos = new CartPage(screen);

  await allure.description(
    'Verifica daca marirea cantitatii unui produs din cos de la 1 la 2 ' +
    'actualizeaza cantitatea, numarul total de bucati si pretul total.',
  );
  await allure.feature('Cos cumparaturi');
  await allure.story('Modificarea cantitatii');
  await allure.severity('normal');
  await allure.tag('regression');

  await allure.step('Adauga primul produs in cos', async () => {
    await catalog.deschideProdus();
    await produs.butonAdaugaInCos().tap();
  });

  await allure.step('Deschide cosul', async () => {
    await cos.deschideCosul();
    await expect(cos.titluCos()).toBeVisible();
  });

  await allure.step('Verifica valorile initiale', async () => {
    await expect(cos.cantitateProdus()).toHaveText('1');
    await expect(cos.nrTotalBucati()).toHaveText(/^1\s+Items?$/i);
    await expect(cos.pretTotal()).toHaveText(/^\$\s*29\.99$/);
  });

  await allure.step('Creste cantitatea cu o bucata', async () => {
    await cos.cresteCantitatea();
  });

  await allure.step('Verifica actualizarea cantitatii si totalului', async () => {
    await expect(cos.cantitateProdus()).toHaveText('2');
    await expect(cos.nrTotalBucati()).toHaveText(/^2\s+Items?$/i);
    await expect(cos.pretTotal()).toHaveText(/^\$\s*59\.98$/);
  });
});


test('Scaderea cantitatii din cos actualizeaza totalul', async ({ screen }) => {
  const catalog = new ProductsPage(screen);
  const produs = new ProductDetailsPage(screen);
  const cos = new CartPage(screen);

  await allure.description(
    'Verifica daca scaderea cantitatii unui produs din cos de la 2 la 1 ' +
    'actualizeaza cantitatea, numarul total de bucati si pretul total.',
  );
  await allure.feature('Cos cumparaturi');
  await allure.story('Modificarea cantitatii');
  await allure.severity('normal');
  await allure.tag('regression');

  await allure.step('Adauga primul produs si deschide cosul', async () => {
    await catalog.deschideProdus();
    await produs.butonAdaugaInCos().tap();

    await cos.deschideCosul();
    await expect(cos.titluCos()).toBeVisible();
    await expect(cos.cantitateProdus()).toHaveText('1');
  });

  await allure.step('Creste cantitatea la doua bucati', async () => {
    await cos.cresteCantitatea();

    await expect(cos.cantitateProdus()).toHaveText('2');
    await expect(cos.nrTotalBucati()).toHaveText(/^2\s+Items?$/i);
    await expect(cos.pretTotal()).toHaveText(/^\$\s*59\.98$/);
  });

  await allure.step('Scade cantitatea cu o bucata', async () => {
    await cos.scadeCantitatea();
  });

  await allure.step('Verifica actualizarea cantitatii si totalului', async () => {
    await expect(cos.cantitateProdus()).toHaveText('1');
    await expect(cos.nrTotalBucati()).toHaveText(/^1\s+Items?$/i);
    await expect(cos.pretTotal()).toHaveText(/^\$\s*29\.99$/);
  });
});


test('Scaderea cantitatii de la unu goleste cosul', async ({ screen }) => {
  const catalog = new ProductsPage(screen);
  const produs = new ProductDetailsPage(screen);
  const cos = new CartPage(screen);

  await allure.description(
    'Verifica daca apasarea butonului minus pentru singurul produs ' +
    'din cos, cu cantitatea 1, elimina produsul si afiseaza cosul gol.',
  );
  await allure.feature('Cos cumparaturi');
  await allure.story('Modificarea cantitatii');
  await allure.severity('normal');
  await allure.tag('regression');

  await allure.step('Adauga un produs si deschide cosul', async () => {
    await catalog.deschideProdus();
    await produs.butonAdaugaInCos().tap();

    await cos.deschideCosul();
    await expect(cos.titluCos()).toBeVisible();
    await expect(cos.cantitateProdus()).toHaveText('1');
  });

  await allure.step('Scade cantitatea de la unu la zero', async () => {
    await cos.scadeCantitatea();
  });

  await allure.step('Verifica afisarea cosului gol', async () => {
    await expect(cos.mesajCosGol()).toBeVisible();

    await expect(cos.cantitateProdus()).not.toBeVisible();
  });
});


test('Totalul cosului este corect pentru produse diferite', async ({ screen }) => {
  const catalog = new ProductsPage(screen);
  const produs = new ProductDetailsPage(screen);
  const cos = new CartPage(screen);

  const primulNume = 'Sauce Labs Backpack';
  const alDoileaNume = 'Sauce Labs Backpack (orange)';

  await allure.description(
    'Verifica totalul pentru doua bucati din primul produs si o bucata ' +
    'din al doilea produs, fiecare avand pretul de 29.99.',
  );
  await allure.feature('Cos cumparaturi');
  await allure.story('Calcularea totalului');
  await allure.severity('critical');
  await allure.tag('regression');

  await allure.step('Adauga doua bucati din primul produs', async () => {
    await catalog.deschideProdus(0);

    await expect(produs.numeProdus(primulNume)).toBeVisible();
    await expect(produs.cantitateProdus()).toHaveText('1');

    await produs.maresteCantitatea();
    await expect(produs.cantitateProdus()).toHaveText('2');

    await produs.adaugaInCos();
  });

  await allure.step('Revine la catalog si cauta produsul portocaliu', async () => {
    await produs.revinoLaCatalog();
    await expect(catalog.titluCatalog()).toBeVisible();

    const alDoileaProdus = catalog.produsDupaNume(alDoileaNume);

    for (let incercare = 0; incercare < 6; incercare++) {
      if (await alDoileaProdus.isVisible()) {
        break;
      }

      await catalog.deruleazaCatalogul();
    }

    await expect(alDoileaProdus).toBeVisible();
    await catalog.deschideProdus(2);
  });

  await allure.step('Adauga o bucata din produsul portocaliu', async () => {
    await expect(produs.numeProdus(alDoileaNume)).toBeVisible();
    await expect(produs.cantitateProdus()).toHaveText('1');

    await produs.adaugaInCos();
  });

  await allure.step('Deschide cosul', async () => {
    await cos.deschideCosul();
    await expect(cos.titluCos()).toBeVisible();
  });

  await allure.step('Verifica trei bucati si totalul de 89.97', async () => {
    await expect(cos.nrTotalBucati()).toHaveText(/^3\s+Items?$/i);
    await expect(cos.pretTotal()).toHaveText(/^\$\s*89\.97$/);
  });
});