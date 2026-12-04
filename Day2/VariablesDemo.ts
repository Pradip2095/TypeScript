
//Keywords in TypeScript

/*1. var
2. let
3. const
*/


//var age = 20;
//console.log(age);

//Scope of variable
//1. Var - Allows inside function scope 
/*function varScope(){
    if(true){
    var message = "Hello World";
    console.log(message);
    }
    console.log(message); //This will work because var is function scoped
}*/

//1. Var - Allows inside function scope 
/*function blockScope();{

    if(true){
    let message = "Hello World";
    const greet = "Hello, TypeScript!";
    console.log(message);
    console.log(greet);
    }
//    console.log(message); // This will not work because let is block scoped
//    console.log(greet); // This will not work because const is block scoped
}*/


//2. Declaration / value assignment
//var - var can be declared without initialization
/*var x;
console.log(x); //undefined
x=30; // initialization
console.log(x); //30


//let - let can be declared without initialization
let y;
console.log(y); //undefined
y=40; // initialization
console.log(y); //40


//const - const must be declared with initialization
//const z;
//console.log(z); // This will give an error because const must be initialized    

const z = 50;
console.log(z); //50



//3. Re-declaration / Re-assignment
//var - var can be re-declared and re-assigned
var a = 10;
var a = 20; // Re-declaration is allowed with var
a = 30; // Re-assignment is allowed with var
console.log(a); //30

//let - let can be re-assigned but cannot be re-declared
let b = 10;
//let b = 20; // This will give an error because let cannot be re-declared
b = 30; // Re-assignment is allowed with let
console.log(b); //30

//const - const cannot be re-declared or re-assigned
const c = 10;
//const c = 20; // This will give an error because const cannot be re-declared
//c = 30; // This will give an error because const cannot be re-assigned
console.log(c); //10



//4. Hoisting
//var - var is hoisted to the top of its scope and initialized with undefined
console.log(d); //undefined
var d = 10; 
console.log(d); //10

//let - let is hoisted to the top of its scope but not initialized
//console.log(e); // This will give an error because let is not initialized
let e = 20; 
console.log(e); //20

//const - const is hoisted to the top of its scope but not initialized
//console.log(f); // This will give an error because const is not initialized
const f = 30; 
console.log(f); //30*/