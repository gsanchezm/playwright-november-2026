import { expect, type Locator } from "@playwright/test";
import { BasePage } from "./BasePage";
import type { CountryCode, User} from "../types/omnipizza";

export class LoginPage extends BasePage{
    readonly path = "/";

    private _usernameInput: string = "username";
    private _passwordInput: string = "password";
    private _marketButton: string = "market-";
    private _signInButton: string = "login-button";
    
    private get usernameInput(): Locator{
        return this.tid(this._usernameInput);
    }

    private get passwordInput(): Locator {
        return this.tid(this._passwordInput);
    }

    private get signInButton(): Locator{
        return this.tid(this._signInButton);
    }

    private marketFlag(code: CountryCode): Locator{
        return this.tid(`${this._marketButton}${code}`);
    }

    async selectMarket(code: CountryCode): Promise<void>{
        await this.marketFlag(code).click();
    }

    async goTo(): Promise<void>{
        await this._page.goto(this.path);
    }

    async loginAs(user: User): Promise<void>{
        await this.usernameInput.fill(user.username);
        await this.passwordInput.fill(user.password);
        await this.signInButton.click();
    }

    async loginMarket(user: User, code: CountryCode): Promise<void>{
        await this.goTo();
        await this.selectMarket(code);
        await this.loginAs(user);
        await this.waitForUrl(/\/catalog/);
    }

    async expectedLoad(): Promise<void>{
        await expect(this.signInButton).toBeEnabled();
    }
}