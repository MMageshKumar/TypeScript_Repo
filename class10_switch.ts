// Switch

let day: string = "monday";

switch(day.toLowerCase()){

    case "monday":
        console.log("monday");
    break;

    case "tuesday":
        console.log("tuesday");
    break;

    default :
    console.log("No need")
    break;
};


enum Env{
    test = "TST",
    Stage = "STG",
    Shore = "AWS",
    Ship = "Lap remote"
}

let currentEnv: String = Env.Stage;

switch (currentEnv.toString()){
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

export{}