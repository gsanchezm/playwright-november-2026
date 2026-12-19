import { test, expect } from "@playwright/test";
import type { User, Market, Currency } from "../types/omnipizza";
import usersJson from "../data/users.json" with {type: "json"};
import marketsJson from "../data/markets.json" with {type: "json"};

const users = usersJson as User[];
const markets = marketsJson as Market[];

const standardUser = users.find((user) => user.username === "standard_user" );
if(!standardUser){
    throw new Error("data/users.json doesn't contain a user with username 'standard_user' check the data seed before running");
}

const currencySymbol: Partial<Record<Currency, string>> ={
    MXN: "$",
    JPY: "￥",
    SAR: "ر.س"
}

test.describe("Parametrize by market", () =>{
    for(const market of markets){
        test.skip(`TC- ${market.code} Login + catalog in market ${market.code}`, async ({page})=>{
            await page.goto("/");

        //Act
        // Label sólo funciona si el label está dentro del input await page.getByLabel("USERNAME").fill(USERNAME);
        await page.getByTestId("username-desktop").fill(standardUser.username);
        await page.getByPlaceholder("••••••••").fill(standardUser.password);
        await page.getByTestId(`market-${market.code}`).click();
        await page.getByRole("button", {name: "Sign In"}).click();

        const symbol = currencySymbol[market.currency];
        if(!symbol) return;

        await expect(page.locator("body")).toContainText(symbol);
        });
    }

    markets.forEach(market =>{
        test(`TC- ${market.code} For Each Login + catalog in market ${market.code}`, async ({page})=>{
            await page.goto("/");

        //Act
        // Label sólo funciona si el label está dentro del input await page.getByLabel("USERNAME").fill(USERNAME);
        await page.getByTestId("username-desktop").fill(standardUser.username);
        await page.getByPlaceholder("••••••••").fill(standardUser.password);
        await page.getByTestId(`market-${market.code}`).click();
        await page.getByRole("button", {name: "Sign In"}).click();

        const symbol = currencySymbol[market.currency];
        if(!symbol) return;

        await expect(page.locator("body")).toContainText(symbol);
        });
    })
})