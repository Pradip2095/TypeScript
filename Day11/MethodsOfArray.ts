/* 
1. forEach()
2. map()
3. filter()
4. reduce()
5. some()
6. every()

*/

//1. forEach()  - Executes a function once for each array element
//              - It takes function as a parameter 
//              - Syntaxt: - array.forEach(function(currentValue, index, array){ })

//Currrnt Value: The current element being processed in the array 
//index(Optional): The index the current element being processed in the array
//array(Optional): The array of current element belongs to.


//Example 1: Get index of all the fruites alongs with value 
console.log("***************** forEach() ******************")
let fruite: string[] = ['apple', 'banana', 'orange', 'mango', 'kiwi']

//traditional way using for loop
console.log("traditional way using for loop.............")
for (let i = 0; i < fruite.length; i++) {
    console.log(fruite[i], i)
}

//Using Anonymos function:
console.log("Using forEach method with anonymos function.............")
fruite.forEach(function (fruite: string, index: number) {
    console.log(`${fruite} ${index}`)
})


//ExampleUsing Arrow function:
console.log("Using forEach method with Arrow function.............")
fruite.forEach((element, index) => console.log(element, index))



// 2. map(): 
/*
- Create a new array with the result of calling function on every element of an array.
- It takes function as a parameter.
- Returns the same number of elements that we have in original array.
- Syntax:- array.map(function(currentValue, index, array){ })
*/

//Example 1: Get square of all the numbers in an array.
console.log("***************** map() ******************")
let numberrs: number[] = [1, 2, 3, 4, 5]
let squareNumbers = numberrs.map((num) => {
    return num * num
})
console.log("Original Array : ", numberrs)
console.log("Square Number of Array : ", squareNumbers)

//Example 2: Get Double of all the numbers in an array.

let doubleNumbers = numberrs.map((number) => {
    return number * 2
})
console.log("Double Numbers of Array : ", doubleNumbers)


// 3. filter() - 
/*
- reate a new array with all the elements that pass/satisfy the function
- It takes function as parameter
- Return either same or fewer number of elements compared to original array
- Syntax: array.filter(function(currentValue, index, array){ })

*/

//Example 1: Get the only even numbers from an array
console.log("***************** filter() ******************")
let evenNumbers = numberrs.filter((number) => {
    return number % 2 == 0
})
console.log("Even Numbers : ", evenNumbers)

//OR

let evenNumbers2 = numberrs.filter((number) => number % 2 == 0)
console.log("Even Numbers : ", evenNumbers2)

let greaterNum = numberrs.filter((num) => num > 2)
console.log("Number Greater than 2:  ", greaterNum)


//4. reduce() 
/*
- Applies a function on every element of an array & returns a single value
- Syntax: array.reduce(function(accumulator, currentValue, index, array){ }) 

- accumulator - The accoumulte value of previous iteration 
- currentValue - The current element being processed.

*/

//Example 1 : Get the sum of all the elements in an array
console.log("***************** reduce() ******************")

let sumOfArray = numberrs.reduce((total, value) => {
    return (total + value)
})
console.log("Sum of all the elements of an array : ", sumOfArray)


//5. some()
/*
- Checks if any element satisfies the codition
- Returns true if at least one element passes the condition, else false
- Syntax: array.some(function(currentValue, index, array){ })
*/

//Example 1: Check array contains negative number
console.log("***************** some() ******************")

let isNegativeNumber = numberrs.some((value) => {
    return value < 0
})
console.log("Is negative value present in array : ", isNegativeNumber)

//Example 2: Check array contains positive number

let isPositiveNumber = numberrs.some((value) => {
    return value > 0
})
console.log("Is negative value present in array : ", isPositiveNumber)


//6. every()
/*
- Checks if all elements satisfy a condition
- Returns true if all elements pass the condition else false
- Syntax: array.every(function(currentValue, index, array){})

*/

//Example 1: Check All numbers are even from an arrau
console.log("***************** every() ******************")

let isAllEven = numberrs.every((value)=>{
return value%2===0
})
console.log("Is All Even Numbers in Array : ", isAllEven)

//Example 2: Check all numbers are positive
let isAllPostive = numberrs.every((value)=>{
return value>0
})
console.log("Is All Even Numbers in Array : ", isAllPostive)
