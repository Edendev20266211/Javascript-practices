//Asynchronous JavaScript
console.log("Ready");

setTimeout(() => {
  console.log("Go!");
}, 2000);

//q2 Predict the order
console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");
//Q3 — Print time every second, stop after five times
let count = 1;

const timer = setInterval(() => {
  console.log(new Date().toLocaleTimeString());
  count++;
  if (count > 5) {
    clearInterval(timer);
    console.log("Finished!");
  }
}, 1000);

//Q4 Create wait(ms)
const wait = (ms) => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};

async function start() {
  console.log("Wait started");

  await wait(2000);

  console.log("Two seconds finished!");
}
start();

//Q5Countdown from 10 to 0
let count = 10;
const timer = setInterval(() => {
  console.log(count);

  if (count === 0) {
    clearInterval(timer);
    console.log("Happy New Year!");
  }
  count--;
}, 1000);

//Q6 Fake login with Promise
function fakeLogin(user, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (password === "ninja") {
        resolve(`Welcome, ${user}!`);
      } else {
        reject(new Error("Wrong password!"));
      }
    }, 1000);
  });
}

// Using then and catch
fakeLogin("Eden", "ninja")
  .then((message) => console.log(message))
  .catch((error) => console.log(error.message));

// Using async and await
async function login() {
  try {
    const message = await fakeLogin("Eden", "wrong");
    console.log(message);
  } catch (error) {
    console.log(error.message);
  }
}
login();

//Q7 safe divide(a,b)

function safeDivide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero!");
  }

  return a / b;
}

try {
  console.log(safeDivide(20, 5));
  console.log(safeDivide(10, 0));
} catch (error) {
  console.log("Problem:", error.message);
}

//Q8
async function loadPosts() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts"
    );

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const posts = await response.json();

    posts.slice(0, 5).forEach((post) => {
      console.log(post.title);
    });

  } catch (error) {
    console.log("Could not load posts:", error.message);
  }
}
loadPosts();

//Q9 traffic light
const wait = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

async function trafficLight() {
  for (let i = 1; i <= 3; i++) {
    console.log("GREEN");
    await wait(3000);

    console.log("YELLOW");
    await wait(1000);

    console.log("RED");
    await wait(2000);
  }

  console.log("Traffic light finished!");
}
trafficLight();

//Q10 retry function
async function retry(fn, times) {
  for (let attempt = 1; attempt <= times; attempt++) {
    try {
      console.log(`Attempt ${attempt}`);

      return await fn();

    } catch (error) {
      console.log(error.message);

      if (attempt === times) {
        throw error;
      }
    }
  }
}

//Q10 Example function that sometimes fails
let attempts = 0;

async function getData() {
  attempts++;

  if (attempts < 3) {
    throw new Error("Request failed");
  }

  return "Data loaded successfully!";
}
retry(getData, 3)
  .then((result) => console.log(result))
  .catch((error) => console.log("Final error:", error.message));

  //Q11
  async function loadData() {
  try {
    const [usersResponse, postsResponse] = await Promise.all([
      fetch("https://jsonplaceholder.typicode.com/users"),
      fetch("https://jsonplaceholder.typicode.com/posts")
    ]);
    if (!usersResponse.ok || !postsResponse.ok) {
      throw new Error("Could not load data");
    }
    const [users, posts] = await Promise.all([
      usersResponse.json(),
      postsResponse.json()
    ]);
    users.forEach((user) => {
      const userPosts = posts.filter(
        (post) => post.userId === user.id
      );
      console.log(`${user.name}: ${userPosts.length} posts`);
    });
  } catch (error) {
    console.log("Error:", error.message);
  }
}
loadData();

//Mini-project 12.1 — Order tracker
const wait = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

function orderTracker() {
  return new Promise(async (resolve, reject) => {
    console.log("Order received...");
    await wait(1000);

    const outOfStock = Math.random() < 0.25;

    if (outOfStock) {
      reject(new Error("Sorry, this food is out of stock!"));
      return;
    }

    console.log("Cooking...");
    await wait(3000);

    console.log("On the way...");
    await wait(2000);

    resolve("Your order has been delivered!");
  });
}

async function trackOrder() {
  try {
    const result = await orderTracker();
    console.log(result);
  } catch (error) {
    console.log(error.message);
    console.log("We apologize for the inconvenience.");
  }
}

trackOrder();

//Mini-project 12.2 — Country explorer
async function exploreCountries(letter = "R") {
  try {
    const response = await fetch(
      "https://restcountries.com/v3.1/region/africa"
    );

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const countries = await response.json();

    // Five countries with the biggest populations
    const largest = [...countries]
      .sort((a, b) => b.population - a.population)
      .slice(0, 5);

    console.log("Five largest populations:");

    largest.forEach((country) => {
      console.log(
        `${country.name.common}: ${country.population.toLocaleString()}`
      );
    });
    // Total population
    const totalPopulation = countries.reduce(
      (total, country) => total + country.population,
      0
    );
    console.log(
      "Total African population:",
      totalPopulation.toLocaleString()
    );
    // Countries beginning with a given letter
    const matchingCountries = countries.filter((country) =>
      country.name.common.toLowerCase().startsWith(letter.toLowerCase())
    );
    console.log(`Countries beginning with ${letter}:`);
    matchingCountries.forEach((country) => {
      console.log(country.name.common);
    });
  } catch (error) {
    console.log("Could not load countries:", error.message);
  }
}
exploreCountries("R");