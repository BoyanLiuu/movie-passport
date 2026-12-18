// Renders the share card from assets/og/compose.html to public/og.png.
//
// Run with `pnpm og`. Needs network the first time only, for the two Google
// Fonts cuts the composer loads at render time — the output is raster, so
// nothing remote ships in the card itself.

import { chromium } from "@playwright/test";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const source = resolve(here, "../assets/og/compose.html");
const out = resolve(here, "../public/og.png");

const browser = await chromium.launch();
// Rendered at 1:1. The composer is authored in the 1200x630 the card is served
// at, so type is rasterised at its final size and the 1440x900 globe screenshot
// is only ever scaled down — a 2x render would upsample it instead.
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});

await page.goto(`file://${source}`);
// The fonts are the slow part; the globe is a local file.
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);

const card = page.locator("#og");
await card.screenshot({ path: out });

await browser.close();
console.log(`wrote ${out}`);
