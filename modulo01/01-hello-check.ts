console.log("Hello QA World");

const environment: string = "QA";

console.log("Hello Automation " + environment);

//string interpolation
console.log(`Hello Automation ${environment}`);

let testRun: number = 0;
console.log(`Test ejecutados: ${testRun}`);

testRun = testRun + 3;

console.log(`Test ejecutados: ${testRun}`);

console.log(`Node: ${process.version}`);