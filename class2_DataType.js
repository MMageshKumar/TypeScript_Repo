// Class 1 is theory
// Class 2: Statically Type, Inference and Annotation language.
// Statically Type language example:
var city = "Chennai";
city = "US";
var pincode = 600045;
pincode = 768;
var isPermanent = false;
isPermanent = true;
var lunchDish = null;
var bonusAmount = undefined;
var need = "need more";
need = 678;
need = true;
function message() {
    console.log("hello");
}
function messageStr() {
    return "hello";
}
function manyMessage() {
    return 768;
}
// Type Inference language example:
var haveDrink = "Milk";
haveDrink = "Water"; // it will auto consider as a String
function messageStr2() {
    return "hello";
}
//Annotation language example:
function calculation(a, b) {
    return a + b;
}
function calculation2(c, d) {
    return c + d;
}
