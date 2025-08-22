// module.exports = {
//     "timeout": 100000,
//     "use": {
//       "screenshot": "only-on-failure",
//       "video": "retain-on-failure",
//       "headless": false,
//       "ignoreHTTPSErrors": false,
//       "trace": "retain-on-failure"
//     },
//     "reporter": [
//       [
//         "html"
//       ]
//     ],
//     "workers": 1
//   };
  
// playwright.config.js
module.exports = {
  timeout: 100000,
  use: {
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    headless: true,                // ✅ Run in headless mode on CI
    ignoreHTTPSErrors: false,
    trace: "retain-on-failure"
  },
  reporter: [
    ['list'],                      // ✅ Console output in Jenkins logs
    ['junit', { outputFile: 'test-results/results.xml' }],  // ✅ Jenkins parses this
    ['html', { outputFolder: 'playwright-report', open: 'never' }] // ✅ For detailed report
  ],
  workers: process.env.CI ? 2 : 1  // ✅ Parallel only in CI
};
