import type { WebActions } from "./web-actions";
import { PlaywrightHelper } from "./playwright-helper";

function addToCartFlow(ui: WebActions): void{
    ui.click("#add-cart");
    const title = ui.getText(".profuct-title");
    console.log(`    -> product title: ${title}`);
    console.log(`    -> checkout visible: ${ui.isVisible("#checkout-btn")}`);
}

addToCartFlow(new PlaywrightHelper);