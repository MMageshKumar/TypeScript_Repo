// Functions: Normal funcitons and Ananymous fuctions

//1. Normal funcitons

//a. simple funciton
function venice(): void{
console.log("Venice");
};
venice();

//b. parameterized functions
function add(a:number, b:number):void{
console.log(a+b);
}
add(10,20);

//c. parameterized return type functions
function addAgain(a:number, b:number):number{
    return a+b;
}
console.log(addAgain(10,20));

//d. Storing the return type functions
function multiple(a:number,b:number):number{
    return a*b;
}
let useMultiple = multiple(10,20);
console.log(useMultiple);

//2. Ananymous fuctions : These functions are doesnt have names, we can call using storing variable only.

let result = function(a:number, b:number):number{
    let c=a+b;
    return c;
}
console.log(result(10,20));

export{}
