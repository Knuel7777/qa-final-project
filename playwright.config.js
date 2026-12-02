const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',

    fullyParallel: true,

    reporter: [
        ['list'],
        ['html', { outputFolder: 'playwright-report' }]
    ],

    use: {
        baseURL: 'https://pokeapi.co/api/v2/',
        extraHTTPHeaders: {
            'Accept': 'application/json'
        }
    },

    timeout: 30000
});