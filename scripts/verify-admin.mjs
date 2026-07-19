import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { chromium } from "@playwright/test";

const baseUrl = process.env.VERIFY_URL ?? "http://127.0.0.1:3100";
const candidates = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
];
const executablePath = candidates.find((candidate) => existsSync(candidate));
if (!executablePath) throw new Error("No local Chrome or Edge executable was found.");

const browser = await chromium.launch({ executablePath, headless: true });
try {
  for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    const page = await browser.newPage({ viewport });
    const consoleErrors = [];
    page.on("console", (message) => { if (message.type() === "error") consoleErrors.push(message.text()); });
    await page.goto(`${baseUrl}/admin/dashboard`, { waitUntil: "domcontentloaded" });
    await page.waitForURL(/\/admin\/login\?error=configuration/, { timeout: 15_000 });
    await page.getByRole("heading", { name: "Administrator Sign In" }).waitFor();
    assert.equal(await page.locator("html").evaluate((node) => node.scrollWidth <= node.clientWidth), true);
    assert.deepEqual(consoleErrors, []);
    await page.close();
  }

  const response = await fetch(`${baseUrl}/admin/leads/export`, { redirect: "manual" });
  assert.equal(response.status, 401);
  console.log("Admin verification passed: protected redirect, login rendering, CSV denial, and responsive layouts.");
} finally {
  await browser.close();
}
