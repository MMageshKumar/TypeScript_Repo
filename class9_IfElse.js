"use strict";
// If else and Ternary operators
Object.defineProperty(exports, "__esModule", { value: true });
// If Else
var a = 10;
var b = 10;
if (a < b) {
    console.log(a + " is the smallNumber");
}
else if (a > b) {
    console.log(b + " is the smallNumber");
}
else if (a == b) {
    console.log("a and b both are same values");
}
;
// Ternary Operator
a < b ? console.log(a + " is the smallNumber") : a > b ? console.log(b + " is the smallNumber") : console.log("a and b both are same values");
