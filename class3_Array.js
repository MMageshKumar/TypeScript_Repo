"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var cars = ["Maruthi", "VW", "BMW"];
var price = [120, 140, 10];
var type = ["ClassicLook", 120, 140, 10, "whiteBase"];
type.push(123);
// Using Generics
var cars2 = ["Maruthi", "VW", "BMW"];
var price2 = [120, 140, 10, true];
// Inder based loop:
for (var i = 0; i < type.length; i++) {
    console.log(type[i]);
}
;
// for in loop:
for (var t in type) {
    console.log(t + " " + type[t]);
}
;
