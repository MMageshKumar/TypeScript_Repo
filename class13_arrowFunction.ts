// Arrow funcitons: these funcions should not have names

//non used arrow function
()=>{
    console.log("should not print")
}

// simple arrow function
let info = (): void=>{
    console.log("Simple");
}
info();

// return type arrow function
let result = (a:number, b:number): number => {
    return a+b;
};
let ultraresult = result(10,20);
console.log(ultraresult);

// Class concept with constructor

class person{  // no "let" allowed here inside the class

    firstName : String;
    age: number;

    constructor(firstName: String, age: number){
        this.firstName =firstName;
        this. age = age;
    }

    display = () => console.log (this.firstName +" "+ this.age);

}

let p = new person ("Mag", 30);
p.display();

export{}