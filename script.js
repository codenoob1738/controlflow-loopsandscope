// If-else Condition

let number = 0;
if (number > 0){
    console.log(number + " is a positive number");
} else if (number < 0){
    console.log(number + " is a negative number")
}else {
    console.log(number + " is neither a positive or negative number")
}


// Switch Statement

var day = 4;

switch (day) {
    case 1 :
        console.log("Today is Sunday");
        break;
    case 2 :
        console.log("Today is Monday");
        break;
    case 3 :
        console.log("Today is Tuesday")
        break;
    case 4 :
        console.log("Today is Wednesday");
        break;
    case 5 :
        console.log("Today is Thursday");
        break;
    case 6 :
        console.log("Today is Friday");
        break;
    case 7 :
        console.log("Today is Saturday");
}


// Loops (For, While, Do...While)

for (let x = 1; x <= 5; x++) {
    console.log(x);
}


let y = 1;

while (y <= 5) {
    console.log(y);
    y++;
}


let z = 1;

do {
    console.log(z); z++;
}while (z <=5);


// Control Flow with break and continue

for (var a = 1; a <= 10; a++) {
    if (a === 3) {
        break;
    }
    console.log(a);
}


for (var b = 1; b <= 10; b++) {
    if (b === 3) {
        continue;
    }
    console.log(b);
}


// Scope and Context

let fruitVar = "I'm a mango";

function foodTest() {
    let veggieVar = "I'm a carrot";

    console.log(fruitVar);
    console.log(veggieVar);
}

foodTest();


