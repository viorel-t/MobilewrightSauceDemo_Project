import type { Screen } from '@mobilewright/core';

export class ProductsPage {
  constructor(private readonly screen: Screen) {}

  titluCatalog() {
    return this.screen.getByText('Products', { exact: true });
  }

  titluProdus(index: number = 0) {
    return this.screen
      .getByTestId('com.saucelabs.mydemoapp.android:id/titleTV')
      .nth(index);
  }

  pretProdus(index: number = 0) {
    return this.screen
      .getByTestId('com.saucelabs.mydemoapp.android:id/priceTV')
      .nth(index);
  }

  async deschideProdus(index: number = 0) {
    await this.screen
      .getByTestId('com.saucelabs.mydemoapp.android:id/productIV')
      .nth(index)
      .tap();
  }

  async sorteazaDupaNumeDescrescator() {
    await this.screen
      .getByTestId('com.saucelabs.mydemoapp.android:id/sortIV')
      .tap();

    await this.screen
      .getByText('Name - Descending', { exact: true })
      .tap();
  }

  async sorteazaDupaNumeCrescator() {
    await this.screen
      .getByTestId('com.saucelabs.mydemoapp.android:id/sortIV')
      .tap();

    await this.screen
      .getByText('Name - Ascending', { exact: true })
      .tap();
  }

  async sorteazaDupaPretDescrescator() {
    await this.screen
      .getByTestId('com.saucelabs.mydemoapp.android:id/sortIV')
      .tap();

    await this.screen
      .getByText('Price - Descending', { exact: true })
      .tap();
  }

  produsDupaNume(nume: string) {
    return this.screen.getByText(nume, { exact: true });
  }

  async deruleazaCatalogul() {
    await this.screen.swipe('up');
  }

  async deschideCatalogDinMeniu() {
  await this.screen
    .getByTestId('com.saucelabs.mydemoapp.android:id/menuIV')
    .tap();

  await this.screen
    .getByText('Catalog', { exact: true })
    .tap();
  }

}