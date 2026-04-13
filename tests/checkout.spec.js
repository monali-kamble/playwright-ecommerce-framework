import { test, expect } from '@playwright/test';
import { EcommercePage } from '../pages/EcommercePage';
import { products } from '../test-data/products';



test ('User can add product and checkout', async ({ page }) => {

    const ecommercePage = new EcommercePage(page);

    //Step 1: Go to E-commerce website
    //const filePath = 'file://' + path.resolve(__dirname, '../ecommerce.html');
    //await page.goto(filePath);
    await ecommercePage.goto();
    //await page.goto('http://localhost:8080/ecommerce.html');

    //Step 2: Add Products (Dynamic)
    //await page.getByTestId('Add to Cart').first().click();
    //await ecommercePage.addIphoneToCart();
    await ecommercePage.addProductToCart('iphone');
    await ecommercePage.addProductToCart('Laptop');

    //Step 3: Verify both products in Cart
    //await expect(page.getByTestId('cart-items')).toContainText('iPhone');
    await ecommercePage.verifyProductInCart('iPhone');
    await ecommercePage.verifyProductInCart('Laptop');
    
    //Step 4: Handle Alert before Checkout Action
    page.on('dialog', async dialog => {
        expect (dialog.message()).toContain('Order placed');
        await dialog.accept();
    });

    //Step 5: Click on Checkout
    await ecommercePage.checkout();

});


test('User should not checkout empty cart', async ({ page }) => {
    const ecommercePage = new EcommercePage(page);
    //Visit Website
    await ecommercePage.goto();
    //await page.goto('http://localhost:8080/ecommerce.html');

    //Handle Alert
    page.on('dialog', async dialog => {
        expect (dialog.message()).toContain('Cart is empty!');
        await dialog.accept();
    });

    //Click on Checkout
    await ecommercePage.checkout();
});

test('Verify total price calculation', async({ page }) => {

    const ecommercePage = new EcommercePage(page);
    await ecommercePage.goto();
    //await page.goto('http://localhost:8080/ecommerce.html');

    await ecommercePage.addProductToCart('iphone');
    await ecommercePage.addProductToCart('Laptop');

    await ecommercePage.verifyTotalPrice(130000);


});

test ('User should add multiple products in cart', async ({ page }) => {
    const ecommercePage = new EcommercePage(page);

    await ecommercePage.goto();
    //await page.goto('http://localhost:8080/ecommerce.html');

    await ecommercePage.addProductToCart('iphone');
    await ecommercePage.addProductToCart('Laptop');

    await ecommercePage.addProductToCart('iphone');
    await ecommercePage.addProductToCart('Laptop');

    page.on('dialog', async dialog => {
        expect(dialog.message()).toContain('Order placed');
        await dialog.accept();
    })

    await ecommercePage.checkout();

});



test ('Add multiple products and verify total price dynamically', async ({ page }) => {

    const ecommercePage = new EcommercePage(page);

    //Step 1: Go to Website
    await ecommercePage.goto();
    //await page.goto('http://localhost:8080/ecommerce.html');

   let expectedTotal = 0;

   for (const product of products) {
    await ecommercePage.addProductToCart(product.name);
    expectedTotal += product.price;
   }

   //Verify All products present in cart
   for (const product of products) {
    await ecommercePage.verifyProductInCart(product.name);
   }

   //Verify total dynamic
   await ecommercePage.verifyTotalPrice(expectedTotal);

});


