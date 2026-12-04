//Anonymos Functions:
/*
-An anonymos function is a function that does not have a name insted 
it is assigned to a variable which acts as its name. 

-Syntax:
let variable = function(parameters)
{
 // block of code
}

-> vatiable();   // calling the function / invoke the function

*/

//Example 1: Anonymos function

let show = function () {
    console.log("Welcome to TypeScript");
}

show();  // calling the anonymos function



//Example 2: Anonymos function with parameters
console.log("******************************************");
let multiply = function (a: number, b: number): number {
    return a * b;
}

console.log(multiply(10, 20));


//Example 3: Anonymos function with Rest Parameters
console.log("******************************************");
let displaySize = function (...elements: (number | string)[]): number {
    return elements.length;
}

console.log("Size of function is: ", displaySize(10, 20, 30, "john", "scott")); // 5

//Example 4: Anonymos function with optinal Parameters
console.log("******************************************");
let displayAllDetails = function (id: number, name: string, mailId?: string): void {
    console.log("ID:", id);
    console.log("Name:", name);
    if (mailId !== undefined) {
        console.log("EMail:", mailId);
    }

}

displayAllDetails(10, "pradip", "pradip@gmail.com");
displayAllDetails(10, "pradip");


//Example 5: Anonymos function with default parameters

console.log("******************************************");
let discountRate = function(price: number, rate: number = 0.45): number {
    return price * rate;
}

console.log(discountRate(1000, 0.7));
console.log(discountRate(1000));
