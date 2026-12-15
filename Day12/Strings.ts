//String:

//Declaration of String

let str1:string = 'This is string with single quaote'
let str2:string = "This is string with double quaote"
let str3:string = `This is string with back tik`
console.log(str1);
console.log(str2);
console.log(str3);


//String Methods

let str:string = "Hello, TypeScript!";

//1. length() - find the length of string
console.log("Length of string is: ", str.length); //18

//2. toUpperCase() and toLowerCase() :
console.log("Upper Case string: ", str.toUpperCase()); // HELLO, TYPESCRIPT!
console.log("Lower Case string: ", str.toLowerCase()); // hello, typescript!

//3. charAt(index) and indexOf(string)
console.log("Char at:", str.charAt(4)); // o
console.log("String Index" ,str.indexOf("Type"));  //7

//4. subString(starting index, ending index)
//Hello, TypeScript!
console.log("substring of string : ", str.substring(0, 5));//Hello


//5. includes() : Returns true or false(boolean)
console.log(str.includes("Hello"));//true
console.log(str.includes("!"));//true
console.log(str.includes("abc"));//false


//6. startWith() and endsWith()  : Returns boolean value
console.log("String startWith()", str.startsWith("Hello")); //true
console.log("String endsWith()", str.endsWith("!")); //true
console.log("String endsWith()", str.endsWith("abc"));   //false


//7. replace()
console.log("Original String: ", str);
console.log("Using Replace() :", str.replace("TypeScript", "World"));

//8. split()  : break the string into multiple parts base on delimeter, return an array
let words:string[] = str.split(" ");
console.log("After split: ", words);
console.log("Index 0 value: ", words[0]);
console.log("Index 1 value: ", words[1]);


//9. trim(), trimStart()m trimEnd()

let myString:string = "   Welcome to TypeScript   ";
console.log("Original String: ", myString);
console.log("Use of trim(): ", myString.trim());
console.log("Use of trimStart():", myString.trimStart());
console.log("Use of trimEnd():", myString.trimEnd());


//10. concat() : Joins the string
str1 = "welcome";
str2 = " to typescript";
str3 = " and javascript"

console.log("Concated string: ", str1.concat(str2));
console.log("Concated string: ", str1.concat(str2).concat(str3));
console.log("Concated string: ", "Welcome".concat(" to TypeScript"));


//Immutable string

str1 = "welcome";
let modifiedString = str.concat(" to typescript");
console.log(str1);


//Multiline string
let multiline:string = `welcome 
to typescript!`