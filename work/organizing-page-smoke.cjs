const path = require("node:path");
const Module = require("node:module");

const bundledNodeModules =
  process.env.CODEX_NODE_MODULES ||
  "C:/Users/lgy/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules";

Module.globalPaths.push(path.normalize(bundledNodeModules));

let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  ({ chromium } = require(path.join(bundledNodeModules, "playwright")));
}

const targetUrl = process.env.LUMIBOOK_URL || "http://127.0.0.1:3000";
const browserExecutable =
  process.env.PLAYWRIGHT_CHROMIUM_PATH ||
  "C:/Program Files/Google/Chrome/Application/chrome.exe";

function svgPhoto(index) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
      <rect width="1200" height="800" fill="hsl(${26 + index * 12}, 34%, 82%)"/>
      <circle cx="${720 - index * 36}" cy="${310 + index * 18}" r="130" fill="#fff8ea"/>
      <path d="M0 650 C240 520 420 720 650 560 S930 590 1200 430 L1200 800 L0 800Z" fill="#73584f" opacity=".44"/>
    </svg>
  `;

  return {
    name: `organizing-memory-${index + 1}.svg`,
    mimeType: "image/svg+xml",
    buffer: Buffer.from(svg)
  };
}

async function main() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: browserExecutable
  });

  const page = await browser.newPage({
    viewport: { width: 1600, height: 1400 },
    deviceScaleFactor: 1
  });

  await page.goto(targetUrl, { waitUntil: "networkidle" });
  await page.locator(".hero-cta").click();
  await page.locator("#photo-input").setInputFiles(Array.from({ length: 6 }, (_, index) => svgPhoto(index)));
  await page.locator(".continue-action").click();
  await page.locator('[data-brief-field="memoryDate"]').fill("2026年春天");
  await page.locator('[data-brief-field="recipient"]').fill("致亲爱的阿晴");
  await page.locator('[data-brief-field="dedication"]').fill("把慢下来的时刻装订起来。");
  await page.locator('[data-action="brief-next"]').click();
  await page.getByRole("heading", { name: "Choose Your Aesthetic" }).waitFor({ timeout: 3000 });
  await page.locator('[data-action="start-organizing"]').click();

  await page.getByRole("heading", { name: "Curating Your Memories" }).waitFor({ timeout: 3000 });
  const steps = await page.locator("[data-organizing-step]").allInnerTexts();
  const expectedSteps = [
    "正在阅读照片里的场景",
    "正在提取你们的色彩",
    "正在整理回忆顺序",
    "正在写下适合这本画册的话"
  ];

  if (JSON.stringify(steps) !== JSON.stringify(expectedSteps)) {
    throw new Error(`Unexpected organizing steps: ${JSON.stringify(steps)}`);
  }

  await page.screenshot({
    path: "D:/排版小动物/outputs/organizing-page-smoke.png",
    fullPage: true
  });

  await page.locator("#editor").waitFor({ timeout: 4000 });
  const pageCount = await page.locator("[data-select-page]").count();
  if (pageCount !== 12) {
    throw new Error(`Expected 12 generated mock album pages, got ${pageCount}`);
  }

  const metrics = await page.evaluate(() => ({
    h1: document.querySelector("h1")?.textContent,
    hasGarbledText: document.body.innerText.includes("鎺") || document.body.innerText.includes("�"),
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth
  }));

  if (metrics.hasGarbledText) {
    throw new Error("Visible organizing/editor flow contains garbled text");
  }

  if (metrics.scrollWidth > metrics.clientWidth + 2) {
    throw new Error(`Desktop overflow: ${metrics.scrollWidth} > ${metrics.clientWidth}`);
  }

  await browser.close();
  console.log(JSON.stringify({ steps, pageCount, metrics }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
