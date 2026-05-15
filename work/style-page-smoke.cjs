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

function svgPhoto() {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
      <rect width="1200" height="800" fill="#d8cec3"/>
      <circle cx="760" cy="310" r="130" fill="#fff8ea"/>
      <path d="M0 650 C240 520 420 720 650 560 S930 590 1200 430 L1200 800 L0 800Z" fill="#73584f" opacity=".55"/>
    </svg>
  `;

  return {
    name: "style-flow-memory.svg",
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
  await page.getByRole("button", { name: "开始制作一本画册" }).click();
  await page.locator("#photo-input").setInputFiles([svgPhoto()]);
  await page.getByRole("button", { name: /continue to layout/i }).click();
  await page.getByRole("heading", { name: "关于这些回忆的细节" }).waitFor({ timeout: 3000 });
  await page.locator('[data-action="brief-next"]').click();

  await page.getByRole("heading", { name: "Choose Your Aesthetic" }).waitFor({ timeout: 3000 });

  const selectedBefore = await page.locator("[data-style-card][aria-pressed='true']").innerText();
  if (!selectedBefore.includes("极简杂志")) {
    throw new Error(`Expected Minimalist Magazine to be selected by default, got: ${selectedBefore}`);
  }

  await page.getByRole("button", { name: /复古情书/ }).click();
  const selectedAfter = await page.locator("[data-style-card][aria-pressed='true']").innerText();
  if (!selectedAfter.includes("复古情书")) {
    throw new Error(`Expected Retro Love Letter to be selected after click, got: ${selectedAfter}`);
  }

  const metrics = await page.evaluate(() => ({
    h1: document.querySelector("h1")?.textContent,
    styleCards: document.querySelectorAll("[data-style-card]").length,
    selectedCards: document.querySelectorAll("[data-style-card][aria-pressed='true']").length,
    hasGarbledText: document.body.innerText.includes("鎺") || document.body.innerText.includes("�"),
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth
  }));

  if (metrics.styleCards !== 3 || metrics.selectedCards !== 1) {
    throw new Error(`Expected 3 style cards and 1 selected card, got ${JSON.stringify(metrics)}`);
  }

  if (metrics.hasGarbledText) {
    throw new Error("Visible style page contains garbled text");
  }

  if (metrics.scrollWidth > metrics.clientWidth + 2) {
    throw new Error(`Desktop overflow: ${metrics.scrollWidth} > ${metrics.clientWidth}`);
  }

  await page.waitForFunction(() =>
    Array.from(document.querySelectorAll(".style-preview img")).every(
      (img) => img instanceof HTMLImageElement && img.complete && img.naturalWidth > 0
    )
  );

  await page.screenshot({
    path: "D:/排版小动物/outputs/style-page-smoke.png",
    fullPage: true
  });

  await browser.close();
  console.log(JSON.stringify(metrics, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
