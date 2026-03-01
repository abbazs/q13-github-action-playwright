const { chromium } = require('playwright');

async function scrapeAndSum() {
  const browser = await chromium.launch();
  const seeds = [31, 32, 33, 34, 35, 36, 37, 38, 39, 40];
  let totalSum = 0;
  
  for (const seed of seeds) {
    const page = await browser.newPage();
    try {
      await page.goto(`https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`);
      await page.waitForSelector('table');
      
      // Get all numbers from all tables
      const numbers = await page.$$eval('table td', cells => 
        cells.map(cell => parseFloat(cell.textContent) || 0)
      );
      
      const pageSum = numbers.reduce((a, b) => a + b, 0);
      console.log(`Seed ${seed}: ${pageSum}`);
      totalSum += pageSum;
    } catch (error) {
      console.error(`Error scraping seed ${seed}:`, error.message);
    }
    await page.close();
  }
  
  await browser.close();
  console.log(`\n====================`);
  console.log(`TOTAL SUM: ${totalSum}`);
  console.log(`====================`);
}

scrapeAndSum().catch(console.error);
