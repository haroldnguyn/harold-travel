// Measure visual framing in Chromium without running a preview server.
const {writeFileSync} = require("node:fs");
const {join, resolve} = require("node:path");
const modules = process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES;
const {chromium} = require(modules ? join(modules,"playwright") : "playwright");
const ROOT = resolve(__dirname, "..");
const URL_ROOT = "http://localhost:3000/";
const VIEWPORTS = [
  [360,820,480], [640,900,720], [900,900,1024],
  [1200,900,1439], [1600,970,null]
];

async function capture(browser, viewport, output) {
  const [width, height, max] = viewport;
  const page = await browser.newPage({viewport:{width,height},reducedMotion:"reduce"});
  await page.route(URL_ROOT+"**", route => {
    const url = new URL(route.request().url());
    if (url.pathname === "/image-framing.css") return route.fulfill({body:"",contentType:"text/css"});
    return route.fulfill({path:join(ROOT,"dist",url.pathname === "/" ? "index.html" : url.pathname)});
  });
  try {
    await page.goto(URL_ROOT);
    await page.evaluate(() => document.fonts.ready);
    const rows = [];
    for (const element of await page.locator("img[data-frame]").all()) {
      await element.scrollIntoViewIfNeeded();
      rows.push(await element.evaluate(async image => {
        await image.decode();
        const {width,height} = image.getBoundingClientRect();
        return {
          key: image.dataset.frame,
          source: new URL(image.currentSrc).pathname.split("/").pop(),
          width, height,
          ratio: image.naturalWidth/image.naturalHeight,
          position: getComputedStyle(image).objectPosition
        };
      }));
    }
    output.push({width,height,max,rows});
  } finally {
    await page.close();
  }
}

(async()=>{
  const executablePath=process.env.HLG_CHROMIUM;
  const browser=await chromium.launch(executablePath?{executablePath}:{});
  try {
    const measurements=[];
    for (const viewport of VIEWPORTS) await capture(browser,viewport,measurements);
    writeFileSync(join(ROOT,"docs","image-frame-measurements.json"),JSON.stringify(measurements,null,2)+"\n");
    console.log("Measured "+measurements.reduce((n,v)=>n+v.rows.length,0)+" live image layouts.");
  } finally {
    await browser.close();
  }
})().catch(error=>{console.error(error);process.exitCode=1;});
