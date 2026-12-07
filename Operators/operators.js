//Q1 Area and Perimeter

const length = 6;
const width = 4;

// Calculate area
const area = length * width;

//Calculate perimeter
const perimeter = 2 * (length + width);

console.log("Area:", area, "m²");
console.log("Perimeter:", perimeter, "m");

//Q2 remainder(Arithematic operator)

const remainder = 17 % 5;
console.log(remainder);

//Q3 Assignment shortcut
let score = 0;

// Add 10
score +=10;
console.log(score);

// Double it
score *=2;
console.log(score);

// Remove 5
score -=5;
console.log(score);

// Add 1 
score++;
console.log(score);

//Q4 comparison operator
console.log(7 === "7");
console.log(7 == "7");
console.log("a" < "b");
console.log(10 > 9 > 8);

//Q5 
console.log(true && false);
console.log(true || false);
console.log(!true);
console.log(!(5 > 3));

//Q6 
let minutes = 100;

let hours = Math.floor(minutes / 60);
let remainingMinutes = minutes % 60;

console.log(hours + " h " + remainingMinutes + " min");

//Q7
let startingPrice = 1000;
let pricePerKm = 300;
let distance = 7;

let totalPrice = startingPrice + (pricePerKm * distance);

console.log(totalPrice + " RWF");

//Q8 logic operator
let age = 20;
let hasTicket = true;

console.log(age >= 18 && hasTicket);

//Q9 fahrenheit

let celsius = 30;

let fahrenheit = (((celsius * 9) / 5 )+ 32);

console.log(fahrenheit);

//Q10 Truth and Falys
console.log(Boolean(false));
console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean(null));
console.log(Boolean(undefined));

//Q11 Math.floor
let number = 472;

let units = number % 10;
let tens = Math.floor(number / 10) % 10;
let hundreds = Math.floor(number / 100);

let sum = units + tens + hundreds;

console.log(sum);

//Q12 
let year1 = 2024;
let year2 = 1900;
let year3 = 2000;

let leapYear1 = (
    (year1 % 4 === 0 && year1 % 100 !== 0) ||
    (year1 % 400 === 0)
);

let leapYear2 = (
    (year2 % 4 === 0 && year2 % 100 !== 0) ||
    (year2 % 400 === 0)
);

let leapYear3 = (
    (year3 % 4 === 0 && year3 % 100 !== 0) ||
    (year3 % 400 === 0)
);

console.log(2024, leapYear1);
console.log(1900, leapYear2);
console.log(2000, leapYear3);

// Restaurant Bill splitter
let bill = 24000;
let tipPercent = 10;
let people = 3;

// Calculate the tip
let tip = bill * tipPercent / 100;

// Calculate the total bill
let total = bill + tip;

// Calculate what each person pays
let eachPersonPays = total / people;

// Print the results
console.log("Bill: " + bill + " RWF");
console.log("Tip (10%): " + tip.toFixed(0) + " RWF");
console.log("Total: " + total.toFixed(0) + " RWF");
console.log("Each of " + people + " pays: "
     + eachPersonPays.toFixed(0) + " RWF");

// loan eligibility check

// PERSON 1
let age1 = 25;
let income1 = 200000;
let hasUnpaidLoan1 = false;
let hasGuarantor1 = false;

let canGetLoan1 = (
    (age1 >= 21 && age1 <= 60) &&
    (income1 >= 150000) &&
    (!hasUnpaidLoan1 || hasGuarantor1)
);

console.log("Person 1:", canGetLoan1);


// PERSON 2
let age2 = 19;
let income2 = 200000;
let hasUnpaidLoan2 = false;
let hasGuarantor2 = true;

let canGetLoan2 = (
    (age2 >= 21 && age2 <= 60) &&
    (income2 >= 150000) &&
    (!hasUnpaidLoan2 || hasGuarantor2)
);

console.log("Person 2:", canGetLoan2);


// PERSON 3
let age3 = 35;
let income3 = 120000;
let hasUnpaidLoan3 = false;
let hasGuarantor3 = true;

let canGetLoan3 = (
    (age3 >= 21 && age3 <= 60) &&
    (income3 >= 150000) &&
    (!hasUnpaidLoan3 || hasGuarantor3)
);

console.log("Person 3:", canGetLoan3);


// PERSON 4
let age4 = 45;
let income4 = 180000;
let hasUnpaidLoan4 = true;
let hasGuarantor4 = true;

let canGetLoan4 = (
    (age4 >= 21 && age4 <= 60) &&
    (income4 >= 150000) &&
    (!hasUnpaidLoan4 || hasGuarantor4)
);

console.log("Person 4:", canGetLoan4);