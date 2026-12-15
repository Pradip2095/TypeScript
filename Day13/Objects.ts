//Objects:
/*
- Objects contains properties & behaviour.
- Object contains variables & methods.
- Object is collection of key & value pairs.
*/

//Different ways to create an object
//1. Using 'object' type - Directly define the values for variable (JS/TS)
//2. Inline type 'object' - We also define the datatype of the keys (TS)
//3. Using the aliases (JS/TS)
//4. Using the class (JS ES16/ TS)


//1.  Using 'object' type: Directly define the values to variable

let employee = {
    name: "John",
    age: 30,
    salary: 30000,
    job: "Engineer",
    getDetails(): string {
        //console.log(`${this.name} is a ${this.job} earning ${this.salary}`);
        return `${this.name} is a ${this.job} earning ${this.salary}`;
    }
};

console.log(typeof employee);//object

//accessing object - approach-1 (Using dot(.) notation)
console.log(employee.name, employee.salary, employee.job);
console.log("Object using dot notataion: ", employee.getDetails());

//accessing object - approach-2 (Using bracket[] notation)
console.log(employee["name"], employee["salary"], employee["job"]);
console.log("Object using bracket notataion: ", employee["getDetails"]());

//Modify the value:
employee.job = "Manager";
console.log("Modified job is : ", employee.job);

//==========================================================================

//2. Inline type object: we also define thr dataype of the keys(TS)

let student: {
    name: string,
    age: number,
    grade: string,
    getSummary: () => string
} =
{
    name: "Scott",
    age: 15,
    grade: 'A',
    getSummary: function () {
        return `${this.name} is ${this.age} years old and scored grade ${this.grade}`;

    }
}
console.log(student.getSummary());

//problem with inline type object: need to repeat structure for every object

let student1: {
    name: string,
    age: number,
    grade: string,
    getSummary: () => string
} =
{
    name: "James",
    age: 16,
    grade: 'B',
    getSummary: function () {
        return `${this.name} is ${this.age} years old and scored grade ${this.grade}`;

    }
}
console.log(student1.getSummary());


//==========================================================================

//3. Using Type  aliases(TS): allows creating a new name for existing type.

type product = {
    name: string,
    price: number,
    getInfo: () => string
};

let book1: product =
{
    name: "Learn Java",
    price: 300,
    getInfo: function () {
        return `${this.name} costs ${this.price}`;
    }
}

let book2: product =
{
    name: "Learn Python",
    price: 500,
    getInfo: function () {
        return `${this.name} costs ${this.price}`;
    }
}

let book3: product =
{
    name: "Learn JS",
    price: 700,
    getInfo: function () {
        return `${this.name} costs ${this.price}`;
    }
}

console.log(book1.getInfo())
console.log(book2.getInfo())
console.log(book3.getInfo())

//Example 2: Intersection Type

type Person =
    {
        name: string,
        age: number
    }

type Contact =
    {
        email: string,
        phone: number
    }

type Candidate = Person & Contact & { getDetails: () => string }

let cand: Candidate =
{
    name: "Scott",
    age: 45,
    email: "xyz@gmail.com",
    phone: 22222222,
    getDetails: function () {
        return `${this.name}  ${this.age} ${this.email}  ${this.phone}`;
    }

}
console.log(cand.getDetails());


//==========================================================================

//4. Using the classes (JS ES16/ TS): Mostly use this type of Object

class person {

    ssn: string;
    firstName: string;
    lastName: string;


    constructor(ssn: string, firstName: string, lastName: string) {
        this.ssn = ssn;
        this.firstName = firstName;
        this.lastName = lastName;
    }

    getFullName(): string {
        return `${this.firstName} ${this.lastName}`;
    }

    getDetails(): string {
        return `SSN: ${this.ssn} , Name: ${this.getFullName()}`;
    }

}


//Object Creation: 
    let person1 = new person("121212", "Matt", "Henry");
    console.log(person1.getDetails());

    let person2 = new person("515151", "David", "Warner");
    console.log(person2.getDetails());

    let person3 = new person("99999", "Sachin", "Dravid");
    console.log(person3.getDetails());