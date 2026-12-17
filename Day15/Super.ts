class Parent{

    num:number=10;

    constructor(){
        console.log("This is the parent class constructor...");
    }

    display(){
        console.log("This is display() method from parent class...");
    }
}

class Child extends Parent{

    num:number=10;

    constructor(){
        super();
        console.log("This is the child class constructor...");
    }

    show(){
        console.log("This is show() method from child class...");
    }

    display(){
        console.log("This is display() method from child class...");
    }
}


//Object of child class

let child = new Child();
child.show();
child.display();
