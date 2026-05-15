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
      <rect width="1200" height="800" fill="#e4d6cc"/>
      <circle cx="760" cy="310" r="130" fill="#fff8ea"/>
      <path d="M0 650 C240 520 420 720 650 560 S930 590 1200 430 L1200 800 L0 800Z" fill="#73584f" opacity=".48"/>
    </svg>
  `;

  return {
    name: "brief-flow-memory.svg",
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
  await page.locator("#photo-input").setInputFiles([svgPhoto()]);
  await page.locator(".continue-action").click();

  await page.getByRole("heading", { name: "关于这些回忆的细节" }).waitFor({ timeout: 3000 });

  await page.locator('[data-brief-field="memoryDate"]').fill("2026年春天，厦门海边");
  await page.locator('[data-brief-field="recipient"]').fill("致亲爱的阿晴");
  await page.locator('[data-brief-field="dedication"]').fill("愿这本画册替我们记住所有慢下来的时刻。");
  await page.locator('[data-action="brief-next"]').click();

  await page.getByRole("heading", { name: "Choose Your Aesthetic" }).waitFor({ timeout: 3000 });
  await page.locator('[data-action="style-back"]').click();
  await page.getByRole("heading", { name: "关于这些回忆的细节" }).waitFor({ timeout: 3000 });

  const values = await page.evaluate(() => ({
    memoryDate: document.querySelector('[data-brief-field="memoryDate"]')?.value,
    recipient: document.querySelector('[data-brief-field="recipient"]')?.value,
    dedication: document.querySelector('[data-brief-field="dedication"]')?.value,
    hasGarbledText: document.body.innerText.includes("鎺") || document.body.innerText.includes("�"),
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth
  }));

  if (
    values.memoryDate !== "2026年春天，厦门海边" ||
    values.recipient !== "致亲爱的阿晴" ||
    values.dedication !== "愿这本画册替我们记住所有慢下来的时刻。"
  ) {
    throw new Error(`Brief state was not preserved: ${JSON.stringify(values)}`);
  }

  if (values.hasGarbledText) {
    throw new Error("Visible brief page contains garbled text");
  }

  if (values.scrollWidth > values.clientWidth + 2) {
    throw new Error(`Desktop overflow: ${values.scrollWidth} > ${values.clientWidth}`);
  }

  await page.screenshot({
    path: "D:/排版小动物/outputs/brief-page-smoke.png",
    fullPage: true
  });

  await browser.close();
  console.log(JSON.stringify(values, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
