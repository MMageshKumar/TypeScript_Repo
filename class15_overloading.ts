// Method overloading: Javascript methos over loading not possible, we can achive method overlodaing in typescript

//condition: Number of parameters should be same

//Proto type of funcitions
function add(a:number, b:number):number;
function add(a:string, b:string):string;
function add(a:string, b:number):any;

//one implementation method needed
function add(a:any, b:any):any{
    let c=a+b;
    return c;
}

let s1 = add (10,20);
console.log(s1);

let s2 = add ("Mag","esh");
console.log(s2);

let s3 = add ("Mag", 1);
console.log(s3);

export{}