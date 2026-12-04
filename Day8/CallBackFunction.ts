// call back functions

//synatx
/*
function funName(param, xyz:(type) =>returnType ){
 //block of code
}

//call back function
function xyz(parameter){
 //block of code
}

//arguments
funName(param, xyz);

*/

//Example 1:
function greet(name:String, smg:(message:string) => void){

    console.log(name);
    smg("Hello");
}


function showMessage(message:String){
    console.log(message);
}

greet("John", showMessage);


//Example 2:

function sum1(a:number, b:number, dispResult:(result:number) => void){
    let result = a+b;
    dispResult(result);
}

//callback function
function displayResult(result:number): void{
    console.log(result);
}


sum1(10, 20, displayResult);