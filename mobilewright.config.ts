import { defineConfig } from 'mobilewright';
import * as os from "node:os";
import { execFileSync } from 'node:child_process';

// Foloseste identificatorul afisat de adb devices
// pentru completarea informatiilor Allure
const adbDeviceId = 'emulator-5554';
// Foloseste identificatorul doar pentru teste
const deviceId = 'Pixel_8';
//const deviceId = 'R58N863WR2Y';
const bundleId = 'com.saucelabs.mydemoapp.android';

function citesteProprietateAndroid(proprietate: string): string {
  try {
    const argumente = proprietate === 'appVersion'
      ? ['shell', 'dumpsys', 'package', bundleId]
      : ['shell', 'getprop', proprietate];

    const rezultat = execFileSync(
      'adb',
      ['-s', adbDeviceId, ...argumente],
      {
        encoding: 'utf8',
        timeout: 5_000,
        stdio: ['ignore', 'pipe', 'pipe'],
      },
    ).trim();

    if (proprietate === 'appVersion') {
      return rezultat.match(/^\s*versionName=(.+)$/m)?.[1].trim()
        || 'Indisponibil';
    }

    return rezultat || 'Indisponibil';
  } catch {
    return 'Indisponibil';
  }
}

const modelDispozitiv = citesteProprietateAndroid('ro.product.model');
const versiuneAndroid = citesteProprietateAndroid('ro.build.version.release');
const emulator = citesteProprietateAndroid('ro.kernel.qemu');
const versiuneAplicatie = citesteProprietateAndroid('appVersion');

const tipDispozitiv =
  emulator === 'Indisponibil'
    ? 'Indisponibil'
    : emulator === '1'
      ? 'Emulator'
      : 'Telefon fizic';

export default defineConfig({
  testDir: './tests',
  platform: 'android',

  bundleId: bundleId,
  deviceId: deviceId,
  

  workers: 1,
  timeout: 180_000,

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results', 
      environmentInfo: {
      Platform: 'Android', 
      Application: 'Sauce Labs Demo',
      AppVersion: versiuneAplicatie,
      Host_OS: os.platform(),
      Host_OS_release: os.release(),
      Host_OS_version: os.version(),
      Node_js_version: process.version,
      Device: modelDispozitiv,
      DeviceType: tipDispozitiv,
      AndroidVersion: versiuneAndroid,
      Execution_Environment: process.env.GITHUB_ACTIONS
          ? 'GitHub Actions'
          : 'Local',} }],
  ],
});