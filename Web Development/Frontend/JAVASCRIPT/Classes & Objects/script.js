// basics
const obj = {
    fullName: "Sairaj",
    marks: 98.22,
    printMarks: function () {
        console.log("Marks are: ", this.marks);
    },
};


// prototype

const employee = {
    calcTax(){
        console.log("tax is 10%");      
    },
}

const john= {
    salary: 500000,
}

john.__proto__=employee;


// classes
class vehicle{
    constructor(brand){
        console.log("entered parent class");
        this.brand =brand;
    }
    start(){
        console.log("start");
        
    }
    stop(){
        console.log("stop");
        
    }
}
class car extends vehicle{

    constructor(){
        console.log("entered child class");
        super(); // to invoke constuctor of parent class
        console.log("exited child class");
    }
    start(){
        console.log("started");
    }
}

let fortuner= new car("fortuner");
console.log(fortuner);
let lexus= new car("lexus");
console.log(lexus);