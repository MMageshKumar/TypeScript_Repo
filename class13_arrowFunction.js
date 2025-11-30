"use strict";
// Arrow funcitons: these funcions should not have names
Object.defineProperty(exports, "__esModule", { value: true });
//non used arrow function
(function () {
    console.log("should not print");
});
// simple arrow function
var info = function () {
    console.log("Simple");
};
info();
// return type arrow function
var result = function (a, b) {
    return a + b;
};
var ultraresult = result(10, 20);
console.log(ultraresult);
// Class concept with constructor
var person = /** @class */ (function () {
    function person(firstName, age) {
        var _this = this;
        this.display = function () { return console.log(_this.firstName + " " + _this.age); };
        this.firstName = firstName;
        this.age = age;
    }
    return person;
}());
var p = new person("Mag", 30);
p.display();
