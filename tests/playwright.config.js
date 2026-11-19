// Tests del instrumental de analytics de Nido.
// Corren contra un servidor estático local (server.js) con ?debug=1&analytics=1 y leen window.__nidoEvents.
//   iphone  → WebKit con la emulación de iPhone 13 (el motor de Safari)
//   desktop → Google Chrome instalado en la máquina, 1280×900
const { defineConfig, devices } = require('@playwright/test');

const ROOT = process.env.NIDO_ROOT || '../prototype';
const PORT = Number(process.env.NIDO_PORT || 4173);

module.exports = defineConfig({
  testDir: '.',
  testMatch: process.env.NIDO_VISUAL ? /visual\.spec\.js$/ : /\.spec\.js$/,
  testIgnore: process.env.NIDO_VISUAL ? [] : [/visual\.spec\.js$/],
  timeout: 45000,
  expect: { timeout: 5000 },
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:' + PORT, trace: 'retain-on-failure' },
  webServer: { command: 'node server.js ' + ROOT + ' ' + PORT, port: PORT, reuseExistingServer: !process.env.CI },
  snapshotPathTemplate: '../evidencia/analytics-2026-11-18/antes/{arg}-{projectName}{ext}',
  projects: [
    { name: 'iphone', use: { ...devices['iPhone 13'] } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel: 'chrome', viewport: { width: 1280, height: 900 } } }
  ]
});
