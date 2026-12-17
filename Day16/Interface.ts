
// Syantx
/*
interface InterfaceName
{
    properties
    abstract methods
}

*/


//Exapmle 1: basic interface
interface Person {
    name: string;
    age: number;
}

let student: Person = {
    name: "John",
    age: 30
}


console.log(student.name);
console.log(student.age);
console.log(student);


//Example:2 Optional Properties (?)
interface Employee {
    eid: number;
    ename: string;
    edepartment?: string;  //optional property
}

let emp: Employee = {
    eid: 101,
    ename: "Smith"
}

console.log(emp.eid, emp.ename, emp.edepartment);

let emp1: Employee = {
    eid: 101,
    ename: "Smith",
    edepartment: "accounts"
}
console.log(emp1.eid, emp1.ename, emp1.edepartment);



//Example 3: Readonly properties(prevent modification) & function type
interface Book {
    title: string,
    readonly isbn: string,
    display(): void;   //abstract method
}

let b1: Book = {
    title: "Learn Playwright",
    isbn: "123-ABC",

    display() {
        console.log(b1.isbn, b1.title);
    }
}

console.log(b1.title); // Learn Playwright
console.log(b1.isbn); // 123-ABC
b1.display();


//Example 4: Extending Interfaces (Inheritance is applicable)
/*interface Animal {
    name: string;
}

interface Dog extends Animal {
    color: string;
}

let mydog: Dog = {
    name: "Buddy",
    color: "Black"
}

console.log(mydog.name, mydog.color); //Buddy Black*/


//Example 5: - Class can extends another class
//- Interface can extends another interface.

interface Animal {

    name: string;
    sound(): void;
}

class Dog implements Animal {
    name: string;
    constructor(name: string) {
        this.name = name;
    }

    sound(){
        console.log("bark....");
    }
}

let pet = new Dog("Tommy");
console.log(pet.name);
pet.sound();