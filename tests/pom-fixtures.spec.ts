import { test } from '../fixtures/omnipizza';

test.describe("POM - Navigation betewwn authenticated screen", () =>{
    test("nav links across profile, checkout and catalog", async ({loginPage, menuComponent, standardUser, defaultMarket}) =>{
        await loginPage.loginMarket(standardUser, defaultMarket.code);
        await menuComponent.navigateTo('profile');
        await menuComponent.navigateTo('checkout');
        await menuComponent.logout();
    })
})
