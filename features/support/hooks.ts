import {
  Before,
  After,
  BeforeAll,
  AfterAll,
  ITestCaseHookParameter,
} from "@cucumber/cucumber";
import { PlaywrightWorld } from "./world";

BeforeAll(async function () {
  console.log("Starting test suite...");
});

Before(async function (this: PlaywrightWorld) {
  await this.init();
});

After(async function (this: PlaywrightWorld, scenario: ITestCaseHookParameter) {
  // Screenshot bij failure
  if (scenario.result?.status === "FAILED") {
    const screenshot = await this.page.screenshot();
    this.attach(screenshot, "image/png");
  }
  // Log scenario completion
  const status = scenario.result?.status;
  const emoji = status === "PASSED" ? "✅" : status === "FAILED" ? "❌" : "⚠️";
  console.log(`${emoji} ${scenario.pickle.name} - ${status}`);
  await this.cleanup();
});

AfterAll(async function () {
  console.log("Test suite completed.");
});