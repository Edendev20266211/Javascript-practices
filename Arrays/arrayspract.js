//Practice · Arrays

//Q1
const friends = ["Emma","Rosine","Danny","Jesus","Sylvie"];
console.log("First friend:", friends[0]);
console.log("Last friend:", friends[friends.length - 1]);
console.log("Number of friends:", friends.length);
//Q2 to Q1
friends.unshift("Bonheur");
friends.push("Bella");
console.log(friends);
friends.pop();
console.log(friends);

//Q3
const fruits =["apple", "mango", "kiwi"];
console.log(fruits.includes("mango"));
console.log(fruits[1]);

//Q4
const myFruits = ["Apple", "Mango", "Orange", "Banana"];
//for
for (let i = 0; i < myFruits.length; i++) {
  console.log(myFruits[i]);
}
//for...of
for (const myFruit of myFruits) {
  console.log(myFruit);
}
//forEach
myFruits.forEach((myFruits) => {
  console.log(myFruits);
});

//Q5
const city = ["Kigali", "is", "clean"];
console.log(city.join(" "));

//Q6
const trees = ["Apple", "Mango", "Orange"];

const copiedtrees = [...trees];

copiedtrees.push("Banana");

console.log("Original:", trees);
console.log("Copy:", copiedtrees);

//Q7
const numbers = [3 , 8 , 15 , 22 , 7];
const squares = numbers.map((n) => n * n);
console.log(squares);

//Q8
const names = ["Noella" , "Aline","Blight"];
const result = names.find((name) => name === "Aline");
console.log(`Hello, ${result}!`);

//Q9
const sentence = "JavaScript is fun and very interesting";
const words = sentence.split(" ");
console.log(words);
const newResult = words.filter((word) => word.length > 4);
console.log(newResult);

//Q10
const marks = [80, 70, 90, 60, 100];
const total = marks.reduce((sum, mark) => sum + mark, 0);
const average = total / marks.length;
console.log("Total:", total);
console.log("Average:", average);

//Q11
const numbs = [20, 50, 80, 150, 200, 90];
const answer = numbs.find((numb) => numb > 100);

if (answer !== undefined) {
  console.log(result);
} else {
  console.log("none");
}

//12
const studentMarks = [80, 65, 100, 50, 90];
const everyonePassed = studentMarks.every((studentMark) => studentMark >= 50);
const someoneGot100 = studentMarks.some((studentMark) => studentMark === 100);
console.log("Everyone passed:", everyonePassed);
console.log("Someone got 100:", someoneGot100);

//Q13
const prices = [3000, 500, 2000, 1000, 4000];

const sortedPrices = [...prices].sort((a, b) => a - b);
console.log("Original:", prices);
console.log("Sorted:", sortedPrices);

//Q14
const aNumbers = [1, 2, 2, 3, 3, 3];
const uniqueNumbers = aNumbers.filter((anumber, index) => {
  return aNumbers.indexOf(anumber) === index;
});

console.log(uniqueNumbers);

//15
const bNumbers = [5, 12, 8, 130, 44];

const bResult = bNumbers
  .filter((bNumber) => bNumber > 10)
  .map((bNumber) => bNumber * 2)
  .reduce((total, bNumber) => total + bNumber, 0);

console.log(bResult);

//const result = prices
 // .filter((price) => price > 100)
 // .map((price) => price * 1.18)
 // .reduce((total, price) => total + price, 0);

//console.log(result);

//16
function range(start, end) {
  const numbers = [];

  for (let i = start; i <= end; i++) {
    numbers.push(i);
  }

  return numbers;
}

console.log(range(2, 6));

//17
function secondBiggest(prices) {
  let highest = -Infinity;
  let secondHighest = -Infinity;

  for (const price of prices) {
    if (price > highest) {
      secondHighest = highest;
      highest = price;
    } else if (price > secondHighest && price < highest) {
      secondHighest = price;
    }
  }

  return secondHighest;
}

console.log(secondBiggest(prices));

//18
//const sentence = "the cat and the dog";

//const words = sentence.split(" ");

//const wordCount = words.reduce((count, word) => {
 // count[word] = (count[word] || 0) + 1;
 // return count;
//}, {});

//console.log(wordCount);

//19
function chunk(array, size) {
  const result = [];

  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }

  return result;
}

console.log(chunk([1, 2, 3, 4, 5], 2));

//20
function rotateArray(array, k) {
  k = k % array.length;

  const lastPart = array.slice(-k);
  const firstPart = array.slice(0, array.length - k);

  return [...lastPart, ...firstPart];
}

console.log(rotateArray([1, 2, 3, 4, 5], 2));

//Q21
//const numbers = [[1, 2], [3], [4, 5]];

//const result = [];

//for (const row of numbers) {
 // for (const number of row) {
 //   result.push(number);
  //}
//}

//console.log(result);

//const numbers = [[10, 20], [30, 40], [50]];
//const result = numbers.flat();
//console.log(result);

//Q22
const board = [
  ["X", "X", "X"],
  ["O", "X", "O"],
  ["O", "O", "X"]
];
function hasWinner(board) {

  // Check rows
  for (let i = 0; i < 3; i++) {
    if (
      board[i][0] !== "" &&
      board[i][0] === board[i][1] &&
      board[i][1] === board[i][2]
    ) {
      return true;
    }
  }

  // Check columns
  for (let i = 0; i < 3; i++) {
    if (
      board[0][i] !== "" &&
      board[0][i] === board[1][i] &&
      board[1][i] === board[2][i]
    ) {
      return true;
    }
  }

  // Check diagonal 1
  if (
    board[0][0] !== "" &&
    board[0][0] === board[1][1] &&
    board[1][1] === board[2][2]
  ) {
    return true;
  }

  // Check diagonal 2
  if (
    board[0][2] !== "" &&
    board[0][2] === board[1][1] &&
    board[1][1] === board[2][0]
  ) {
    return true;
  }

  return false;
}

console.log(hasWinner(board));




//Mini project 1

const tasks = [
  "Study JavaScript",
  "Read a book",
  "Practice HTML"
];

function addTask(text) {
  tasks.push(text);
}

function removeTask(index) {
  if (index < 0 || index >= tasks.length) return;
  tasks.splice(index, 1);
}

function moveUp(index) {
  if (index <= 0 || index >= tasks.length) return;

  const temp = tasks[index];
  tasks[index] = tasks[index - 1];
  tasks[index - 1] = temp;
}

function search(word) {
  return tasks.filter(task =>
    task.toLowerCase().includes(word.toLowerCase())
  );
}

function show() {
  tasks.forEach((task, index) => {
    console.log(`${index + 1}. ${task}`);
  });
}

// Test the functions
addTask("Learn CSS");
moveUp(3);
removeTask(1);
show();

console.log(search("learn"));


//Mini project 2

//const marks = [
  75, 40, 85, 60, 30,
  90, 55, 20, 95, 70,
  45, 80, 65, 35, 100
//];

// Highest and lowest
const highest = Math.max(...marks);
const lowest = Math.min(...marks);

// Average using reduce
//const total = marks.reduce((sum, mark) => sum + mark, 0);
//const average = total / marks.length;

// Passed and failed using filter
const passed = marks.filter(mark => mark >= 50);
const failed = marks.filter(mark => mark < 50);

// Sort
const sortedMarks = [...marks].sort((a, b) => a - b);

// Above average
const aboveAverage = marks.filter(mark => mark > average);

// Format using map
const formattedMarks = sortedMarks.map(mark => `${mark}%`);

// Display results
console.log("Highest:", highest);
console.log("Lowest:", lowest);
console.log("Average:", average);
console.log("Passed:", passed.length);
console.log("Failed:", failed.length);
console.log("Sorted marks:", formattedMarks);
console.log("Above average:", aboveAverage);
