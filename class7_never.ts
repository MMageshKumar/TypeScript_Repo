// any | void | never

// any we already know, we can assign any of the data type inside the 'any data type'

// void - It means we cant take retun type, but we can assign a 'undefined' data type.
let past:  void = undefined;

// never: we are not able to assign any data type or return value. Basically used for error handling area

function setError(newError: String): never{
    console.log("Throw");
    throw Error;
}

setError("Something");

export{
};