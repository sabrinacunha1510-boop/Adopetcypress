module.exports = {
projectId: "inh5sv",
  e2e: {
    setupNodeEvents(on, config) {
      config.browsers = config.browsers.concat([
        {
          name: 'chrome',
          family: 'chromium',
          channel: 'stable',
          displayName: 'Chrome',
          version: '120.0',
          majorVersion: '120',
          path: 'C:\\Users\\sabri\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe',
        }
      ]);
      return config;
    },
    video: true,
    reporter: 'mochawesome',
    reporterOptions: {
      reportDir: 'cypress/results',
      overwrite: false,
      html: true,
      json: false,
      timestamp: "mmddyyyy_HHMMss" }
  },
};