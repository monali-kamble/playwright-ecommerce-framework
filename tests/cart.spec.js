import { test, expect } from '@playwright/test';
import { EcommercePage } from '../pages/EcommercePage';
import { products } from '../test-data/products';


test('Remove product from cart', async ({ page }) => {
   const ecommercePage = new EcommercePage(page);

    //Step 1:Go to website
    await ecommercePage.goto();
    //await page.goto('http://localhost:8080/ecommerce.html');

    //Step 2: Add Products to cart
    await ecommercePage.addProductToCart('iPhone');
    await ecommercePage.addProductToCart('Laptop');

    //Step 3: Verify Products in cart
    await ecommercePage.verifyProductInCart('iPhone');
    await ecommercePage.verifyProductInCart('Laptop');

    //Step 4: Verify Total Price
    await ecommercePage.verifyTotalPrice(130000);

    //Step 5: Remove Product from cart
    await ecommercePage.removeProductFromCart('iPhone');

    //Step 6: Verify Product is removed
    await expect(ecommercePage.cartItems).not.toContainText('iPhone');

    //Step 7: Verify others is still present
    await ecommercePage.verifyProductInCart('Laptop');

    //Step 8: Verify Total Price
    await ecommercePage.verifyTotalPrice(80000);

    //Step 9: Handle Alert
    page.on('dialog', async dialog => {
        expect(dialog.message()).toContain('Order placed');
        await dialog.accept();
    })

    //Step 10: Checkout
    await ecommercePage.checkout();

});