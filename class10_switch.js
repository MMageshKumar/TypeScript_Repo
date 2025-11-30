"use strict";
// Switch
Object.defineProperty(exports, "__esModule", { value: true });
var day = "monday";
switch (day.toLowerCase()) {
    case "monday":
        console.log("monday");
        break;
    case "tuesday":
        console.log("tuesday");
        break;
    default:
        console.log("No need");
        break;
}
;
var Env;
(function (Env) {
    Env["test"] = "TST";
    Env["Stage"] = "STG";
    Env["Shore"] = "AWS";
    Env["Ship"] = "Lap remote";
})(Env || (Env = {}));
var currentEnv = Env.Stage;
switch (currentEnv.toString()) {
    case Env.test:
        console.log("TST");
        break;
    case Env.Stage:
        console.log("STG");
        break;
    case Env.Shore:
        console.log("AWS");
        break;
    case Env.Ship:
        console.log("Lap remote");
        break;
}
