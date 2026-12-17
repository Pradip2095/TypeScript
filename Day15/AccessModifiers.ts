/*class Person {

    public name: string;   //public property - acceessible anywhere
    protected age: number; //protected property - accessible only childclass and subclasses only.
    private ssn: number;   //private property - accessible only within the class

    constructor(name: string, age: number, ssn: number) {
        this.name = name;
        this.age = age;
        this.ssn = ssn;
    }

    displayInfo() {
        console.log("Name : ", this.name);
        console.log("Age : ", this.age);
        console.log("SSN : ", this.ssn);

    }

}

class Employees extends Person{

    private employeeId:number;
    constructor(name:string, age:number, ssn:number, employeeId:number){
        super(name, age, ssn);
        this.employeeId = employeeId;
    }

    showEmployeeDetails(){
        console.log(this.name); //public accessible
        console.log(this.age);  //protected accissible
        //console.log(this.ssn);  //Error:private property 
        console.log(this.employeeId); //private still it is accessed because it is declared inside same class
    }
}

//Uses
let employees = new Employees("John", 30, 101, 10);
employees.displayInfo();
employees.showEmployeeDetails();*/