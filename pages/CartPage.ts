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

  numeProdus(nume: string) {
    return this.screen.getByText(nume, { exact: true });
  }

  pretProdus(pret: string) {
    return this.screen.getByText(pret, { exact: true });
  }

  cantitateProdus(index: number = 0) {
    return this.screen
        .getByTestId('com.saucelabs.mydemoapp.android:id/noTV')
        .nth(index);
  }
  
}