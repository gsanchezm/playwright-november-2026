import type { Page, Locator} from "@playwright/test";

export class BasePage {
    constructor(protected readonly _page: Page){}

    protected tid(base: string): Locator {
        const size = this._page.viewportSize();
        const suffux = size && size.width < 768 ? "-responsive" : "-desktop";
        return this._page.getByTestId(`${base}${suffux}`).or(this._page.getByTestId(base)).first();
    }

    protected async waitForUrl(pattern: RegExp, timeout = 15_000): Promise<void>{
        await this._page.waitForURL(pattern, {timeout});
    }
}