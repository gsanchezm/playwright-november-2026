const VALID_USER = "admin";
const VALID_PASS = "Test123!";

function login(username: string, password: string): boolean{
    if(username === VALID_USER && password === VALID_PASS){
        console.log(`Login successful for user: ${username}`);
        return true;
    }else{
        console.log(`Login failed for user: ${username}`);
        return false;
    }
}

function loginTernary(username: string, password: string): boolean{
    const isSuccess = username === VALID_USER && password  === VALID_PASS;
    console.log(isSuccess ? `Ternary Login Successful: ${username}` : `Ternary Login Failed: ${username}` );
    return isSuccess;
}

function loginEarlyResturn(username: string, password: string): boolean{
    //username ==z falso password  ==z verdadero -----+ true && false = false 
    if(username !== VALID_USER || password !== VALID_PASS){
        console.log(`Login Early failed for user ${username}`);
        return false;
    }

    console.log(`Login Early successful for user: ${username}`);
    return true;
}

function loginGuardClause(username: string, password: string): boolean{
    if(username !== VALID_USER){
        console.log("Invalid username");
        return false;
    }

    if(password !== VALID_PASS){
        console.log("Invalid password");
        return false;
    }

    console.log(`Login Guard successful for user: ${username}`);
    return true;
}

const loginDemo = login("admin","Test123!");
const loginTernaryDemo = loginTernary("guest", "wrong");
const loginDemoEarly = loginEarlyResturn("admin","wrong")
const loginDemoGuard = loginGuardClause("guest", "Test123!")

console.log(`Result from login: ${loginDemo}`);
console.log(`Result from login Ternary: ${loginTernaryDemo}`);
console.log(`Result from login Early Return: ${loginDemoEarly}`);
console.log(`Result from login Guard Clause: ${loginDemoGuard}`);

/* function loginOmnipizza(username: string, password: string, erroLabel: string): boolean{
    page.getByRole("txtUsername").fill(username);
    page.getByRole("txtPassword").fill(password);
    page.getByRole("btnLogin").click();
    const erroLabelFromPage = page.getByTole("lblText").innerText();

    // Validar que si user o pass estan mal, muestre un error
    if(!== exist){
           return false; 
    }

    if(erroLabel !== erroLabelFromPage){
        console.log(`Login Early failed for user ${username}`);
        return false;
    }

    console.log(`Login Early successful for user: ${username}`);
    return true;
} */