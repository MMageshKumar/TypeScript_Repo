// Type of Assertions (actually this is type casting in java)

let bikeName: any = "Pulsar";
let nameOftheBike = <String> bikeName;
console.log(nameOftheBike);

let carName: any = "Maruthi";
let nameOftheCar = carName as String;
console.log(nameOftheCar);

let isCar: any = false;
if (isCar as boolean){
    console.log("Not a boolean");
}

export{};