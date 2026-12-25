const DEFAULT_BASE_URL = "https://demowebshop.tricentis.com/";
const DEFAULT_TIMEOUT = 10000;

function parseBoolean(value, name) {
  if (value === undefined || value === "") {
    return true;
  }

  if (["true", "1"].includes(value.toLowerCase())) {
    return true;
  }
  if (["false", "0"].includes(value.toLowerCase())) {
    return false;
  }

  throw new Error(`${name} must be true or false`);
}

function loadConfig(env = process.env) {
  const baseUrl = env.BASE_URL || DEFAULT_BASE_URL;
  let parsedBaseUrl;
  try {
    parsedBaseUrl = new URL(baseUrl);
  } catch {
    throw new Error("BASE_URL must be a valid absolute URL");
  }
  if (!["http:", "https:"].includes(parsedBaseUrl.protocol)) {
    throw new Error("BASE_URL must use HTTP or HTTPS");
  }

  const timeout = env.WAIT_TIMEOUT_MS === undefined
    ? DEFAULT_TIMEOUT
    : Number(env.WAIT_TIMEOUT_MS);
  if (!Number.isSafeInteger(timeout) || timeout <= 0) {
    throw new Error("WAIT_TIMEOUT_MS must be a positive integer");
  }

  const browser = (env.BROWSER || "chrome").toLowerCase();
  if (browser !== "chrome") {
    throw new Error("BROWSER currently supports only chrome");
  }

  return Object.freeze({
    baseUrl: parsedBaseUrl.href.endsWith("/")
      ? parsedBaseUrl.href
      : `${parsedBaseUrl.href}/`,
    browser,
    headless: parseBoolean(env.HEADLESS, "HEADLESS"),
    timeout,
  });
}

const config = loadConfig();

export { config, loadConfig };
