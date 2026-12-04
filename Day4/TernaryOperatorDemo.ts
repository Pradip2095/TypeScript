// Ternary operator

// ?:
// expression ? result1: result2;  (Syntax of ternary operator)

//Example 1:
let k: number = 100, l: number = 200;
let result1 = (k>l) ? k: l; // if k>l is true then result = k else result = l
console.log(result1); // 200

//Example 2:

let personAge: number = 30;
let result2: String = (personAge>=18) ? "Adult": "Minor"; // if personAge>=18 is true then result = "Adult" else result = "Minor"
console.log(result2); // Adult

let percentage: number = 75;
let result3: String = (percentage<=60)? "Average": "Distinction"; // if percentage>=60 is true then result = "Pass" else result = "Fail"
console.log(result3); // Distinction