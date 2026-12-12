//Arrow function (función flecha) o anónimas
export const isSuccessCode = (code: number): boolean => code >=  200 && code < 300; // retorno implícito

console.log(`200 is success: ${isSuccessCode(200)}`);

// retorno explícito 
const getStatusMessage = (code:number): string => {
    if(code >=  200 && code < 300){
        return "Success";
    }

    if(code >= 400 && code < 500){
        return "Client Error"
    }

    if(code >= 500){
        return "Server Error"
    }

    return "Other Status";
}

console.log(getStatusMessage(404));
console.log(getStatusMessage(500));
console.log(getStatusMessage(1));