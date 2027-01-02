import type { Screen } from '@mobilewright/core';

export class LoginPage {
  constructor(private readonly screen: Screen) {}

  campUtilizator() {
    return this.screen.getByTestId(
      'com.saucelabs.mydemoapp.android:id/nameET'
    );
  }

  campParola() {
    return this.screen.getByTestId(
      'com.saucelabs.mydemoapp.android:id/passwordET'
    );
  }

  butonLogin() {
    return this.screen.getByTestId(
      'com.saucelabs.mydemoapp.android:id/loginBtn'
    );
  }

  async deschide() {
    await this.screen
      .getByTestId('com.saucelabs.mydemoapp.android:id/menuIV')
      .tap();

    await this.screen.getByText('Log In', { exact: true }).tap();
  }

  async completeazaDate(utilizator: string, parola: string) {
    await this.campUtilizator().fill(utilizator);
    await this.campParola().fill(parola);
  }

  async autentificare() {
    await this.butonLogin().tap();
  }

  mesajEroareAutentificare() {
  return this.screen.getByText(
    'Provided credentials do not match any user in this service.',
    { exact: true }
  );
  }
  
}