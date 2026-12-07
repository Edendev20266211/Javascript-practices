//String,number and Math
//Q1 string basics

//let myName = "Kwizera Eden";
//console.log(myName.length);
//console.log(myName[0]);
//console.log(myName.at(-1));

//Q2 string method
//let city = " kIGaLi ";
//console.log(city.trim());
//console.log(city.toLowerCase());
//console.log(city.charAt(0));
//console.log(city.toUpperCase(1));
//console.log(city.slice(1));
//let result = city.trim().toLowerCase();
//result = result.charAt(0).toUpperCase() + result.slice(1);
//console.log(result)

//Q3
//let email = "aline@sixcode.africa";
//console.log(email.includes("@"));
//console.log(email.endsWith("africa"));

//Q4
//let number = 7.4567;

// Round to two decimal places
//console.log(number.toFixed(2));
// Round up
//console.log(Math.ceil(number));
// Round down
//console.log(Math.floor(number));

//Q5 math random
//let randomNumber = Math.floor(Math.random() * 100) + 1;
//console.log(randomNumber);

//Q6
//let herName = "Uwase Marie Claire";
//let names = herName.split(" ");
//let initials = names[0].charAt(0) + "." +
              // names[1].charAt(0) + "." +
               //names[2].charAt(0) + ".";

//console.log(initials);

//Q7
//let phone="078812345" 
//console.log(phone.slice(0, 4) + "****" + phone.slice(-2));

//Q8 split
//let text = "I love learning code";
//let words = text.split(" ");
//console.log(words.length);

//Q9 padStart
//let a = "7";
//let b = "123";
//console.log(a.padStart(5,"0"));
//console.log(b.padStart(5,"0"));

//Q10 
//let email = "eric@gmail.com";
//console.log(email.split("@")[1]);

//Q11 reverse a word
//let team = "ajnin";
//let reversedWord = team.split("").reverse().join("");
//console.log(reversedWord);

//Q12
//let word = "Level";

//let reversedWord = word.toLowerCase().split("").reverse().join("");
//let isPalindrome = word.toLowerCase() === reversedWord;
//console.log(isPalindrome);

//Username Generator

//let fullName = "Jean Mugisha";
//let birthYear = 2001;

// Separate first name and last name
//let names = fullName.toLowerCase().split(" ");

//let firstName = names[0].slice(0, 3);
//let lastName = names[1].slice(0, 3);

// Get last 2 digits of birth year
//let year = String(birthYear).slice(-2);

// Generate random number between 10 and 99
//let randomNumber = Math.floor(Math.random() * 90) + 10;

// Build username
//let username = firstName + lastName + year + randomNumber;

//console.log(username);

// Price formatter

const price = 12500;
const quantity = 3;
const vatRate = 18;

const subtotal = price * quantity;
const vat = subtotal * vatRate / 100;
const total = subtotal + vat;

const formattedPrice = price.toLocaleString();
const formattedSubtotal = subtotal.toLocaleString();
const formattedVAT = Math.round(vat).toLocaleString();
const formattedTotal = Math.round(total).toLocaleString();

console.log(`${quantity} x ${formattedPrice} RWF = ${formattedSubtotal} RWF`);
console.log(`VAT ${vatRate}%`.padEnd(15) + `= ${formattedVAT} RWF`);
console.log("TOTAL".padEnd(15) + `= ${formattedTotal} RWF`);

