// Prints cv/Utsob_Bin_Bari_CV.html to the PDF the site links to: `npm run cv`.
const path = require("path");
const puppeteer = require("puppeteer");

const ROOT = path.join(__dirname, "..");

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto(`file://${path.join(ROOT, "cv", "Utsob_Bin_Bari_CV.html")}`, { waitUntil: "load" });
  await page.pdf({
    path: path.join(ROOT, "src", "components", "Expertise", "Utsob_Bin_Bari_CV.pdf"),
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
  });
  console.log(`CV printed: ${await page.evaluate(() => document.title)}`);
  await browser.close();
})();
