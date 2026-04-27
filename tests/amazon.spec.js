const { test } = require('@playwright/test');

// Reusable function
async function searchAndAddToCart(page, searchText) {
  try {
    console.log(`\nProcessing: ${searchText}`);

    // Open Amazon (important: full load for cloud)
    await page.goto('https://www.amazon.in', { waitUntil: 'load' });

    // Extra wait for LambdaTest stability
    await page.waitForTimeout(5000);

    // Search box
    const searchBox = page.locator('#twotabsearchtextbox');
    await searchBox.waitFor({ state: 'visible', timeout: 20000 });

    await searchBox.fill(searchText);
    await page.keyboard.press('Enter');

    // Wait for results
    await page.waitForSelector('.s-main-slot .s-result-item', { timeout: 20000 });

    const products = page.locator('.s-main-slot .s-result-item');
    const count = await products.count();

    let firstProduct = null;

    // Pick first product WITH price
    for (let i = 0; i < count; i++) {
      const item = products.nth(i);
      const priceCount = await item.locator('.a-price-whole').count();

      if (priceCount > 0) {
        firstProduct = item;
        break;
      }
    }

    if (!firstProduct) {
      console.log(`${searchText}: No product with price found`);
      return;
    }

    // Get price
    const priceLocator = firstProduct.locator('.a-price-whole').first();
    await priceLocator.waitFor({ timeout: 15000 });

    const price = await priceLocator.innerText();
    console.log(`${searchText} Price: ${price}`);

    // Handle new tab
     let newPage;

const [popup] = await Promise.all([
  page.waitForEvent('popup').catch(() => null),
  firstProduct.click(),
]);

if (popup) {
  newPage = popup;
} else {
  // Same tab navigation
  await page.waitForLoadState('load');
  newPage = page;
}

    await newPage.waitForLoadState('load');

    // Add to cart
    const addToCartBtn = newPage.locator('#add-to-cart-button');
    await addToCartBtn.waitFor({ timeout: 20000 });

    await addToCartBtn.click();

    console.log(`${searchText} added to cart ✅`);

  } catch (error) {
    console.log(`Error in ${searchText}:`, error.message);
  }
}


// ✅ Test Case 1
test('Search iPhone and add to cart', async ({ page }) => {
  await searchAndAddToCart(page, 'iPhone');
});


// ✅ Test Case 2
test('Search Galaxy and add to cart', async ({ page }) => {
  await searchAndAddToCart(page, 'Samsung Galaxy');
});