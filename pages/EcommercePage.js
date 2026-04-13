import { expect } from '@playwright/test';

export class EcommercePage {
        constructor(page) {
            this.page = page ;

        // Locators:
        //this.addIphoneBtn = page.getByTestId('add-iphone');
        //this.addLaptopBtn = page.getByTestId('add-laptop');
        this.cartItems = page.getByTestId('cart-items');
        this.checkoutBtn = page.getByTestId('checkout-btn');
        }

        async goto() {
        //const filePath = 'file://' + require('path').resolve(__dirname, '../ecommerce.html');
        await this.page.goto('http://localhost:8080/ecommerce.html');
        }


        //Add single product to cart. Dynamic Method : No Hardcoding
        async addProductToCart(productName) {
            const productId = productName.toLowerCase();
            await this.page.getByTestId(`add-${productId}`).click();
        }

        //Remove Product
        async removeProductFromCart(productName) {
            const productId = productName.toLowerCase();
            await this.page.getByTestId(`remove-${productId}`).click();
        }



        /*async addIphoneToCart() {
            await this.addIphoneBtn.click();
        }

        async addLaptopToCart() {
            await this.addLaptopBtn.click();
        }*/




        //Verify Single Product in cart
         async verifyProductInCart(productName) {
            //await this.page.waitForTimeout(500); //small wait for UI update
            //await this.cartItems.isVisible();
            await expect (this.cartItems).toContainText(productName);
        }

         //Add Multiple products in cart.
        async addMultipleProducts(product) {
            for (const product of products) {
                await this.addProductToCart(product.name);

            }
        }


         //Verify Multiple Products in cart
        async verifyProductsInCart(products) {
            for (const product of products) {
                await this.verifyProductInCart(product.name);
            }
        }

        //Verify Total Price
        async verifyTotalPrice(expectedTotal) {
        await expect (this.page.getByTestId('cart-total')).toContainText(`₹${expectedTotal}`);
        }

        //Checkout
        async checkout(){
        await this.checkoutBtn.click();
        }

        //API Validation(Get + UI match)
        async getProductsFromAPI() {
            return await this.page.evaluate(() => window.productsAPI);

        }

}