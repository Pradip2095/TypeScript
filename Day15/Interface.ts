class Car {

    name: string;
    colour: string;
    model: string;

    constructor(name: string, colour: string, model: string) {
        this.name = name;
        this.colour = colour;
        this.model = model
    }

    start() {
        console.log("Car started...");
    }

    stop() {
        console.log("Car stopped...");

    }

    displayInformation(){
        console.log(`Name: ${this.name}, Colour: ${this.colour}, Model: ${this.model}`);
    }

}

//Child Class : Honda
class Honda extends Car{

    year:number;

    constructor(name: string, colour: string, model: string, year:number){
        super(name, colour, model);
        this.year=year;
    }

    start(){
        console.log("Honda Started...");
    }

    yom(){
        console.log(`Name: ${this.name}, Colour: ${this.colour}, Model: ${this.model}, Year: ${this.year}`);
    }
}


//Child Class : Maruthi
class Maruthi extends Car{

    year:number;

    constructor(name: string, colour: string, model: string, year:number){
        super(name, colour, model);
        this.year=year;
    }

    start(){
        console.log("Maruthi Started...");
    }

    yom(){
        console.log(`Name: ${this.name}, Colour: ${this.colour}, Model: ${this.model}, Year: ${this.year}`);
    }
}


//Uses

//Honda Object

let honda = new Honda("Honda", "Red", "Honda City", 2024);
console.log(honda.name);
console.log(honda.colour);
console.log(honda.model);
console.log(honda.year);
honda.start(); // called child class method(override)
honda.stop();  // called parent class method
honda.displayInformation(); // 

//Maruthi Object
let maruthi = new Maruthi("Maruthi", "Blue", "Baleno", 2023);
maruthi.start();
maruthi.displayInformation();
maruthi.yom();
maruthi.stop();