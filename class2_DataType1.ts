// Class 1 is theory

// Class 2: Statically Type, Inference and Annotation language.

// Statically Type language example:
let city: String = "Chennai";
city = "US";

let pincode: number = 600045;
pincode = 768;

let isPermanent: boolean = false;
isPermanent = true;

let lunchDish: null = null;

let bonusAmount : undefined = undefined;

let need : any = "need more";
need = 678;
need = true;

function message(): void {
    console.log("hello");
}

function messageStr(): String {
    return "hello";
}

function manyMessage(): number {
    return 768;
}

// Type Inference language example:
let haveDrink = "Milk"; 
haveDrink = "Water"; // it will auto consider as a String

function messageStr2(){
    return "hello";
}

//Annotation language example:

function calculation (a:number , b:number): number{
    return a+b;
}

export {};
