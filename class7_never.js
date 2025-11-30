"use strict";
// any | void | never
Object.defineProperty(exports, "__esModule", { value: true });
// any we already know, we can assign any of the data type inside the 'any data type'
// void - It means we cant take retun type, but we can assign a 'undefined' data type.
var past = undefined;
// never: we are not able to assign any data type or return value. Basically used for error handling area
function setError(newError) {
    console.log("Throw");
    throw Error;
}
setError("Something");
