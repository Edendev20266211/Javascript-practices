//Practice · Modern JavaScript
//Q1
const product = {
    name: "Shoes",
    price: 25000
};
const showProduct = () => {
    return `The product is ${product.name} and it costs ${product.price} RWF.`;
};
console.log(showProduct());
const greet = (name) => `Hello, ${name}`;
console.log(greet("Eden"));

const greeting = (n) => `Hi $(n) !`;
console.log(greet("Kwizera"))

//Q2 destructing
const user = {
    name: "Eden",
    city: "Kigali",
    age: 20
};

const { city: c, age: a } = user;

console.log(c);
console.log(a);

//Q3 spread
const first = ["Shoes", "Bags"];
const second = ["Dresses", "Hats"];
const all = [...first, ...second];
console.log(all);

//Q4 defalt parameters
const tip = (p = 10) => {
    return p;
};
console.log(tip());
console.log(tip(20));
console.log(tip(0));

//Q5 set
const sentence = "I love JavaScript and I love coding";
const words = sentence.toLowerCase().split(" ");
const uniqueWords = new Set(words);

console.log(uniqueWords);
console.log("Different words:", uniqueWords.size);

//q6 Map
const word = "banana";

const letterCount = new Map();

for (const letter of word) {
    if (letterCount.has(letter)) {
        letterCount.set(letter, letterCount.get(letter) + 1);
    } else {
        letterCount.set(letter, 1);
    }
}
console.log(letterCount);

//Q8
const createUser = (name, role = "student") => {
    return {
        name,
        role,
        ["is" + role.charAt(0).toUpperCase() + role.slice(1)]: true
    };
};
const user1 = createUser("Eden");
const user2 = createUser("Emmy", "teacher");
console.log(user1);
console.log(user2);

//Q9

const calculate = (num1, num2, operator) => {
  switch (operator) {
    case "+":
      return num1 + num2;
    case "-":
      return num1 - num2;
    case "*":
      return num1 * num2;
    case "/":
      return num2 === 0 ? "Cannot divide by zero" : num1 / num2;
    default:
      return "Invalid operator";
  }
};
const result = calculate(20, 5, "/");
console.log(`Result: ${result}`);

