import { test as base, expect } from "@playwright/test"
import { LoginPage, MenuComponent } from "../pages"
import type { Market, User } from '../types/omnipizza';
import usersJson from "../data/users.json" with {type: "json"};
import marketsJson from "../data/markets.json" with {type: "json"};

const users = usersJson as User[];
const markets = marketsJson as Market[];

type PageFixtures = {
    loginPage: LoginPage;
    menuComponent: MenuComponent;
    standardUser: User;
};

type WorkerFixtures = {
    defaultMarket: Market;
}

export const test = base.extend<PageFixtures, WorkerFixtures>({
    defaultMarket: [async ({ }, use) => {
        const mx = markets.find((market) => market.code === "MX");
        if (!mx) throw new Error("MX market not found in data/markets.json");
        await use(mx);
    }, { scope: "worker" }],

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    menuComponent: async ({ page }, use) => {
        await use(new MenuComponent(page));
    },

    standardUser: async ({}, use) => {
        const standardUser = users.find((user) => user.username === "standard_user");
        if (!standardUser) throw new Error("data/users.json doesn't contain a user with username 'standard_user' check the data seed before running");
        await use(standardUser);
    }
});

export {expect};
export type { Market, User};