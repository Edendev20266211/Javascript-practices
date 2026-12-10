//Object
const student = {
  name: "Aline Uwase",
  age: 21,
  isPaid: true,
  skills: ["HTML", "CSS"]
};
console.log(student.name);//Dot notation
console.log(student["age"]);//blacket notation
console.log(student.skills[0]);// when we have an arrays in object

//Add, change, delete
//Add
const newStudent = {
  name: "Maple",
  age: 21,
  course: "Finance"
};
newStudent.country = "Rwanda";//add
newStudent.age = 22; //change
delete newStudent.course;
console.log(newStudent);

//Method and this
const product = {
  name: "Shoes",
  price: 25000,
  showPrice: function() {
    console.log(this.price + " RWF");// this its like our object variable name
  }
};

product.showPrice();
//example2
const employee = {
  name: "Eden",
  job: "Developer",
  introduce() {
    console.log("My name is " + this.name);
  }
};
employee.introduce();
//Example 3
const bankAccount = {
  owner: "Eden",
  balance: 50000,
  deposit(amount) {
    this.balance = this.balance + amount;
  },
  showBalance() {
    console.log(this.balance);
  }
};
bankAccount.deposit(10000);
bankAccount.showBalance();

//Nested object is an object placed inside another object.
const customer = {
  name: "Eden",
  age: 20,

  address: {
    country: "Rwanda",
    city: "Kigali",
    district: "Nyarugenge"
  }
};
console.log(customer.name);
console.log(customer.address.city);
console.log(customer.address?.country);//chainning preventing an error if their is not exisit
//example2
const shop = {
  products: ["Shoes", "Bags", "Dresses"]
};
console.log(shop.products?.[0]);
console.log(shop.products?.[5]);

//looping over an object
const stock = {
  name: "Shoes",
  price: 25000,
  brand: "Nike",
  color: "Black"
};
for (const key in stock) {
  console.log(key + ":" + stock[key]);
}// for..in

//example 2 for...of loop
const client = {
  name: "Aline",
  age: 21,
  country: "Rwanda"
};

//for (const item of client) {
 // console.log(item);
//}
for (const key of Object.keys(student)) {
  console.log(key);
}
//Destructing
//example 1
const newProduct = {
  name: "Shoes",
  price: 25000
};

const { name: newProductName, price: newProductPrice } = newProduct;

console.log(newProductName);
console.log(newProductPrice);

//copy or same object
const a = {
  name: "Shoes",
  details: {
    color: "Black"
  }
};

const b = { ...a };

b.name = "Bags";
b.details.color = "White";

console.log(a.name);          
console.log(a.details.color);  

// Arrays of objects: real data
const products = [
  {
    name: "Shoes",
    price: 25000,
    brand: "Nike"
  },
  {
    name: "Bag",
    price: 15000,
    brand: "Gucci"
  },
  {
    name: "Dress",
    price: 30000,
    brand: "Zara"
  }
];
console.log(products[0]);
console.log(products[0].name);
for (const product of products) {
  console.log(product.name + " costs " + product.price + " RWF");
}//loop

const expensiveProducts = products.filter(
  product => product.price > 20000
);
console.log(expensiveProducts);//filter

const productNames = products.map(
  product => product.name
);
console.log(productNames);//map()

const total = products.reduce(
  (sum, product) => sum + product.price,
  0
);

console.log(total);//reduce

// JSON: objects as text
//JSON stands for JavaScript Object Notation
//data represented as text so it can be stored or sent between applications.
//1. JSON property names must use double quotes " ".
//2. String values must use double quotes.
//3. JSON does not allow functions.
//4. JSON does not allow comments.
//We can convert a JavaScript object into JSON text using:
//JSON.stringify()
const aproduct = {
  name: "Shoes",
  price: 25000,
  brand: "Nike"
};

const jsonData = JSON.stringify(aproduct);

console.log(jsonData);
//if another application sends us JSON text, and we want to use its data in JavaScript
//JSON.parse()
//const jsonData = '{"name":"Shoes","price":25000}';

const bproduct = JSON.parse(jsonData);

console.log(product.name);
console.log(product.price);
//Example 2
const order = {
  customer: "Eden",
  product: "Shoes",
  quantity: 2,
  total: 50000
};
// Convert object to JSON text
const savedOrder = JSON.stringify(order);
console.log(savedOrder);
const receivedOrder = JSON.parse(savedOrder);//to object
console.log(receivedOrder.customer);