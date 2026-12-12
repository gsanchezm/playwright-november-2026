export interface TestCase{
    id: number;
    title: string;
    status: "passed" | "failed" | "skipped";
    durationMs: number;
}

export interface TestRunResponse{
    status: number;
    suite: string;
    data: TestCase[];
    pagination:{
        page: number;
        totalPages: number;
    };
}

function fetchTestRunReport(): TestRunResponse{
    return{
        status: 200,
        suite: "Smoke Test Suite",
        data:[
            {
                id: 101,
                title: "Valid user sho8uld be able to login",
                status: "passed",
                durationMs: 820,
            },
            {
                id: 102,
                title: "Incorrect Password show an error message",
                status: "failed",
                durationMs: 640,
            }   
        ],
        pagination: { page: 1, totalPages: 5},
    }
}

const report = fetchTestRunReport();
console.table(report.data);
/* report.data.forEach((testCase) => {
    console.log(`ID: ${testCase.id}`);
    console.log(`Title: ${testCase.title}`);
    console.log(`Status: ${testCase.status}`);
    console.log(`Duration: ${testCase.durationMs}`);
}); */

const failedTests = report.data.filter(
    (testCase) => testCase.status === "failed"
);

console.table(failedTests);

const testCase = report.data.find(
    (testCase) => testCase.id === 101 
)

console.log(testCase);

const allPassed = report.data.every(
    (testCase) => testCase.status === "passed"
);

console.log("All test passed:", allPassed);

const hasFailures = report.data.some(
    (testCase) => testCase.status === "failed"
);

console.log("Has Failures:", hasFailures);

const totalDuration = report.data.reduce(
    (total, testCase) => total + testCase.durationMs,0
);

const averageDuration = totalDuration/ report.data.length;

console.log(`Total: `, totalDuration);
console.log(`Average: `, averageDuration);
