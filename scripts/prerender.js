// Writes the rendered page into build/index.html, so readers that don't run
// JavaScript (screeners, crawlers, AI tools) get the full text. With JavaScript
// on nothing changes: ReactDOM.render clears #root and renders the live app.
const http = require("http");
const fs = require("fs");
const path = require("path");
const puppeteer = require("puppeteer");

const BUILD = path.join(__dirname, "..", "build");
const INDEX = path.join(BUILD, "index.html");
const EMPTY_ROOT = '<div id="root"></div>';
const TYPES = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css",
  ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png",
  ".jpg": "image/jpeg", ".woff2": "font/woff2", ".json": "application/json",
  ".pdf": "application/pdf",
};

const template = fs.readFileSync(INDEX, "utf8");
if (template.split(EMPTY_ROOT).length !== 2) {
  throw new Error(`build/index.html must contain ${EMPTY_ROOT} exactly once`);
}

const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const file = path.join(BUILD, pathname.endsWith("/") ? `${pathname}index.html` : pathname);
  const found = file.startsWith(BUILD) && fs.existsSync(file) && fs.statSync(file).isFile();
  res.writeHead(found ? 200 : 404, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
  res.end(found ? fs.readFileSync(file) : "");
});

(async () => {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const browser = await puppeteer.launch({ args: ["--no-sandbox"] });
  try {
    const page = await browser.newPage();
    page.on("pageerror", (error) => { throw error; });
    await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "light" }]);
    await page.setViewport({ width: 1280, height: 800 });
    await page.goto(`http://127.0.0.1:${server.address().port}/`, { waitUntil: "networkidle0" });
    await page.waitForFunction(
      () => document.querySelector("#root .footer") && !document.querySelector(".spinner"),
      { timeout: 30000 }
    );

    // Every section in view at once, so each whileInView animation ends in its final state.
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    await page.setViewport({ width: 1280, height });
    await new Promise((resolve) => setTimeout(resolve, 2500));

    const builtCss = [...template.matchAll(/<link href="([^"]+\.css)" rel="stylesheet">/g)].map((m) => m[1]);
    const { html, css } = await page.evaluate((builtCss) => {
      const root = document.getElementById("root");
      root.querySelectorAll("img").forEach((img) => img.setAttribute("loading", "lazy"));
      // Sections sized in vh grow with the viewport, so a few reveal animations never
      // come into view here: show those in their final place.
      root.querySelectorAll('[style*="opacity: 0"]').forEach((el) => {
        el.style.removeProperty("opacity");
        el.style.removeProperty("transform");
      });
      const initial = new Set(builtCss);
      return {
        html: root.innerHTML,
        css: [...document.querySelectorAll('link[rel="stylesheet"]')]
          .map((link) => link.getAttribute("href"))
          .filter((href) => !initial.has(href)),
      };
    }, builtCss);

    // Lazy sections' CSS, loaded only when scripts can't load it themselves.
    const noscriptCss = css.length
      ? `<noscript>${css.map((href) => `<link rel="stylesheet" href="${href}">`).join("")}</noscript></head>`
      : "</head>";
    fs.writeFileSync(INDEX, template.replace(EMPTY_ROOT, `<div id="root">${html}</div>`).replace("</head>", noscriptCss));
    console.log(`Prerendered ${html.length} characters into build/index.html (${css.length} lazy stylesheets)`);
  } finally {
    await browser.close();
    server.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
