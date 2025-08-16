module.exports = {
    "timeout": 100000,
    "use": {
      "screenshot": "only-on-failure",
      "video": "retain-on-failure",
      "headless": false,
      "ignoreHTTPSErrors": false,
      "trace": "retain-on-failure"
    },
    "reporter": [
      [
        "html"
      ]
    ],
    "workers": 1
  };
  