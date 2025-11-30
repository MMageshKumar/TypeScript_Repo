// Union

let userID: (string | number);
userID = "Mannni";
userID = 11233;

function customer (customerID: String | number):any{
if( typeof (customerID === "String")){ // we need to give data type as inside the Double quotes
    console.log("String str")
};
};

customer("str");

export{};