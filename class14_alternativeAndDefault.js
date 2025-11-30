"use strict";
// Alternate parameter function and Default parameter function
Object.defineProperty(exports, "__esModule", { value: true });
//1. Alternate parameter funciton
function alternateSample(name, age) {
    return name + " " + age;
}
console.log(alternateSample("Mag"));
console.log(alternateSample("Mag", 21));
//2. Default parameter function : condition first parameter should not be a default parameter
function defaultSample(name, age) {
    if (age === void 0) { age = 30; }
    return name + " " + age;
}
console.log(defaultSample("Mag"));
console.log(defaultSample("Mag", 21));
