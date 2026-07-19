import { mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { chromium, devices } from "@playwright/test";

const siteUrl = process.env.VERIFY_URL ?? "http://localhost:3000";
const chromeCandidates = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
];

const executablePath = chromeCandidates.find((candidate) => existsSync(candidate));

if (!executablePath) {
  throw new Error(
    "No local Chrome or Edge executable was found. Install Playwright Chromium or a Chromium-based browser.",
  );
}

const outputDir = join(process.cwd(), "verification", "screenshots");
mkdirSync(outputDir, { recursive: true });

const profiles = [
  {
    name: "mobile-390",
    options: {
      ...devices["iPhone 13"],
      viewport: { width: 390, height: 844 },
    },
  },
  {
    name: "tablet-768",
    options: {
      viewport: { width: 768, height: 1024 },
      deviceScaleFactor: 1,
      isMobile: true,
      hasTouch: true,
    },
  },
  {
    name: "desktop-1440",
    options: {
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    },
  },
];

const sectionSelectors = [
  ["home", "#home"],
  ["highlights", "#highlights"],
  ["location", "#location"],
  ["plots", "#plots"],
  ["amenities", "#amenities"],
  ["gallery", "#gallery"],
  ["contact", "#contact"],
  ["faq", "#faq"],
  ["final-cta", "#final-cta"],
];

const publicRoutes = [
  ["about", "/about"],
  ["plots-page", "/plots"],
  ["amenities-page", "/amenities"],
  ["gallery-page", "/gallery"],
  ["location-page", "/location"],
  ["contact-page", "/contact?intent=site-visit&plot=1500-sq-ft"],
  ["thank-you", "/thank-you"],
  ["privacy-policy", "/privacy-policy"],
  ["terms", "/terms"],
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function verifyProfile(browser, profile) {
  const context = await browser.newContext(profile.options);
  const page = await context.newPage();
  const consoleMessages = [];
  const revealStates = [];
  const screenshots = [];

  await page.addInitScript(() => {
    window.__chinarLcpMs = null;

    try {
      new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries()) {
          window.__chinarLcpMs = entry.startTime;
        }
      }).observe({ type: "largest-contentful-paint", buffered: true });
    } catch {
      // Older browsers may not expose LCP; the metric remains null in that case.
    }
  });

  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleMessages.push(message.text());
    }
  });

  await page.goto(siteUrl, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForLoadState("domcontentloaded");
  await page
    .waitForSelector(".scroll-reveal[data-reveal-ready='true']", {
      timeout: 12000,
    })
    .catch(() => null);
  await sleep(900);

  const initialPageMetrics = await page.evaluate(() => {
    return {
      h1Count: document.querySelectorAll("h1").length,
      lcpMs: window.__chinarLcpMs ?? null,
    };
  });

  for (const [name, selector] of sectionSelectors) {
    const section = page.locator(selector).first();
    const count = await section.count();

    if (!count) {
      continue;
    }

    await section.scrollIntoViewIfNeeded();
    const revealReached = await page
      .waitForFunction((targetSelector) => {
        const section = document.querySelector(targetSelector);
        const reveal = section?.closest(".scroll-reveal");

        return reveal?.getAttribute("data-reveal-visible") === "true";
      }, selector, { timeout: 3500 })
      .then(() => true)
      .catch(() => false);
    await sleep(1050);

    const revealState = await page.evaluate((targetSelector) => {
      const section = document.querySelector(targetSelector);
      const reveal = section?.closest(".scroll-reveal");

      return {
        section: targetSelector,
        ready: reveal?.getAttribute("data-reveal-ready") ?? null,
        visible: reveal?.getAttribute("data-reveal-visible") ?? null,
      };
    }, selector);

    revealStates.push({ name, reached: revealReached, ...revealState });

    const screenshotPath = join(outputDir, `${profile.name}-${name}.png`);
    await page.screenshot({ path: screenshotPath, fullPage: false });
    screenshots.push(screenshotPath);
  }

  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(400);
  await page.evaluate(async () => {
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const step = Math.max(240, window.innerHeight * 0.72);

    for (let y = 0; y <= maxScroll; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => window.setTimeout(resolve, 220));
    }

    window.scrollTo(0, maxScroll);
    await new Promise((resolve) => window.setTimeout(resolve, 420));
  });
  await sleep(900);
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(400);

  const fullPagePath = join(outputDir, `${profile.name}-full-page.png`);
  await page.screenshot({ path: fullPagePath, fullPage: true });
  screenshots.push(fullPagePath);

  const finalPageMetrics = await page.evaluate(() => {
    const revealNodes = Array.from(document.querySelectorAll(".scroll-reveal"));
    const sections = Array.from(document.querySelectorAll("main section")).map((section) => {
      const rect = section.getBoundingClientRect();

      return {
        id: section.id || "unnamed",
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      };
    });

    const hiddenRevealCount = revealNodes.filter(
      (node) => node.getAttribute("data-reveal-visible") !== "true",
    ).length;
    const readyRevealCount = revealNodes.filter(
      (node) => node.getAttribute("data-reveal-ready") === "true",
    ).length;

    return {
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      horizontalOverflow:
        document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
      revealCount: revealNodes.length,
      readyRevealCount,
      hiddenRevealCount,
      hiddenReveals: revealNodes
        .map((node, index) => ({
          index,
          variant: node.getAttribute("data-reveal-variant"),
          visible: node.getAttribute("data-reveal-visible"),
          sectionId: node.querySelector("section")?.id || "unnamed",
        }))
        .filter((item) => item.visible !== "true"),
      sections,
    };
  });
  const metrics = { ...initialPageMetrics, ...finalPageMetrics };

  await context.close();

  return {
    profile: profile.name,
    screenshots,
    consoleMessages,
    revealStates,
    metrics,
  };
}

async function verifyPublicRoute(browser, profile, [name, route]) {
  const context = await browser.newContext(profile.options);
  const page = await context.newPage();
  const consoleMessages = [];
  page.on("console", (message) => { if (message.type() === "error") consoleMessages.push(message.text()); });
  const response = await page.goto(`${siteUrl}${route}`, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForLoadState("domcontentloaded");
  await page.evaluate(async () => {
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    for (let y = 0; y <= maxScroll; y += Math.max(240, window.innerHeight * 0.72)) {
      window.scrollTo(0, y);
      await new Promise((resolve) => window.setTimeout(resolve, 90));
    }
    window.scrollTo(0, 0);
  });
  await sleep(250);
  const screenshotPath = join(outputDir, `${profile.name}-${name}-full-page.png`);
  await page.screenshot({ path: screenshotPath, fullPage: true });
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    heading: document.querySelector("h1")?.textContent?.trim() ?? null,
    h1Count: document.querySelectorAll("h1").length,
    imageCount: document.querySelectorAll("main img").length,
    brokenImageCount: Array.from(document.querySelectorAll("main img")).filter((image) => !image.complete || image.naturalWidth === 0).length,
  }));
  await context.close();
  return { profile: profile.name, name, route, status: response?.status() ?? null, screenshot: screenshotPath, consoleMessages, metrics };
}

const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ["--disable-gpu", "--no-sandbox"],
});

try {
  const results = [];
  const routeResults = [];

  for (const profile of profiles) {
    results.push(await verifyProfile(browser, profile));
    for (const route of publicRoutes) {
      routeResults.push(await verifyPublicRoute(browser, profile, route));
    }
  }

  const failures = [
    ...results.flatMap((result) => [
      ...(result.metrics.horizontalOverflow ? [{ profile: result.profile, issue: "homepage horizontal overflow" }] : []),
      ...(result.metrics.hiddenRevealCount ? [{ profile: result.profile, issue: `${result.metrics.hiddenRevealCount} hidden homepage reveals` }] : []),
      ...(result.metrics.h1Count !== 1 ? [{ profile: result.profile, issue: `${result.metrics.h1Count} homepage h1 elements` }] : []),
      ...(result.metrics.lcpMs !== null && result.metrics.lcpMs > 2500 ? [{ profile: result.profile, issue: `homepage LCP ${Math.round(result.metrics.lcpMs)}ms` }] : []),
      ...(result.consoleMessages.length ? [{ profile: result.profile, issue: `${result.consoleMessages.length} homepage console errors` }] : []),
    ]),
    ...routeResults.flatMap((result) => [
      ...(result.status !== 200 ? [{ profile: result.profile, route: result.route, issue: `HTTP ${result.status}` }] : []),
      ...(result.metrics.horizontalOverflow ? [{ profile: result.profile, route: result.route, issue: "horizontal overflow" }] : []),
      ...(result.metrics.h1Count !== 1 ? [{ profile: result.profile, route: result.route, issue: `${result.metrics.h1Count} h1 elements` }] : []),
      ...(result.metrics.brokenImageCount ? [{ profile: result.profile, route: result.route, issue: `${result.metrics.brokenImageCount} broken images` }] : []),
      ...(result.consoleMessages.length ? [{ profile: result.profile, route: result.route, issue: `${result.consoleMessages.length} console errors` }] : []),
    ]),
  ];
  console.log(JSON.stringify({ executablePath, siteUrl, outputDir, homepageProfiles: results.length, homepageLcpMs: Object.fromEntries(results.map((result) => [result.profile, result.metrics.lcpMs === null ? null : Math.round(result.metrics.lcpMs)])), publicRouteCaptures: routeResults.length, screenshotCount: results.reduce((count, result) => count + result.screenshots.length, 0) + routeResults.length, failures }, null, 2));
  if (failures.length) process.exitCode = 1;
} finally {
  await browser.close();
}
