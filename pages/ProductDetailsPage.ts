import type { Screen } from '@mobilewright/core';
  
export class ProductDetailsPage {
    constructor(private readonly screen: Screen) {}
  
    butonAdaugaInCos() {
        return this.screen
        .getByTestId('com.saucelabs.mydemoapp.android:id/cartBt');
    }

    async adaugaInCos() {
        await this.butonAdaugaInCos().tap();
    }

    numeProdus(nume: string) {
        return this.screen.getByText(nume, { exact: true });
    }

    pretProdus(pret: string) {
        return this.screen.getByText(pret, { exact: true });
    }

    async revinoLaCatalog() {
        await this.screen.pressButton('BACK');
    }

    cantitateProdus() {
        return this.screen.getByTestId(
            'com.saucelabs.mydemoapp.android:id/noTV'
        );
    }

    async maresteCantitatea() {
        await this.screen
            .getByTestId('com.saucelabs.mydemoapp.android:id/plusIV')
            .tap();
    }
}