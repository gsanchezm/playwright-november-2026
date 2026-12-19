import { test, expect } from "@playwright/test";
import { beforeEach } from "node:test";

const USERNAME = "standard_user";
const PASSWORD = "pizza123";

test.describe("Reference - Locator hierarchy", () =>{
    // AAA design pattern
    test.beforeEach(async ({page})=>{
        //Arrange
        await page.goto("/");

        //Act
        // Label sólo funciona si el label está dentro del input await page.getByLabel("USERNAME").fill(USERNAME);
        await page.getByTestId("username-desktop").fill(USERNAME);
        await page.getByPlaceholder("••••••••").fill(PASSWORD);
        await page.getByTestId("market-MX").click();
        await page.getByRole("button", {name: "Sign In"}).click();
    });

    test("Login success", async ({page}) => {
        //Assert
        await expect(page).toHaveURL(/\/catalog/);
    });

    test("Omnipizza logo is visible", async ({page}) => {
        //Assert
        await expect(page.getByAltText("OmniPizza Logo")).toBeVisible();
    });

    test("Find Omnipizza text", async ({page}) =>{
        await expect(page.getByText("Welcome")).toContainText("back");
        await expect(page.getByText("Please enter your details.", {exact:true})).toHaveText(/Please/);
    });

    test("Find first pizza", async ({page}) =>{
        const pizzaCards = page.locator("[data-testId^='pizza-card-']");
        await expect(pizzaCards.first()).toBeVisible();
        expect(await pizzaCards.count()).toBeGreaterThan(0);
    });

    test("Find last pizza", async ({page}) =>{
        const pizzaCards = page.locator("[data-testId^='pizza-card-']");
        await expect(pizzaCards.last()).toBeVisible();
    });

    test("Find Marinara pizza by nth", async ({page}) =>{
        const pizzaCards = page.locator("[data-testId^='pizza-card-']");
        await expect(pizzaCards.nth(5)).toHaveAttribute("data-testid", "pizza-card-p06-desktop")
    });

    test("Find Marinara pizza by text", async ({page}) =>{
        const pizzaCards = page.locator("[data-testId^='pizza-card-']");
        const marinara = pizzaCards.filter({hasText: "Marinara"});
        await expect(marinara).toBeEnabled();
    });

    test("Select locked-user", async ({page}) =>{
       await page.getByTestId("logout-btn").click();
       await page.getByTitle("locked_out_user").click();
       await page.getByRole("button", {name: "Sign In"}).click();
       await expect(page.getByTestId("login-error")).toContainText("user has been locked");
    });

    test("Locators Chaining", async ({page}) =>{
        /* const catalogPage = page.getByTestId("screen-catalog");
        const popularButton = catalogPage.getByTestId("category-popular");

        await expect(popularButton).toBeEnabled(); */
        await expect(page.getByTestId("screen-catalog").getByTestId("category-popular")).toBeEnabled();
    });
})