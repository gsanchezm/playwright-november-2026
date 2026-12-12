export class BasePage{
    // Visibilidad
    protected _baseUrl: string;
    private _timeout: number =  30_000;

    constructor(baseUrl: string){
        this._baseUrl = baseUrl;
    }

    // getter y seters ---- Accessors y mutators
    get baseUrl():string {
        return this._baseUrl;
    }

    get timeout(): number {
        return this._timeout;
    }

    set timeout(timeValue: number){
        if(timeValue < 0){
            console.log("Error: timeut can't be negative. Keeping previous value.")
        }

        this._timeout = timeValue;
        console.log(`Timeout set to: ${timeValue}ms`);
    }

    navigate(path:string): void{
        console.log(`Navigating to: ${this._baseUrl}${path}`);
    }


    navigateArrow = (path:string): void => {
        console.log(`Navigating to: ${this._baseUrl}${path}`);
    }

    waitForLoad(): void{
        console.log(`Waiting up to: ${this._timeout}ms for the page to load...`);
    }
}

// const basePageDemo = new BasePage("https://omnipizza-frontend.onrender.com");
// console.log(`BaseUrl (getter): ${basePageDemo.baseUrl}`);
// basePageDemo.navigateArrow("/checkout");
// basePageDemo.waitForLoad();