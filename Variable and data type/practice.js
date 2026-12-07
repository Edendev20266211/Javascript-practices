//warm-up Q1
//const country = 'Rwanda';
//let myName = "Eden";
//let age = 20;
//let student = true

//display Q1,Q2

//console.log(`My name is ${myName} from ${country}`);
//console.log(typeof 'Rwanda')
//console.log(typeof "Eden");
//console.log(typeof 20);
//console.log(typeof true);

//Q3 Error
//const school = 'Sixcode';
//school = 'ULK';
//console.log(school);

// Q4:myName,_total and $price

//Q5 template literal
//console.log(`My name is ${myName} i am ${age} years old and i live in ${country}.`);

// BUILD Q6
let bread = 500;
let quantity = 4;
let multiply = (bread * quantity)
console.log("Breads cost",multiply,'RWF') 

// Q7 Swap variables
let a = "tea";
let b = "coffee";
 let temp = a;
 a = b;
 b = temp;
 console.log(a);
 console.log(b);

 //Q8
 const input = "1500";
 let result = Number(input) + 500;
 console.log(result);

 //Q9 undefined and Null
 let practice;
 console.log(practice);
practice = null;
console.log(practice);
//undefined means a variable has no value assigned yet,
//while null means we intentionally set its value to nothing.

//Q10
console.log("5" + 5);
console.log("5" - 2);
console.log("5" * "2");
console.log(true + 1);

//challenges Q11
let x = 5;
let y = 3;

x = x + y;
y = x - y;
x = x - y;

console.log(x);
console.log(y);
//Q12 mini project 1.1

// MOBILE MONEY TECEIPT
// VARIABLES
const sender = "Aline";
const receiver = "Eric";
let amount = 50000;
const fee = 5000;

// CALCULATE TOTAL
const total = amount + fee;

// RECEIPT
const receipt = `
------ RECEIPT ------
From:    ${sender}
To:      ${receiver}
Amount:  ${amount} RWF
Fee:     ${fee} RWF
Total:   ${total} RWF
---------------------
`;

console.log(receipt);

//MY PROFILE CARD

// VARIABLES

const name = "Eden Kwizera";
let role = "Junior Developer";
const favouriteLanguage = "JavaScript";
let yearsOfExperience = 1;
let isAvailable = true;


// PROFILE CARD

const profile = `
===================
     MY PROFILE
====================
Name:                 ${name}
Role:                 ${role}
Favourite Language:   ${favouriteLanguage}
Years of Experience:  ${yearsOfExperience}
Available:            ${isAvailable}
================================
`;

console.log(profile);


// DATA TYPES

console.log("...DATA TYPES ....");

console.log("Name:", typeof name);
console.log("Role:", typeof role);
console.log("Favourite Language:", typeof favouriteLanguage);
console.log("Years of Experience:", typeof yearsOfExperience);
console.log("Is Available:", typeof isAvailable);