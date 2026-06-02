const { spawn } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const baseDir = __dirname;
const screenshotsDir = path.join(baseDir, "screenshots");
const profileDir = path.join(os.tmpdir(), `vtiger-capture-${Date.now()}`);
const port = 9223;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${url}`);
  }
  return response.json();
}

async function waitForDebugEndpoint() {
  for (let i = 0; i < 60; i += 1) {
    try {
      await fetchJson(`http://127.0.0.1:${port}/json/version`);
      const pages = await fetchJson(`http://127.0.0.1:${port}/json`);
      const page = pages.find((entry) => entry.type === "page" && entry.webSocketDebuggerUrl);
      if (page) return page;
    } catch {
      await delay(250);
    }
  }
  throw new Error("Chrome DevTools endpoint did not start.");
}

class CdpClient {
  constructor(wsUrl) {
    this.nextId = 1;
    this.pending = new Map();
    this.events = [];
    this.ws = new WebSocket(wsUrl);
  }

  async open() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", reject, { once: true });
    });

    this.ws.addEventListener("message", (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result || {});
      } else if (msg.method) {
        this.events.push(msg);
      }
    });
  }

  send(method, params = {}) {
    const id = this.nextId;
    this.nextId += 1;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
    });
  }

  close() {
    this.ws.close();
  }
}

async function waitForReady(cdp, extraMs = 1500) {
  for (let i = 0; i < 80; i += 1) {
    const result = await cdp.send("Runtime.evaluate", {
      expression: "document.readyState",
      returnByValue: true,
    });
    if (result.result?.value === "complete") break;
    await delay(250);
  }
  await delay(extraMs);
}

async function screenshot(cdp, filename) {
  const result = await cdp.send("Page.captureScreenshot", {
    format: "png",
    fromSurface: true,
    captureBeyondViewport: false,
  });
  fs.writeFileSync(path.join(screenshotsDir, filename), Buffer.from(result.data, "base64"));
}

async function navigate(cdp, url) {
  await cdp.send("Page.navigate", { url });
  await waitForReady(cdp);
}

async function main() {
  fs.mkdirSync(screenshotsDir, { recursive: true });
  const chrome = spawn(chromePath, [
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profileDir}`,
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--window-size=1365,900",
    "about:blank",
  ], { stdio: "ignore" });

  try {
    const version = await waitForDebugEndpoint();
    const cdp = new CdpClient(version.webSocketDebuggerUrl);
    await cdp.open();
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1365,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    const root = "https://demo.vtiger.com/vtigercrm/index.php";
    await navigate(cdp, root);
    await screenshot(cdp, "login.png");

    await cdp.send("Runtime.evaluate", {
      expression: `
        const user = document.querySelector('input[name="username"], input#username');
        const pass = document.querySelector('input[name="password"], input#password');
        if (user) user.value = 'admin';
        if (pass) pass.value = 'admin';
        const button = document.querySelector('button[type="submit"], input[type="submit"], .button, .btn-success');
        if (button) button.click();
      `,
    });
    await delay(5000);
    await waitForReady(cdp, 2500);
    await screenshot(cdp, "dashboard.png");

    const pages = [
      ["contacts.png", `${root}?module=Contacts&view=List`],
      ["leads.png", `${root}?module=Leads&view=List`],
      ["reports.png", `${root}?module=Reports&view=List`],
    ];

    for (const [file, url] of pages) {
      await navigate(cdp, url);
      await screenshot(cdp, file);
    }

    cdp.close();
  } finally {
    chrome.kill();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
