// Enum; Enumeration
// It holds the set of constants

// 1. numeric
// 2. string
// 3. heterogeneous (means combination of numeric and string)

enum Brower{
    chrome, //0
    firefox = 6, //1
    edge, //2
}
console.log(Brower);

function workingInprogress(): string{
console.log("Will ready soon")
return "working on it";
};

enum Env{
    test = "AWS-TST",
    dev = "UnderMaintanance",
    stage = 7,
};
console.log(Env);

export{};

