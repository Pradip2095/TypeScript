
/*
1. Type/Data Type 
2. Annotations
3. Type Inference

Example: 
let age: number = 30; // age is of type number

Data-Type = number; // age is of type number
Annotation = : number; // Applying data type explicitly to a variable is called annotation
Type Inference = let age = 30; // TypeScript infers the type of age as number based on the assigned value

*/



/*
Data Types in TypeScript:

1. Premitive Data Types:
- number
- string
- boolean
- null
- undefined
- Any
- Union Type
- void


2. Non-Premitive Data Types:
- Array
- Class
- Function
- Tuple
- Interface
*/


/**
 * 
 * 1. premitive data types
 * 
 * a. number
 */

let age: number = 30; // age is of type number
let price = 25.5; // price is of type number
let big = 4234234234;

console.log("Age: ", age); // number
console.log("Price: ", price); // number
console.log("Big: ", big); // number


/**
 * b. string
 * 
 * i. SingleQuote = ' ';
 * ii. DoubleQuote = " ";
 * iii. Backtick = ` `;
 */

let firstName: string = "John"; // name is of type string
let lastName  = 'Kenely';
console.log("Hello", firstName, lastName); // string

let greeting:string = `Hello ${firstName} ${lastName}`;
console.log(greeting); // string


/***
 * 3. boolean
 * 
 * a. true
 * b. false
 */

let isStrudent: boolean = true; // isStudent is of type boolean
console.log("Is Student: ", isStrudent); // boolean 

let hasJob: boolean = false; // hasJob is of type boolean
console.log("Has Job: ", hasJob); // boolean


/**
 * NULL and UNDEFINED
 */

let isAssigned:null = null; // isAssigned is of type null
let isNotAssigned:undefined = undefined; // isNotAssigned is of type undefined

console.log("Is Assigned: ", isAssigned); // null
console.log("Is Not Assigned: ", isNotAssigned); // undefined


/**
 * ANY Type
 */

let value: any = "Welcome"; // value is of type any
console.log("Value: ", typeof (value)); // any

value= 25; // value is of type any
console.log("Value: ", typeof (value)); // any

value = true; // value is of type any
console.log("Value: ", typeof (value)); // any  

console.log("Value: ", value); // any


/**
 * Unnion Type
 */

let id: number | String | boolean; // id is of type number or string or boolean
id = "Hello World"; // id is of type string
console.log("ID: ", id); // string

id = 123456;
console.log("ID: ", id); // number

id = true;
console.log("ID: ", id); // boolean


/**
 * void Type
 */

function sum1(): void {
    console.log("Sum of two numbers is: ", 5 + 10); // void
}

function sum2(): number{
    return (5 + 10);
}


function sum3(x1:number, x2: number): number{

    return (x1 + x2);
}

let result = sum3(10, 20); // sum3 is of type number;
console.log("Result: ", result); // number