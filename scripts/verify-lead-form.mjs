import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { chromium } from "@playwright/test";

const baseUrl = process.env.VERIFY_URL ?? "http://127.0.0.1:3100";
const chromeCandidates = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
];
const executablePath = chromeCandidates.find((candidate) => existsSync(candidate));

if (!executablePath) {
  throw new Error("No local Chrome or Edge executable was found.");
}

const browser = await chromium.launch({ executablePath, headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const consoleErrors = [];

page.on("console", (message) => {
  if (message.type() === "error") {
    consoleErrors.push(message.text());
  }
});

try {
  await page.goto(`${baseUrl}/contact?intent=site-visit&plot=1800-sq-ft`, {
    waitUntil: "networkidle",
  });

  const form = page.locator("form").filter({
    has: page.getByRole("button", { name: "Submit Enquiry" }),
  });
  await form.waitFor({ state: "visible" });
  assert.equal(await form.getByLabel("Enquiry type").inputValue(), "site-visit");
  assert.equal(await form.getByLabel("Preferred plot size").inputValue(), "1800-sq-ft");

  await form.getByRole("button", { name: "Submit Enquiry" }).click();
  await form.getByText("Enter your full name").waitFor();
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute("name")), "name");

  await form.getByLabel("Full name").fill("Asha Verma");
  await form.getByLabel("Mobile number").fill("98765 43210");
  await form.getByLabel("Email (optional)").fill("ASHA@EXAMPLE.COM");
  await form.getByLabel("Enquiry type").selectOption("site-visit");
  await form.getByLabel("Preferred plot size").selectOption("1500-sq-ft");
  await form.getByLabel("Preferred visit date (optional)").fill("2099-08-20");
  await form.getByLabel("Message or requirement (optional)").fill("Please share verified visit details.");
  await form.getByLabel(/I consent to being contacted/i).check();
  await form.getByRole("button", { name: "Submit Enquiry" }).click();

  const serverAlert = form.getByRole("alert");
  await serverAlert.waitFor();
  assert.match(await serverAlert.textContent(), /not configured/i);
  assert.equal(new URL(page.url()).pathname, "/contact");
  assert.equal(await form.getByLabel("Full name").inputValue(), "Asha Verma");
  assert.equal(await form.getByLabel("Preferred plot size").inputValue(), "1500-sq-ft");

  await form.locator('input[name="company"]').fill("Spam Ltd");
  await form.getByRole("button", { name: "Submit Enquiry" }).click();
  await serverAlert.waitFor();
  assert.match(await serverAlert.textContent(), /could not process/i);
  assert.equal(new URL(page.url()).pathname, "/contact");

  assert.deepEqual(consoleErrors, []);
  console.log("Lead form verification passed: validation, focus, safe DB failure, retained values, and honeypot blocking.");
} finally {
  await browser.close();
}
