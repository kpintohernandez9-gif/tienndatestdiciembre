const puppeteer = require("puppeteer-core");
const chromium = require("@sparticuz/chromium").default;

(async () => {
  const browser = await puppeteer.launch({
    args: [...chromium.args, "--no-sandbox", "--disable-setuid-sandbox"],
    executablePath: await chromium.executablePath(),
    headless: true,
  });
  const paginas = [
    ["portada", "http://127.0.0.1:3000/", 1440],
    ["catalogo", "http://127.0.0.1:3000/catalogo.html", 1440],
    ["producto", "http://127.0.0.1:3000/producto.html?id=set-aurora", 1440],
    ["movil", "http://127.0.0.1:3000/", 390],
  ];
  for (const [nombre, url, ancho] of paginas) {
    const page = await browser.newPage();
    await page.setViewport({ width: ancho, height: 900, deviceScaleFactor: 1 });
    await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
    await new Promise((r) => setTimeout(r, 1600));
    await page.screenshot({ path: `capturas/${nombre}.png`, fullPage: true });
    console.log("captura:", nombre, ancho);
    await page.close();
  }
  await browser.close();
})().catch((e) => { console.error("ERROR:", e.message); process.exit(1); });
