//Q1
const phone = {
    brand : "sony",
    model : "Xperia 10V",
    price : 200000
};
console.log(phone.brand);
console.log(phone.model);
console.log(phone.price);
//Q2
phone.color = "Purple";
phone.price = 300000;
delete phone.model;
console.log(phone);

//Q3
const dog = {
  name: "Max",

  bark() {
    console.log(this.name)
  }
};
dog.bark();
//Q4
const student = {
  name: "Aliah",
  age: 21,
  country: "Rwanda"
};

for (const key in student) {
  console.log(`${key}: ${student[key]}`);
}

//Q5
const Shoes = {
  name: "Sneakers",
  brand: "Nike",
  price: 35000,
  quantity: 10
};
const { name, price, brand, quantity } = product;

console.log(name);
console.log(price);


//Q6
const rectangle = {
  width: 10,
  height: 5,

  area() {
    return this.width * this. height;
  },

  perimeter() {
    return (this.width + this.height) *2;
  }
};
console.log(rectangle.area());
console.log(rectangle.perimeter());

//Q7
const produc = {
  name: "Shoes",
  price: 25000,
  brand: "Nike",
  quantity: 2,
  color: "Black"
};
function countProps(obj) {
  return Object.keys(obj).length;
}
console.log(countProps(produc));

//Q8
const person1 = { name: "A", age: 20 };
const person2 = { age: 21, city: "Huye" };
const person = {
  ...person1,
  ...person2
};
console.log(person);

//Q9
const students = [
  { name: "Aline", marks: 85 },
  { name: "Eric", marks: 40 },
  { name: "Diane", marks: 70 },
  { name: "Peter", marks: 30 }
];
const names = students
  .filter(student => student.marks >= 50)
  .map(student => student.name);

console.log(names);
//10
const total = students.reduce((sum, student) => {
  return sum + student.marks;
}, 0);
const average = total / students.length;
console.log(average);

//11
const products = [
  { name: "Shoes", price: 30000 },
  { name: "Bag", price: 15000 },
  { name: "Watch", price: 15000 },
  { name: "Dress", price: 25000 }
];
products.sort((a, b) => a.price - b.price);// by price
products.sort((a, b) => {
  if (a.price !== b.price) {
    return a.price - b.price;
  }

  return a.name.localeCompare(b.name);
});// by name

//Q12
function describe({ name, price }) {
  console.log(`${name} costs ${price} RWF`);
}

const material = {
  name: "Handbag",
 price: 25000
};

describe(material);

//Q13
const product = {
  name: "Handbag",
  price: 25000,
  color: "Black"
};

// Step 1: Convert object into JSON text
const jsonText = JSON.stringify(product);

// Step 2: Convert JSON text back into an object
const newProduct = JSON.parse(jsonText);

// Step 3: Print both objects
console.log(product);
console.log(newProduct);

// Step 4: Check if they are the same object
console.log(product === newProduct);

// Step 5: Check if they have the same content
console.log(product.name === newProduct.name);
console.log(product.price === newProduct.price);
console.log(product.color === newProduct.color);

//14
const entries = [
  ["name", "Joy"],
  ["age", 22]
];
const myPerson = Object.fromEntries(entries);
console.log(myPerson);

//Q15
const orders = [
  { customer: "Eden", amount: 50000 },
  { customer: "John", amount: 30000 },
  { customer: "Eden", amount: 25000 },
  { customer: "Gad", amount: 80000 },
  { customer: "John", amount: 40000 },
  { customer: "Peter", amount: 20000 },
  { customer: "Gad", amount: 15000 }
];
//Q16
const totals = orders.reduce((result, order) => {
  result[order.customer] = (result[order.customer] || 0) + order.amount;

  return result;
}, {});
console.log(totals);//Reduce

const ranking = Object.entries(totals);//sort
ranking.sort((a, b) => b[1] - a[1]);
console.log(ranking);

const topThree = ranking.slice(0, 3);//slice
console.log(topThree);

//Q17
const name1 = {
  name: "Eden",
  age: 20
};

const name2 = {
  name: "Eden",
  age: 20
};

console.log(isEqual(name1, name2)); 