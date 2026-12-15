class Student {

    readonly studentId: number;
    name: string;
    email?: string;
    static schoolName: string = "Greenwood High";


    //Constructor:
    constructor(sid: number, sname: string, email?: string) {
        this.studentId = sid;
        this.name = sname;
        this.email = email;
    }

    //Method:
    displayInfo():void{
        console.log("Student ID: ", this.studentId);
        console.log("Student Name: ", this.name);
        if(this.email){
            console.log("Email: ", this.email);
        }else{
            console.log("Email not provided.");
        }
        console.log("School Name: ", Student.schoolName);
    }

    //Static Method
    static changeSchoolName(newName:string){
        Student.schoolName= newName;
    }

} 

//uses
let s1 = new Student(101, "John");
let s2 = new Student(102, "Bob", "bob@gmail.com");

//Display Student Info
s1.displayInfo();
s2.displayInfo();

//change the school name using static method
Student.changeSchoolName("Sunrise Academy");

//Display Student Info
console.log("Displaying student info after changing school name...");
s1.displayInfo();
s2.displayInfo();