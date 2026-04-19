const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({ headless: true });

  const filePath = path.resolve(__dirname, 'index.html');
  const fileUrl = 'file:///' + filePath.replace(/\\/g, '/');

  // Desktop screenshot
  const desktopPage = await browser.newPage();
  await desktopPage.setViewport({ width: 1920, height: 1080 });
  await desktopPage.goto(fileUrl, { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise(r => setTimeout(r, 2000));
  await desktopPage.screenshot({ path: 'screenshot-desktop.png', fullPage: true });
  console.log('Desktop screenshot saved');

  // Mobile screenshot (iPhone-like)
  const mobilePage = await browser.newPage();
  await mobilePage.setViewport({ width: 390, height: 844, isMobile: true });
  await mobilePage.goto(fileUrl, { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise(r => setTimeout(r, 2000));
  await mobilePage.screenshot({ path: 'screenshot-mobile.png', fullPage: true });
  console.log('Mobile screenshot saved');

  await browser.close();
})();
