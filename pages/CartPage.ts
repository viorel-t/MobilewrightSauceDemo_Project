import type { Screen } from '@mobilewright/core';

export class CartPage {
  constructor(private readonly screen: Screen) {}

  async deschideCosul() {
    await this.screen
      .getByTestId('com.saucelabs.mydemoapp.android:id/cartIV')
      .tap();
  }

  mesajCosGol() {
    return this.screen.getByText('No Items', { exact: true });
  }

  titluCos() {
    return this.screen.getByText('My Cart', { exact: true });
  }

  numeProdus(nume: string) {
    return this.screen.getByRole('text', { name: nume });
  }

  pretProdus(pret: string) {
    return this.screen.getByText(pret, { exact: true });
  }

  cantitateProdus(index: number = 0) {
    return this.screen
        .getByTestId('com.saucelabs.mydemoapp.android:id/noTV')
        .nth(index);
  }

  nrTotalBucati() {
    return this.screen
        .getByTestId('com.saucelabs.mydemoapp.android:id/itemsTV');
  }

  butonPlus(index: number = 0) {
  return this.screen
    .getByTestId('com.saucelabs.mydemoapp.android:id/plusIV')
    .nth(index);
  }

  butonMinus(index: number = 0) {
    return this.screen
      .getByTestId('com.saucelabs.mydemoapp.android:id/minusIV')
      .nth(index);
  }

  async cresteCantitatea(index: number = 0) {
    await this.butonPlus(index).tap();
  }

  async scadeCantitatea(index: number = 0) {
    await this.butonMinus(index).tap();
  }

  pretTotal() {
  return this.screen
    .getByTestId('com.saucelabs.mydemoapp.android:id/totalPriceTV');
  }

  async deruleazaCosul() {
    await this.screen.swipe('up');
  }

}