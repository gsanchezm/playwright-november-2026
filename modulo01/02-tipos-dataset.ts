const baseUrl: string = "https://omnipizza-frontend.onrender.com";
console.log(`Base URL: ${baseUrl}`);

// enum es una lista cerrada
enum MarketCode {
    MX = "MX",
    US = "US",
    CH = "CH",
    JP = "JP",
    SA = "SA"
}

//200, 400, 500 ----> HttpCodes.ok, HttpCodes.not_found
const selectedMarket: MarketCode = MarketCode.JP;
console.log(`Mercado: ${selectedMarket}`);

const pizzaPrice: number = 1200;
const quantity: number = 2;
const subtotal: number =pizzaPrice * quantity;

const isCheckoutReady: boolean = subtotal > 0;

console.log(`subtotal JP: ${subtotal}`);
console.log(`¿Listo para checkut?: ${isCheckoutReady}`);

const marketCodes: string[] = ["MX", "US", "CH", "JP", "SA"];
console.log(`Mercados: ${marketCodes.length} - Primero: ${marketCodes[0]}`);

for(let i=0; i < marketCodes.length; i++){
    console.log(`Mercado ${i + 1}: ${marketCodes[i]}`)
}

marketCodes.forEach((market) =>{
    console.log(`Mercado: ${market}`);
})

for(const market of marketCodes){
    console.log(`Mercado: ${market}`);
}


let httpResponse: [number, string, boolean] = [404, "Not Found", true];
let loginResults: [boolean, string] = [true, "Logn Successful"];

console.log(`HTTP Response: ${httpResponse[0]} - ${httpResponse[1]}`);
console.log(`Login result: passed-${loginResults[0]}. msg=${loginResults[1]}`);

let httpResponses: [number, string][]=[
    [200, "Ok"],
    [201,"Created"],
    [400, "Bad Request"],
    [404, "Not Found"],
    [500, "Internal Server Error"]
]

httpResponses.forEach(([code,message], index) =>{
    console.log(`Case #${index + 1}: ${code} -> ${message}`);
})