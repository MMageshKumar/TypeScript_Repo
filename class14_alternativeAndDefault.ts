// Alternate parameter function and Default parameter function

//1. Alternate parameter funciton
function alternateSample (name: string, age ?: number): string{
    return name +" "+ age;
}
console.log(alternateSample("Mag"));
console.log(alternateSample("Mag", 21));

//2. Default parameter function : condition first parameter should not be a default parameter
function defaultSample (name: string, age : number = 30): string{
    return name +" "+ age;
}
console.log(defaultSample("Mag"));
console.log(defaultSample("Mag", 21));

export{}