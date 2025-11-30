"use strict";
// Enum; Enumeration
// It holds the set of constants
Object.defineProperty(exports, "__esModule", { value: true });
// 1. numeric
// 2. string
// 3. heterogeneous (means combination of numeric and string)
var Brower;
(function (Brower) {
    Brower[Brower["chrome"] = 0] = "chrome";
    Brower[Brower["firefox"] = 6] = "firefox";
    Brower[Brower["edge"] = 7] = "edge";
})(Brower || (Brower = {}));
console.log(Brower);
function workingInprogress() {
    console.log("Will ready soon");
    return "working on it";
}
;
var Env;
(function (Env) {
    Env["test"] = "AWS-TST";
    Env["dev"] = "UnderMaintanance";
    Env[Env["stage"] = 7] = "stage";
})(Env || (Env = {}));
;
console.log(Env);
