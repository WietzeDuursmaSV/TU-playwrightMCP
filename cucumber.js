const path = require("path");

module.exports = {
  requireModule: ["ts-node/register"],
  require: [
    path.join(__dirname, "features/support/**/*.ts"),
    path.join(__dirname, "features/step-definitions/**/*.ts"),
  ],
  format: ["pretty", "json:reports/cucumber-report.json"],
  formatOptions: { snippetInterface: "async-await" },
  worldParameters: {
    foo: "bar",
  },
};
