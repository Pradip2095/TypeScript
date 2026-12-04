/*
*  typs of Operators in TypeScript
*  1. Arithmetic Operators
*  2. Assignment Operators
*  3. Relational / Comparison Operators
*  4. Logical Operators
*  
*/

// 1. Arithmetic Operators
let a: number = 10, b: number = 20;

console.log("************ Arithmetic Operators ************");
console.log(a+b); // 30
console.log(b-a); // 10
console.log(a*b); // 200
console.log(b/a); // 2 
console.log(b%a); // 0
console.log(a**b); // 2000


//2. Assignment Operators
console.log("************ Assignment Operators ************");

//Reassign values
a=10, b=5;
console.log(a=a+b); // 15

console.log(a+=b); // 20
console.log(a-=b); // 15
console.log(a*=b); // 75
console.log(a/=b); // 15
console.log(a%=b); // 0



//3. Relational / Comparison Operators
console.log("************ Relational / Comparison Operators ************");
//returns boolean value - true/false
// >, <, >=, <=, ==, !=, ===(strict equality), !==

let p=10, q=5;
console.log(p>q); //true
console.log(p<q); //false
console.log(p>=q); //true
console.log(p<=q); //false
console.log(p==q); //false
console.log(p!=q); //true

//Difference between == and ===
console.log("************ Difference between == and === ************");
let numb1:any = 10; // Number type
let numb2:any = "10"; // String type
console.log(numb1==numb2); // true
console.log(numb1===numb2); // false


// 4. Logical Operators
console.log("************ Logical Operators ************");
//returns boolean value - true/false
// &&, ||, !

let b1:boolean = true;
let b2: boolean = false;
console.log(b1&&b2); // false
console.log(b1||b2); // true
console.log(!b1); // false
console.log(!b2); // true

//Combination of Relational and Logical Operators
console.log("************ Combination of Relational and Logical Operators ************");
let x=10, y=20, z=30;
console.log(x<y && y<z); // true
console.log(x<y || y>z); // true
