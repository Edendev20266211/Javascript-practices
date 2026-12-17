//timer
console.log("1. Order food");

setTimeout(() => {
  console.log("3. Food is ready");
}, 2000);

console.log("2. Chat with friends");

console.log("Start");

setTimeout(() => {
  console.log("First timer");
}, 2000);

setTimeout(() => {
  console.log("Second timer");
}, 1000);
console.log("End");


//set intervals 

let count = 1;

const timer = setInterval(() => {
  console.log(count);//start hear
  count++;

  if (count > 5) {
    clearInterval(timer);// stop the repeat
    console.log("Finished!");
  }
}, 1000);
//Method	Purpose
//setTimeout()	Runs once after a delay.
//setInterval()	Repeats after each interval.
//clearTimeout()	Cancels a timeout.
//clearInterval()	Stops an interval.when condition is true

//clearTimeOut
const timer = setTimeout(() => {
  console.log("Your food is ready!");
}, 5000);

clearTimeout(timer);

console.log("Order cancelled!");

//Promises
const orderFood = new Promise((resolve, reject) => {
  const foodReady = true;

  if (foodReady) {
    resolve("Your food is ready!");
  } else {
    reject("Sorry, food is unavailable.");
  }
});
//resolve() and .then
orderFood
  .then((message) => {//handles success.
    console.log(message);
  })
  .catch((error) => {//handles failure.
    console.log(error);
  });

  // rejected() and .catch(error)
  //const payment = new Promise((resolve, reject) => {
 // reject("Payment failed!");
//});
//payment
//  .then((message) => console.log(message))
  //.catch((error) => console.log(error));

  //finallly()
  const payment = new Promise((resolve, reject) => {
  resolve("Payment successful!");
});

payment
  .then((message) => console.log(message))
  .catch((error) => console.log(error))
  .finally(() => console.log("Payment process finished."));

  //async and await
  function getFood() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Your food is ready!");
    }, 2000);
  });
}
async function orderFood() {//Makes a function return a Promise
  console.log("Ordering food...");
  const result = await getFood();//Waits for a Promise's result
  console.log(result);
  console.log("Enjoy your meal!");
}

orderFood();


async function calculate() {
  const a = await Promise.resolve(20);
  const b = await Promise.resolve(30);

  return a + b;
}

calculate().then((result) => {
  console.log(result);
});

//You want to calculate the total price after retrieving two product prices.
async function calculateTotal() {
  const shoes = await Promise.resolve(25000);
  const bag = await Promise.resolve(15000);

  return shoes + bag;
}
calculateTotal().then((total) => {
  console.log(`Total: ${total} RWF`);
});

//Sequential execution
async function shopping() {
  const first = await Promise.resolve("Shoes");
  console.log(first);
  const second = await Promise.resolve("Bag");
  console.log(second);

  console.log("Shopping completed!");
}
shopping();

//Handling errors with try...catch...finally
async function checkAccount() {
  try {
    console.log("Checking account...");
    throw new Error("Account not found");
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    console.log("Process finished!");
  }
}
checkAccount();

//example 2
async function checkStock(stock) {
  try {
    if (stock <= 0) {
      throw new Error("Product is out of stock!");
    }
    console.log("Product is available!");
  } catch (error) {
    console.log(error.message);
  } finally {
    console.log("Stock check completed.");
  }
}
checkStock(0);