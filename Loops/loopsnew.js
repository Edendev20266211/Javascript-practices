//FOR LOOPS

//for (let i = 1; i <= 5; i++) {
  //  console.log("Customer " + i);
//}

//let total = 0;
//let prices = [5000, 3000, 7000];
//for (let i = 0; i < prices.length; i++) {
   // total += prices[i];
//}
//console.log(total); // 15000

//for (let i = 1; i <= 5; i++) {
 //   console.log("Table " + i);
//}
let total = 0;

for (let i = 1; i <= 5; i++) {
    total += 2000;
    console.log(total);
}

//While loop
let savings = 0;
let month = 0;

while (savings < 50000) {
    savings += 12000;
    month++;
}

console.log(`Goal reached in ${month} months`);

let waterLevel = 0;

while (waterLevel < 3) {
   waterLevel++;
   console.log(waterLevel);
}
//do....while loop
let seeMenuAgain = false;
do {
    console.log("Welcome to EDEN Restaurant!");
    console.log("1. Pizza");
    console.log("2. Burger");
    console.log("3. Juice");
} while (seeMenuAgain === true);

//for....of
let foods = ["Pizza", "Burger", "Juice"];
for (let food of foods) {
    console.log(food);
}
let prices = [2000, 4000, 5000];
for (let price of prices) {
    console.log(price);
}
for (let letter of "Eden") {
  console.log(letter);
}
//for...in
let person = {
  name: "Eden",
  age: 20,
  city: "Kigali"
};

for (let key in person) {
  console.log(key);
}
let car = {
  brand: "Toyota",
  color: "red"
};

for (let key in car) {
  console.log(key);
}