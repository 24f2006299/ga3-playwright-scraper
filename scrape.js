const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    let grandTotal = 0;

    for (let seed = 19; seed <= 28; seed++) {
        const url = `https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`;
        await page.goto(url, { waitUntil: 'networkidle' });
        await page.waitForSelector('td', { timeout: 10000 });

        const cells = await page.$$eval('td', tds =>
            tds.map(td => td.innerText.trim())
        );

        let seedSum = 0;
        for (const cell of cells) {
            const val = parseFloat(cell.replace(/,/g, ''));
            if (!isNaN(val)) seedSum += val;
        }

        console.log(`Seed ${seed}: ${seedSum}`);
        grandTotal += seedSum;
    }

    console.log(`\nGrand Total: ${grandTotal}`);
    await browser.close();
})();
