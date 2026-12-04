//Arrays In TypeScript

//Approach 1: Using literal

let names: string[] = [];
names[0] = "John"
names[1] = "Smith"
names[2] = "Peter"
names[3] = "Scott"

console.log(names.length);
console.log(names); // Smith

//In this way we can declare and Initialize array
let namess: string[] = ["John", "Smith", "Peter", "Scott"]
console.log(namess[1]);


//Approach 2: Using the generic Array<T> type

//String Type Array
let empNames: Array<string> = ["John", "Smith", "Peter", "Scott"];

//Number type Array
let empIds: Array<number> = [101, 102, 103, 104];

//Union type Array
let data: Array<string | number> = ["John", 101, "Smith", 102];

//Mixed type Array
let mixedData: Array<any> = ["John", 101, true, null];

console.log(empNames);
console.log(empNames[1]);


//Example 1: Iterating over an array using traditional for loop

console.log("Employee Names......");
for (let i = 0; i < empNames.length; i++) {
    console.log(empNames[i]);
}

//Example 2: Iterating using 'for...in' loop

console.log("Employee Id's");
for (let i in empIds) {
    console.log(empIds[i]);
}


//Example 3: Iterating using 'for...of' loop

console.log("Mixed data.....");
for (let value of mixedData) {
    console.log(value);
}


//Example 4: Passing an Array to the function

console.log("Passing array to the function");

let arr: number[] = [10, 20, 30, 40];

function search(elem: number, arr: number[]): boolean {

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === elem) {
            return true;
        }
    }
    return false;
}

console.log(search(20, arr));
console.log(search(100, arr));



//Example 5: A function takes an array and returns an array
console.log("******************************");

function capitalizeWords(arr: string[]): string[] {
    let result: string[] = [];
    
    for (let i = 0; i < arr.length; i++) {

        result[i] = arr[i].toUpperCase();
    }

    return result;
}

let words:string[] = ["john", "smith", "peter"]; 
console.log(capitalizeWords(words));