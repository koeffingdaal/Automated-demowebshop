import assert from "node:assert/strict";
import { test } from "node:test";
import { loadConfig } from "./config.js";

test("configuration uses safe defaults and normalizes the base URL", () => {
  assert.deepEqual(loadConfig({}), {
    baseUrl: "https://demowebshop.tricentis.com/",
    browser: "chrome",
    headless: true,
    timeout: 10000,
  });
  assert.equal(loadConfig({ BASE_URL: "https://shop.example" }).baseUrl,
    "https://shop.example/");
});

test("configuration validates URL, browser, headless mode, and timeout", () => {
  assert.throws(() => loadConfig({ BASE_URL: "/relative" }), /absolute URL/);
  assert.throws(() => loadConfig({ BASE_URL: "file:///tmp/site" }), /HTTP or HTTPS/);
  assert.throws(() => loadConfig({ BROWSER: "firefox" }), /only chrome/);
  assert.throws(() => loadConfig({ HEADLESS: "sometimes" }), /true or false/);
  assert.throws(() => loadConfig({ WAIT_TIMEOUT_MS: "0" }), /positive integer/);
});
