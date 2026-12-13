import { writeFile, rename, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

// Serve the static export (or use npm run dev), then pass the local site's base URL.
const base = new URL(process.argv[2] || "http://127.0.0.1:3000/");
if (!["localhost", "127.0.0.1", "[::1]"].includes(base.hostname)) {
  throw new Error("Serve the portfolio locally to regenerate its résumé.");
}
const source = new URL("resume/", base.href.replace(/\/?$/, "/"));
const destination = fileURLToPath(new URL("../public/Ethan_Trent_Resume.pdf", import.meta.url));
const temporary = `${destination}.${process.pid}.tmp`;
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ colorScheme: "light" });
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    return url.origin === base.origin ? route.continue() : route.abort();
  });
  const response = await page.goto(source.href);
  if (!response?.ok()) throw new Error(`Résumé page returned HTTP ${response?.status()}`);
  await page.locator("article.resume-sheet h1").waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: "print" });
  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true });
  await writeFile(temporary, pdf);
  await rename(temporary, destination);
  console.log("Regenerated public/Ethan_Trent_Resume.pdf from /resume/.");
} finally {
  await browser.close();
  await rm(temporary, { force: true });
}
