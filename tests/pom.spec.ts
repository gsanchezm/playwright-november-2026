import { test, expect } from '@playwright/test';
import { LoginPage, MenuComponent } from '../pages';
import type { User, Market, Currency } from "../types/omnipizza";
import usersJson from "../data/users.json" with {type: "json"};
import marketsJson from "../data/markets.json" with {type: "json"};

const users = usersJson as User[];
const markets = marketsJson as Market[];

const standardUser = users.find((user) => user.username === "standard_user" );
if(!standardUser){
    throw new Error("data/users.json doesn't contain a user with username 'standard_user' check the data seed before running");
}

test.describe("POM - Navigation betewwn authenticated screen", () =>{
    test("nav links across profile, checkout and catalog", async ({page}) =>{
        const loginPage = new LoginPage(page);
        const menuComponent = new MenuComponent(page);

        await loginPage.loginMarket(standardUser, "MX");
        await menuComponent.navigateTo('profile');
        await menuComponent.navigateTo('checkout');
        await menuComponent.logout();
    })
})
