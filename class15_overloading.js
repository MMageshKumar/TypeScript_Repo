"use strict";
// Method overloading: Javascript methos over loading not possible, we can achive method overlodaing in typescript
Object.defineProperty(exports, "__esModule", { value: true });
//one implementation method needed
function add(a, b) {
    var c = a + b;
    return c;
}
var s1 = add(10, 20);
console.log(s1);
var s2 = add("Mag", "esh");
console.log(s2);
var s3 = add("Mag", 1);
console.log(s3);
