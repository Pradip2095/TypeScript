//1. if condition

/*if(condition){
//statements;
}*/

console.log("---------------------------------------");
//Example 1: 
let agee: number = 30;
if (agee >= 18) {
    console.log("Eliogible for voting");
}



//2. if-else condition

/*
if(consition)
{
statements;
}

else
{
statements;
}*/

console.log("---------------------------------------");
//Example 2: print the even and odd numbers from 1 to 10
let numm: number = 10;
if (numm % 2 == 0) {
    console.log(`${numm} is the even number`);
}
else {
    console.log(`${numm} is the odd number`);
}


//3. nested if-else condition
/*
if(condition)
{
statements;
}
else if(condition)
{
statements;
}
else
{
statements;
}

*/

//Example 3: select the the browser
console.log("---------------------------------------");
let browser: String = "Chrome";

if (browser == "Chrome") {
    console.log("browser is chrome");
}
else if (browser == "Firefox") {
    console.log("browser is firefox");
}
else if (browser == "Edge") {
    console.log("browser is edge");
}
else {
    console.log("browser is not  found");
}


//4. switch case condition
/*
switch(expression)
{
case 1:
    break;

    case 1:
    break;

case 1:
    break;

    default:
}
*/

//Example 4: select day
console.log("---------------------------------------");
let daays: number = 16;

switch (daays) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednsday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default: console.log("Week not match");
}

//Example 5: expression
console.log("---------------------------------------");
let tt: number = 10, hh: number = 2;
switch (tt / hh) {
    case 0:
        console.log("number is zero");
        break;
    case 5:
        console.log("number is five");
        break;
    case 10:
        console.log("number is ten");
        break;

    default: console.log("no matching result");
}

//Lab Assignments

//1. Check if a character is uppercase
console.log("---------------------------------------");
let char: String = 'P';
if (char == 'p') {
    console.log(`${char} is Uppercase`);
}

//2. check if number is multiple of 10
console.log("---------------------------------------");
let nn: number = 100;
if (nn % 10 == 0) {
    console.log(`${nn} is multiple of 10`);
}

//3. check if a person is a teenager(age between 13 and 19)
console.log("---------------------------------------");
let personAage: number = 12
if (personAage >= 13 && personAage <= 19) {
    console.log(`${personAage} person is teenager`);
}
else if (personAage >= 0 && personAage < 13) {
    console.log(`${personAage} persone is child`);
}
else {
    console.log(`${personAage} person is adult`);
}

//4. compare two numbers and pring larger one
/*console.log("---------------------------------------");
let nnn: number = 30, mmm: number = 10;

if (nnn > mmm) {
    console.log(`${nnn} is larger number`);
}cls
else if (mmm > nnn) {
    console.log(`${mmm} is larger number`);
} else {
    console.log(`${nnn} ${mmm} both number are same`);
}*/

//5. check if number is positive negative or zero
/*console.log("---------------------------------------");
let nnn: number = 0;
if(nnn>0){
console.log(`${nnn} is positive`);
}
else if(nnn<0){
console.log(`${nnn} is negative`);
}else{
    console.log(`${nnn} is zero`);
}*/



//6. check person if eligible for a sernior citizen discount(age>=60)
/*console.log("---------------------------------------");
let nnn: number = 60;
if(nnn>=60){
    console.log(`person age is ${nnn} eligible for senior citizen discoount`);

}else{
    console.log(`person age is ${nnn} not eligible for senior citizen discoount`);
}*/


// Nested if else

//7. check if number is positive and even

console.log("---------------------------------------");
let nnn: number = -10;

if (nnn > 0 && nnn % 2 == 0) {
    console.log("number is positive");
}
else {
    console.log("number is nor positive nor even");
}


// switch case
console.log("---------------------------------------");
let month: number = 13;
switch (month) {
    case 1:
        console.log("January");
        break;

    case 2:
        console.log("February");
        break;

    case 3:
        console.log("March");
        break;

    case 4:
        console.log("April");
        break;

    case 5:
        console.log("May");
        break;

    case 6:
        console.log("June");
        break;

    case 7:
        console.log("July");
        break;

    case 8:
        console.log("August");
        break;

    case 9:
        console.log("Septeber");
        break;

    case 10:
        console.log("October");
        break;

    case 11:
        console.log("November");
        break;

    case 12:
        console.log("December");
        break;
    
        default: console.log("Invalid Month.");
}