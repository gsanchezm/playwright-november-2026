import { expect, type Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export type MenuSection = "catalog" | "checkout" | "profile"

export class MenuComponent extends BasePage{
    private _logoutButton: string = "logout-btn";
    private _cartCountLabel: string = "nav-cart-count";

    private get cartCountLabel(): Locator {
        return this.tid(this._cartCountLabel)
    }
    async navigateTo(section: MenuSection): Promise<void> {
        await this.tid(`nav-${section}`).click();
    }

    async logout(): Promise<void> {
        await this.tid(this._logoutButton).click();
    }

    async validateCartCount(expected: number): Promise<void> {
        await expect(this.cartCountLabel).toHaveText(String(expected));
    }

}