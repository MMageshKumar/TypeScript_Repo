"use strict";
// Loops : is avoid the repeatation of tasks
// Intex based loop, for of loop, for in loop.
Object.defineProperty(exports, "__esModule", { value: true });
var books = ["PhycOfMoney", "Atomic Hapits", "Wings of Fire"];
// Index based for loop:
for (var i = 0; i <= books.length - 1; i++) {
    console.log(books[i]);
}
;
// for of loop:
for (var _i = 0, books_1 = books; _i < books_1.length; _i++) {
    var x = books_1[_i];
    console.log(x);
}
// for in loop:
for (var x in books) {
    console.log(x + " " + books[x]);
}
