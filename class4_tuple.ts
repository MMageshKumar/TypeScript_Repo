// Tuple

let carType: [string , number] = ["Audi", 421];
console.log(carType);

let person: [string , number, boolean] = ["Man", 421, true];
console.log(person[0]);
console.log(person,0);

// we cannot assign value when initiation, but we can push to add.
person.push("Ram");
console.log(person);

//Multi array or map style

let group: [string, number][] = [["Audi", 421], ["BMW", 421], ["VW", 421]]
console.log(group);

export{};