// Renders cv/cv.html to assets/Alessio_Garifo_CV.pdf with headless Chromium (Playwright).
// Run from the repo root: node scripts/build-cv.js  (needs the `playwright` package and a Chromium).
// Private copy with a phone number, never committed:
//   CV_PHONE="+31 6 ... | +39 ..." CV_OUT=/some/private/path.pdf node scripts/build-cv.js
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const root = path.resolve(__dirname, '..');
  const out = process.env.CV_OUT || path.join(root, 'assets', 'Alessio_Garifo_CV.pdf');
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const page = await browser.newPage();
  await page.goto('file://' + path.join(root, 'cv', 'cv.html'));
  if (process.env.CV_PHONE) {
    await page.evaluate((phones) => {
      const contact = document.getElementById('contact');
      phones.split('|').map((s) => s.trim()).filter(Boolean).forEach((phone, i) => {
        const span = document.createElement('span');
        span.textContent = phone;
        contact.insertBefore(span, contact.children[1 + i]);
      });
    }, process.env.CV_PHONE);
  }
  await page.pdf({ path: out, format: 'A4', preferCSSPageSize: true, printBackground: true });
  await browser.close();
  console.log('CV written to ' + out);
})();
