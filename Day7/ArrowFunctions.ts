//Arrow Functions / Lambda Functions

/*
Syntax:
let variable = (parameters)=>
{
//block of code
}

*/

//Example 1: Arrow function with no parameters

let dis_play = () => {
    console.log("Welcome to Lambda Functions");
}

dis_play();


//Example 2: Arrow functions with parametrs
console.log("******************************************");

let addition = (a: number, b: number) => {
    return a + b;
}

console.log(addition(10, 20));


//Example 3: Arrow functions with implicit returns when single line expression
console.log("******************************************");

let multiplication = (a: number, b: number) => a * b;
let subtraction = (a: number, b: number) => a - b;

console.log(multiplication(10, 20));
console.log(subtraction(100, 50));


//Exampe 4: Arrow function with optional parameters
console.log("******************************************");

let display_details = (id: number, name: string, mailId?: string) => {
    console.log("ID:", id);
    console.log("Name:", name);
    if (mailId !== undefined) {
        console.log("EMail:", mailId);
    }
}

display_details(1, "pratik", "pratik@gmail.com");
display_details(1, "pratik");



//Exampe 5: Arrow function with default parameters
console.log("******************************************");

let discount = (price: number, rate: number = 0.6): number => {
    return price * rate;
}

console.log(discount(100, 0.3)); //30
console.log(discount(100));      //60


//Exampe 5: Arrow function with Rest parameters multiple type
console.log("******************************************");

let display_size = (...elemnts:(number | string)[])=>{

    return elemnts.length;
}

console.log(display_size("john", 10, 5, "tann", 30)); //5
console.log(display_size(10, 20, 30, 40, 50, 60, 70)); //7
console.log(display_size("john","tann", "sant")); // 3