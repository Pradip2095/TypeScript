//Tupels in Typescript

//Exampple 1: Tuple with 2 values

let person: [string, number] = ["John", 101];
console.log(person[0]);
console.log(person[1]);


//Exampple 2: Tuple with multiple values
let user:[number, string, boolean, number, string] = [101, "John", true, 102, "Smith"];
console.log(user);


//Exampple 3: Iterating over a Tuple using traditional for loop
console.log("Uisng traditional for loop......");
for(let i=0; i<user.length; i++){
    console.log(user[i]);
}


//Example 4: Iterating using 'for...in' loop

console.log("Using 'for...in' loop......");
for(let i in user){
    console.log(user[i]);
}


//Example 5: Iterating using 'for...of' loop

console.log("Using 'for...of' loop......");
for(let value of user){
    console.log(value);
}


//Example 6: Tupple Array
console.log("Tuple Array.......");
let students:[string, number][] = [["John", 101], ["Smith", 102], ["Peter", 103]];

console.log(students.length);
console.log(students[0]);

let tp = students[0];
console.log(tp[0]);
console.log(tp[1]);