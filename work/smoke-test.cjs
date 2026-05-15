const { chromium } = require("playwright");

const targetUrl = "http://127.0.0.1:4173";

function svgPhoto(index) {
  const horizontal = index % 3 !== 1;
  const width = horizontal ? 1200 : 800;
  const height = horizontal ? 760 : 1100;
  const hue = 85 + index * 13;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="sky" x1="0" x2="1" y1="0" y2="1">
          <stop stop-color="hsl(${hue}, 28%, 82%)"/>
          <stop offset=".52" stop-color="hsl(${hue + 25}, 24%, 66%)"/>
          <stop offset="1" stop-color="hsl(${hue - 20}, 26%, 34%)"/>
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#sky)"/>
      <path d="M0 ${height * 0.72} C ${width * 0.22} ${height * 0.54}, ${width * 0.42} ${height * 0.9}, ${width * 0.62} ${height * 0.58} S ${width * 0.82} ${height * 0.66}, ${width} ${height * 0.42} L ${width} ${height} L0 ${height}Z" fill="rgba(27, 43, 34, .42)"/>
      <circle cx="${width * 0.34}" cy="${height * 0.4}" r="${Math.min(width, height) * 0.055}" fill="rgba(255,255,255,.68)"/>
    </svg>
  `;
  return Buffer.from(svg);
}

function uploadFiles(count) {
  return Array.from({ length: count }, (_, index) => ({
    name: `memory-${String(index + 1).padStart(2, "0")}.svg`,
    mimeType: "image/svg+xml",
    buffer: svgPhoto(index)
  }));
}

async function main() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH
  });

  const page = await browser.newPage({
    viewport: { width: 1440, height: 1100 },
    deviceScaleFactor: 1
  });

  await page.addInitScript(() => {
    window.__printCalled = false;
    window.print = () => {
      window.__printCalled = true;
    };
  });

  await page.goto(targetUrl, { waitUntil: "networkidle" });

  await page.locator("#photoInput").setInputFiles(uploadFiles(8));
  await page.locator('[data-project-field="title"]').fill("我们的纸上纪念");
  await page.locator('[data-project-field="personA"]').fill("小廖");
  await page.locator('[data-project-field="personB"]').fill("阿青");
  await page.locator('[data-project-field="date"]').fill("2026 春天");
  await page.locator('[data-project-field="place"]').fill("海边公路");
  await page.locator('[data-project-field="occasion"]').fill("周年纪念");
  await page.locator('[data-project-field="mood"]').fill("安静、认真、像摄影书");

  await page.locator('[data-action="generate"]').click();
  await page.locator("#editor").scrollIntoViewIfNeeded();

  const pageCount = await page.locator("[data-select-page]").count();
  if (pageCount !== 12) {
    throw new Error(`Expected 12 album pages, got ${pageCount}`);
  }

  await page.locator("[data-select-page]").nth(3).click();
  await page.locator('[data-page-field="caption"]').fill("测试旁白已经被手动改写。");
  const editedCaption = await page.locator(".showcase .album-page").innerText();
  if (!editedCaption.includes("测试旁白已经被手动改写。")) {
    throw new Error("Edited caption was not rendered on the selected page");
  }

  const firstPhotoBefore = await page.locator("[data-photo-thumb]").first().getAttribute("data-photo-thumb");
  await page.locator("[data-photo-thumb]").first().click();
  await page.locator('[data-action="photo-right"]').click();
  const firstPhotoAfter = await page.locator("[data-photo-thumb]").first().getAttribute("data-photo-thumb");
  if (firstPhotoBefore === firstPhotoAfter) {
    throw new Error("Photo order did not change after moving selected photo");
  }

  await page.locator('[data-action="delete-page"]').click();
  const pageCountAfterDelete = await page.locator("[data-select-page]").count();
  if (pageCountAfterDelete !== 11) {
    throw new Error(`Expected 11 pages after delete, got ${pageCountAfterDelete}`);
  }

  await page.locator('[data-action="undo"]').click();
  const pageCountAfterUndo = await page.locator("[data-select-page]").count();
  if (pageCountAfterUndo !== 12) {
    throw new Error(`Expected 12 pages after undo, got ${pageCountAfterUndo}`);
  }

  const exportDisabledBefore = await page.locator('[data-action="export"]').isDisabled();
  await page.locator('[data-action="simulate-payment"]').click();
  const exportDisabledAfter = await page.locator('[data-action="export"]').isDisabled();
  await page.locator('[data-action="export"]').click();
  const printCalled = await page.evaluate(() => window.__printCalled);

  if (!exportDisabledBefore || exportDisabledAfter || !printCalled) {
    throw new Error("Simulated payment/export flow did not behave as expected");
  }

  const desktopMetrics = await page.evaluate(() => ({
    title: document.title,
    h1: document.querySelector("h1")?.innerText,
    pages: document.querySelectorAll("[data-select-page]").length,
    hasGarbledText: document.body.innerText.includes("鎺") || document.body.innerText.includes("�"),
    hasEditorialPaper: getComputedStyle(document.querySelector(".showcase .album-page")).backgroundColor,
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth
  }));

  if (desktopMetrics.hasGarbledText) {
    throw new Error("Visible page contains garbled text");
  }

  await page.screenshot({
    path: "D:/排版小动物/outputs/desktop-smoke.png",
    fullPage: true
  });

  const mobile = await browser.newPage({
    viewport: { width: 390, height: 920 },
    isMobile: true
  });

  await mobile.goto(targetUrl, { waitUntil: "networkidle" });
  await mobile.locator("#photoInput").setInputFiles(uploadFiles(6));
  await mobile.locator('[data-action="generate"]').click();
  await mobile.screenshot({
    path: "D:/排版小动物/outputs/mobile-smoke.png",
    fullPage: true
  });

  const mobileMetrics = await mobile.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    pageCount: document.querySelectorAll("[data-select-page]").length
  }));

  if (mobileMetrics.scrollWidth > mobileMetrics.clientWidth + 2) {
    throw new Error(`Mobile overflow: ${mobileMetrics.scrollWidth} > ${mobileMetrics.clientWidth}`);
  }

  await browser.close();

  console.log(JSON.stringify({
    desktopMetrics,
    mobileMetrics,
    exportDisabledBefore,
    exportDisabledAfter,
    printCalled
  }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
