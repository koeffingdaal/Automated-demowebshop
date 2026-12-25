import { afterEach, beforeEach } from "node:test";

function useBrowser(PageObject) {
  let page;

  beforeEach(async () => {
    page = new PageObject();
    await page.navigateTo();
  });

  afterEach(async () => {
    await page?.quitBrowser();
    page = undefined;
  });

  return () => page;
}

export { useBrowser };
