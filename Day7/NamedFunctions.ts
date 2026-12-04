//1. Named Function
// A function that is declared with a name.

//Syntax
/*
function functionName(parameter)
{

    //block of code
}

functionName();  // calling the function / invoking function
*/


//Example 1: Named function with no parameters and no return type.
function display(): void {
    console.log("Welcome TypeScript");
}

display();  // calling function

//Example 2: Named finction with parameteres and return type
/*console.log("******************************************");
function add(a: number, b: number): number {
    return a + b;
}*/

console.log("Addition: ", add(2, 3)); //5


//Example 3: Named function with Rest Parameters
//Rest parametrers don't restrict the number of value that you can pass to a function
console.log("******************************************");

function addNumbers(...nums: number[]): void {
    let i;
    let sum: number = 0;
    for (i = 0; i < nums.length; i++) {
        sum = sum + nums[i];
    }
    //console.log("Sum of the numbers: " , sum);

}
//Calling function with different parameters
addNumbers(1, 2); //3
addNumbers(1, 2, 3); //6
addNumbers(10, 20, 30, 40, 50); //150


//Example 4: Named function with Rest Parameters multiple type

console.log("******************************************");
function findElements(...elements: (number | string)[]): number {
    return elements.length;
}

console.log(findElements(3, "john", 2, 1, "scott")); //5
console.log(findElements(10, 20, 30, 40, 50, 60, 70)); //7
console.log(findElements("john", "scott")); //2


//Example 5: Named function with optional parameter

console.log("******************************************");
function displayDetails(id: number, name: String, mailId?: string): void {
    console.log("ID:", id);
    console.log("Name:", name);
    if (mailId !== undefined) {
        console.log("EMail:", mailId);
    }

}

displayDetails(10, "john", "john@gmail.com");
displayDetails(10, "john"); //mailId is optional here


//Example 6: Named function with default parameters

console.log("******************************************");
function calculateDiscount(price: number, rate: number = 0.5): void {

    let discount: number = price * rate;
    console.log(discount);
}

calculateDiscount(1000, 0.3); //300
calculateDiscount(1000);      //500     -default parameter value 0.5 applied here
