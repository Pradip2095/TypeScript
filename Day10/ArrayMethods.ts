//Methods of Array

let numbers:number[] = [1,2,3,4,5];
let fruites:string[] = ["apple", "banana", "orange", "mango"];

console.log("Numbers Array: ", numbers);
console.log("Fruites Array: ", fruites);


//Length- attribute (not a method)
console.log("Size of Numbers: ", numbers.length);
console.log("Size of Fruites: ", fruites.length);

console.log("******************************************");

//1. push() - Adds single/multiple elements to the end of the array
//Syntax: array.push(element1,....,elementN)

//Example:
numbers.push(6, 7);
console.log("After push() : ", numbers);


//2. pop() - Removes the lastelement from an array
//Syntax: array.pop()
console.log("******************************************");
//Example:
let removedFruite = fruites.pop();
console.log("After pop() : ", fruites); //["apple", "banana", "orange"]
console.log("Removed Fruite is : ", removedFruite);// mango


//3. shift() - Removes the first element from an array
// Syntax: array.shift()
console.log("******************************************");
let firstNumber = numbers.shift();
console.log("After shift() : ", numbers);
console.log("Fisrt Number: ", firstNumber);

//4. unshift() - Adds single/multiple elements to the beginning of an array
//Syntax: array.upshift(element1,...,elementN)
console.log("******************************************");
fruites.unshift('kiwi', 'pear');
console.log("After unshift() : ", fruites);


//5.concat() - Combined two or more arrays 
//Syntax:  array.concat(arr1,...,arrN)
console.log("******************************************");

//Example 1: 
let tempArray:number[] = [];
let demo = tempArray.concat([8, 9], [10])
console.log("Concat Array Demo : ", demo);

//Example 2:
let concatenatedArray = numbers.concat([8, 9], [10])
console.log("Concatenenated Array : ", concatenatedArray);


//6. slice() - Extract the section of an array
//-starting index start from zero
//-Ending Index will be exclussive. e.g.-If 3 is ending index it will be consider 2 (3-1)=2
//Syntax : array.slice(start, end)
console.log("******************************************");
let extractedArray = fruites.slice(1,3);
console.log("After slice() : ", extractedArray);//['pear', 'apple']


//7. splice() - Adds/removes elements from an array (from everywhere)
//Syntax: array.splice(start,deleteCount,item1,...,itemN)
console.log("******************************************");
//Example 1:
let removedElements = fruites.splice(1,2);
console.log("After splice(1,2) : ", fruites);
console.log("Removed Elements: ", removedElements);

console.log("******************************************");
//Example 2: not removed but added
fruites.splice(1, 0, 'pineapple', 'grapes');
console.log("After splice(1,0,'pineapple','grapes') : ", fruites);

console.log("******************************************");
//example 3: Both removed and add
fruites.splice(1,2,'mango','cherry');
console.log("After splice(1,2,'mango','cherry') : ", fruites);


//8. indexOf() - find the index of an element if element not found then return -1
//Syntax: array.indexOf(element)
console.log("******************************************");
//Example 1:
let indexOfBanana = fruites.indexOf('banana'); //3
console.log("Index of Banana  : ", indexOfBanana);

//Example 2:
let indexOfPapaya = fruites.indexOf('papaya'); //3
console.log("Index of Papaya  : ", indexOfPapaya);

//Example 1:
indexOfBanana = fruites.indexOf('banana', 2); //3
console.log("Index of Banana  : ", indexOfBanana);


//9. includes() - Check if an element exist. return true/false
//Syntax: array.includes(searchElement, fromIndex)
console.log("******************************************");

let isNumberExist = numbers.includes(2);
console.log("is Number Present? : ", isNumberExist);

let isAppleExist = fruites.includes('apple');
console.log("is Apple Present? : ", isAppleExist);


//10. toString() - Convert array to string
//Syntax : array.toString()
console.log("******************************************");
console.log("Numers Array List : ", numbers)

//Example 1:
let numberToString = numbers.toString();
console.log("After toString() : ", numberToString);

//Example 2:
let myArray:string[]=['w','e','l','c','o','m','e'];
console.log("my Array toString() : ", myArray);            //['w','e','l','c','o','m','e']
console.log("my Array toString() : ", myArray.toString()); // w,e,l,c,o,m,e