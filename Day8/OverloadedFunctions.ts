//Overloded Functions

//1. write a signature of functions
//2. impplement a function
//3. calling function


function getInfo(id:number):string;
function getInfo(name:string):string 

function getInfo(param: number | string):string{
    if(typeof param === "number"){
        return `User id is ${param}`;
    }
    else{
        return `User name is ${param}`;
    }
}

console.log(getInfo("pradip"));
console.log(getInfo(10));



//Example 2 : Different number of parameters 

function add(a: number, b: number): number;
function add(a: number, b:number, c:number): number;

function add(a: number, b: number, c?:number):number{
    if(c!== undefined){
        return a+b+c;
    }

    return a+b;
}

console.log(add(10, 20));     //30
console.log(add(10, 20, 30)); //60



//Example 3: different return types
function processInput(input: string):string;
function processInput(input: number):number;
function processInput(input: string | number):string | number{

    if(typeof input==="string"){
        return input.toUpperCase();
    }
    else{
        return input * 2;
    }
}

console.log(processInput("Sylvia"));
console.log(processInput(10));