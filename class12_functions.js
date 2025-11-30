// Functions: Normal funcitons and Ananymous fuctions
//1. Normal funcitons
//a. simple funciton
function venice() {
    console.log("Venice");
}
;
venice();
//b. parameterized functions
function add(a, b) {
    console.log(a + b);
}
add(10, 20);
//c. parameterized return type functions
function addAgain(a, b) {
    return a + b;
}
console.log(addAgain(10, 20));
//d. Storing the return type functions
function multiple(a, b) {
    return a * b;
}
var useMultiple = multiple(10, 20);
console.log(useMultiple);
//2. Ananymous fuctions : These functions are doesnt have names, we can call using storing variable only.
var result = function (a, b) {
    var c = a + b;
    return c;
};
console.log(result(10, 20));
