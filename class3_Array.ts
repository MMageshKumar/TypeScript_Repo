let cars: string[] = ["Maruthi", "VW", "BMW"];
let price: number[] = [120, 140, 10];
let type: (string | number)[] = ["ClassicLook",120, 140, 10, "whiteBase"];
type.push(123)

// Using Generics
let cars2: Array<string> = ["Maruthi", "VW", "BMW"];
let price2: Array<number | boolean> = [120, 140, 10, true];

// Inder based loop:
for (let i=0; i<type.length; i++){
    console.log(type[i]);
};

// for in loop:
for (let t in type){
    console.log(t +" "+ type[t])
};

export{};