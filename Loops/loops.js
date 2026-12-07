// Loops

//Q1 one to twenty
//for(let i = 1; i <=20; i++){
  //  console.log(`"number "${i}`);
//}

//Q2 twent to one
//for(let i = 20; i >= 1; i--){
   // console.log(`"number "${i}`);
//}

//Q3 even numbers
//for (let i = 2; i <= 30; i += 2) {
  //console.log(i);
//}

//Q4 multiplication table of seven
//for (let i = 1; i <= 12; i++) {
  //console.log(`7 x ${i} = ${7 * i}`);
//}

//Q5  for...of
//let myName = "Eden";
//for(let name of myName){
//console.log(name);
//}

//Q6  from 1 to 1000 % 3/5
//let sum = 0;
//for (let i = 1; i <= 1000; i++) {
  //if (i % 3 === 0 || i % 5 === 0) {
   // sum += i;
  //}
//}
//console.log(sum);

//Q7 FizzBuzz
//for (let i = 1; i <= 50; i++) {
  //if (i % 3 === 0 && i % 5 === 0) {
    //console.log("FizzBuzz");
 // } else if (i % 3 === 0) {
  //  console.log("Fizz");
 // } else if (i % 5 === 0) {
    //console.log("Buzz");
 // } else {
   // console.log(i);
  //}
//}

//Q8 count vowels
//let text = "Programming is fun";
//let count = 0;

//for (let letter of text.toLowerCase()) {
  //if ("aeiou".includes(letter)) {
   // count++;
 // }
//}

//console.log(count);

//Q9 factorial
//let factorial = 1;

//for (let i = 6; i >= 1; i--) {
 // factorial *= i;
//}

//console.log(factorial);

//Q10 average,the smallest and biggest by usingonly loops

//let prices = [1200, 500, 3000, 800, 2500];

//let total = 0;
//let smallest = prices[0];
//let biggest = prices[0];

//for (let i = 0; i < prices.length; i++) {
 // let price = prices[i];

  //total += price;

  //if (price < smallest) {
    //smallest = price;
 // }

 // if (price > biggest) {
   // biggest = price;
  //}
//}

//let average = total / prices.length;

//console.log("Total:", total);
//console.log("Average:", average);
//console.log("Smallest:", smallest);
//console.log("Biggest:", biggest);

//Q11 reverse string with aloop
//let text = "Hello";
//let reversed = "";

//for (let i = text.length - 1; i >= 0; i--) {
  //reversed += text[i];
//}

//console.log(reversed);

//Q12 while loop
//let money = 100000;
//let years = 0;

//while (money < 200000) {
 // money = money * 1.08;
 // years++;
//}

//console.log("Years:", years);
//console.log("Final amount:", money.toFixed(2), "RWF");

//Q13 Nested loop
//for (let i = 1; i <= 5; i++) {
  //let row = "";

  //for (let j = 1; j <= i; j++) {
   // row += "*";
  //}

 // console.log(row);
//}

//Q14 nested loops (prime number)
//for (let i = 2; i <= 100; i++) {
  //let isPrime = true;

  //for (let j = 2; j < i; j++) {
   // if (i % j === 0) {
      //isPrime = false;
      //break;
    //}
  //}

  //if (isPrime) {
   // console.log(i);
  //}
//}

//Q15 fibbonacci
//let a = 0;
//let b = 1;

//for (let i = 1; i <= 15; i++) {
  //console.log(a);

  //let next = a + b;
  //a = b;
  //b = next;
//}

//Q16
//for (let i = 1; i <= 10; i++) {
  //let row = "";

  //for (let j = 1; j <= 10; j++) {
   // row += String(i * j).padStart(6, " ");
 // }

  //console.log(row);
//}

//Mini project 1
//Guess the number

let secretNumber = 13;

let guesses = [10, 15, 13];
let tries = 0;

for (let guess of guesses) {
  tries++;

  if (guess < secretNumber) {
    console.log("Too low");
  } else if (guess > secretNumber) {
    console.log("Too high");
  } else {
    console.log("Correct in " + tries + " tries!");
    break;
  }

  if (tries === 5) {
    console.log("Game over!");
  }
}

// Mini roject 2

//Savings planner
let goal = 200000;
let monthlySaving = 20000;
let balance = 0;
let month = 0;

while (balance < goal) {
  month++;

  balance = balance * 1.01 + monthlySaving;

  console.log(
    `Month ${month}: ${balance.toLocaleString("en-US")} RWF`
  );
}

console.log(`Goal of ${goal.toLocaleString("en-US")} RWF reached in month ${month}`);
