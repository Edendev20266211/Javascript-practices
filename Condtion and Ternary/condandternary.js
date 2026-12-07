// CONDITIONALS AND TERNARY

//Q1 if and else
const number = -5;

if (number > 0) {
    console.log("Positive");
} else if (number < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}

//Q2
const age = 16;

if (age >= 18) {
    console.log("You can vote");
} else {
    const yearsLeft = 18 - age;
    console.log(`You have ${yearsLeft} years left to vote`);
}
//Q3 Tenary operator
// example one
let name1 = "Bonheur";
let name2 ="Bonette";
let isEnter = true;
//const permit = name1==="Eden"?"allowed" : "not allowed";
//console.log(permit);

// example two
const money = 1000;
const buy = money > 100 ? "can't buy"
: money > 1500 ? "can buy"
: "unknown";
console.log(buy)

//Q4

const number = 7;

const result = number % 2 === 0 ? "Even" : "Odd";

console.log(result);

//Q5
const month = 12;
let name;
switch (month) {
    case 1: name = "January"; break;
    case 2: name = "February"; break;
    case 3: name = "March"; break;
    case 4: name = "April"; break;
    case 5: name = "May"; break;
    case 6: name = "June"; break;
    case 7: name = "July"; break;
    case 8: name = "August"; break;
    case 9: name = "September"; break;
    case 10: name = "Octomber"; break;
    case 11: name = "November"; break;
    case 12: name = "December"; break;
    default: name = "New year";
}
console.log(name);
        
//Q6 
const a = 15;
const b = 25;
const c = 10;

if (a >= b && a >= c) {
    console.log(a);
} else if (b >= a && b >= c) {
    console.log(b);
} else {
    console.log(c);
}

console.log(result);
//Q7   
const distance = 7;
let fare;

if (distance <= 2) {
    fare = 500;
} else if (distance <= 5) {
    fare = 1000;
} else {
    fare = 1000 + (distance - 5) * 200;
}

console.log(`Moto fare: ${fare} RWF`);

//Q8
const password = "eden123";

if (password.length < 6) {
    console.log("Weak");
} else if (password.length < 10) {
    console.log("Medium");
} else {
    console.log("Strong");
}

//Q9
const hour = 14;

if (hour < 12) {
    console.log("Good morning");
} else if (hour < 17) {
    console.log("Good afternoon");
} else if (hour < 20) {
    console.log("Good evening");
} else {
    console.log("Good night");
}

//Q10
const price = 60000;
let discount;

if (price > 50000) {
    discount = 15;
} else if (price > 20000) {
    discount = 10;
} else {
    discount = 0;
}

const finalPrice = price - (price * discount / 100);

console.log(`Final price: ${finalPrice} RWF`);

//Q11

const num1 = 20;
const num2 = 5;
const operator = "/";

let result;

switch (operator) {
    case "+": result = num1 + num2;break;
    case "-": result = num1 - num2;break;
    case "*":result = num1 * num2; break;
    case "/":if (num2 === 0) {
            result = "Cannot divide by zero";  } 
            else {
            result = num1 / num2;
        }
        break;

    default:
        result = "Invalid operator";
}

console.log(result);

//Q12

const a = 5;
const b = 5;
const c = 5;

if (a + b <= c || a + c <= b || b + c <= a) {
    console.log("Cannot form a triangle");
} else if (a === b && b === c) {
    console.log("Equilateral triangle");
} else if (a === b || a === c || b === c) {
    console.log("Isosceles triangle");
} else {
    console.log("Scalene triangle");
}

//Q13

const player1 = "rock";
const player2 = "scissors";

if (player1 === player2) {
    console.log("It's a draw!");
} else if (
    (player1 === "rock" && player2 === "scissors") ||
    (player1 === "paper" && player2 === "rock") ||
    (player1 === "scissors" && player2 === "paper")
) {
    console.log("Player 1 wins!");
} else {
    console.log("Player 2 wins!");
}
//Q14

const weight = 65;
const height = 1.7;

const bmi = weight / height ** 2;

console.log("Your BMI is:", bmi.toFixed(2));

if (bmi < 18.5) {
    console.log("Underweight");
} else if (bmi < 25) {
    console.log("Normal weight");
} else if (bmi < 30) {
    console.log("Overweight");
} else {
    console.log("Obese");
}

//scholl report prject

const maths = 72;
const english = 85;
const science = 64;

// Calculate average
const average = (maths + english + science) / 3;

// Check if any subject is below 40
let grade;
let comment;

if (maths < 40 || english < 40 || science < 40) {
    grade = "F";
    comment = "Fail: You have a subject below 40.";
} else if (average >= 80) {
    grade = "A";
    comment = "Excellent work!";
} else if (average >= 70) {
    grade = "B";
    comment = "Good work, keep going.";
} else if (average >= 60) {
    grade = "C";
    comment = "Good effort.";
} else if (average >= 50) {
    grade = "D";
    comment = "Keep improving.";
} else if (average >= 40) {
    grade = "E";
    comment = "You need to work harder.";
} else {
    grade = "F";
    comment = "Needs serious improvement.";
}

// Print report
console.log("Maths:", maths);
console.log("English:", english);
console.log("Science:", science);
console.log("Average:", average.toFixed(2));
console.log("Grade:", grade);
console.log("Comment:", comment);

// electricity bill

const units = 40;

let band1 = 0;
let band2 = 0;
let band3 = 0;

// First 15 units
if (units > 0) {
    band1 = Math.min(units, 15) * 89;
}

// Units 16 to 50
if (units > 15) {
    band2 = (Math.min(units, 50) - 15) * 212;
}

// Units above 50
if (units > 50) {
    band3 = (units - 50) * 249;
}

const total = band1 + band2 + band3;

console.log("First 15 units:", band1, "RWF");
console.log("Units 16 to 50:", band2, "RWF");
console.log("Above 50 units:", band3, "RWF");
console.log("Total bill:", total, "RWF");
