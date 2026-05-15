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
      <rect width="1200" height="800" fill="hsl(${22 + index * 11}, 30%, 82%)"/>
      <circle cx="${720 - index * 28}" cy="${300 + index * 14}" r="120" fill="#fff8ea"/>
      <path d="M0 650 C240 520 420 720 650 560 S930 590 1200 430 L1200 800 L0 800Z" fill="#73584f" opacity=".42"/>
    </svg>
  `;

  return {
    name: `editor-memory-${index + 1}.svg`,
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
    viewport: { width: 1600, height: 1000 },
    deviceScaleFactor: 1
  });

  await page.goto(targetUrl, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  await page.evaluate(() => document.querySelector(".hero-cta")?.click());
  await page.locator("#photo-input").setInputFiles(Array.from({ length: 8 }, (_, index) => svgPhoto(index)));
  await page.locator(".continue-action").click();
  await page.locator('[data-brief-field="memoryDate"]').fill("2026年春天");
  await page.locator('[data-brief-field="recipient"]').fill("致亲爱的阿晴");
  await page.locator('[data-brief-field="dedication"]').fill("把慢下来的时刻装订起来。");
  await page.locator('[data-action="brief-next"]').click();
  await page.locator('[data-action="start-organizing"]').click();
  await page.locator("#editor").waitFor({ timeout: 5000 });

  const editorMetrics = await page.evaluate(() => ({
    hasShell: Boolean(document.querySelector("[data-editor-shell]")),
    thumbnails: document.querySelectorAll("[data-editor-thumbnail]").length,
    hasPreview: Boolean(document.querySelector("[data-editor-preview]")),
    hasInspector: Boolean(document.querySelector("[data-editor-panel]")),
    hasExport: Boolean(document.querySelector('[data-action="editor-export"]')),
    hasBack: Boolean(document.querySelector('[data-action="editor-back"]')),
    hasGarbledText: document.body.innerText.includes("鎺") || document.body.innerText.includes("�"),
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth
  }));

  if (!editorMetrics.hasShell || !editorMetrics.hasPreview || !editorMetrics.hasInspector) {
    throw new Error(`Editor shell is missing required Stitch-like regions: ${JSON.stringify(editorMetrics)}`);
  }

  if (editorMetrics.thumbnails < 6 || !editorMetrics.hasExport || !editorMetrics.hasBack) {
    throw new Error(`Editor controls are incomplete: ${JSON.stringify(editorMetrics)}`);
  }

  if (editorMetrics.hasGarbledText) {
    throw new Error("Visible editor contains garbled text");
  }

  if (editorMetrics.scrollWidth > editorMetrics.clientWidth + 2) {
    throw new Error(`Desktop overflow: ${editorMetrics.scrollWidth} > ${editorMetrics.clientWidth}`);
  }

  await page.locator('[data-editor-thumbnail="page-4"]').click();
  await page.locator('[data-field="editor-title"]').fill("我们在春天停了一会儿");
  await page.locator('[data-field="editor-text"]').fill("这页文字来自编辑器里的实时修改。");

  const livePreview = await page.evaluate(() => ({
    title: document.querySelector("[data-preview-title]")?.textContent,
    text: document.querySelector("[data-preview-text]")?.textContent,
    selectedThumb: document.querySelector("[data-editor-thumbnail].is-selected")?.getAttribute("data-editor-thumbnail")
  }));

  if (livePreview.selectedThumb !== "page-4") {
    throw new Error(`Thumbnail click did not select page-4: ${JSON.stringify(livePreview)}`);
  }

  if (
    livePreview.title !== "我们在春天停了一会儿" ||
    livePreview.text !== "这页文字来自编辑器里的实时修改。"
  ) {
    throw new Error(`Preview did not update from editor fields: ${JSON.stringify(livePreview)}`);
  }

  await page.locator('[data-action="regenerate-page-text"]').click();
  const regenerated = await page.locator("[data-preview-text]").innerText();
  if (!regenerated.includes("LumiBook mock")) {
    throw new Error(`Expected mock regenerated text, got: ${regenerated}`);
  }

  await page.screenshot({
    path: "D:/排版小动物/outputs/editor-page-smoke.png",
    fullPage: true
  });

  await page.locator('[data-action="editor-export"]').click();
  await page.getByRole("heading", { name: "导出画册" }).waitFor({ timeout: 3000 });

  await browser.close();
  console.log(JSON.stringify({ editorMetrics, livePreview, regenerated }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
