// Loops : is avoid the repeatation of tasks
// Intex based loop, for of loop, for in loop.

let books: string[] = ["PhycOfMoney", "Atomic Hapits", "Wings of Fire"];

// Index based for loop:
for (let i=0; i<=books.length-1; i++){
 console.log(books[i]);
};

// for of loop:
for (let x of books){
    console.log(x);
}

// for in loop:
for (let x in books){
    console.log(x +" "+ books[x]);
}

// while and Do while loop also present in TypeScript

export{}