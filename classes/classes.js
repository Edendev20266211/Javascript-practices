//CLASSES

class Product {//blueprint
  constructor(name, price) {
    this.name = name;
    this.price = price;//object
  }
}
const product1 = new Product("Shoes", 30000);
const product2 = new Product("Handbag", 25000);
console.log(product1);
console.log(product2);

//example 2
class Student {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}
const student1 = new Student("Aline", 21);
const student2 = new Student("Eric", 23);
console.log(student1);
console.log(student2);

//full example
class Student {
  constructor(name, marks) {
    this.name = name;
    this.marks = marks;
  }
  average() {
    const sum = this.marks.reduce((a, b) => a + b, 0);
    return sum / this.marks.length;
  }
  hasPassed() {
    return this.average() >= 50;
  }
}
const aline = new Student("Aline", [80, 65, 90]);
const eric = new Student("Eric", [40, 55, 35]);
console.log(aline.average());
console.log(eric.hasPassed());

//Private fields, getters and setters
//1. Private fields (#)
//2. Getters (get) A getter allows us to read a private field from outside the class
//3. Setters (set) A setter allows us to change a private field while controlling the value being entered.
class Product {
  #price;
  constructor(name, price) {
    this.name = name;
    this.#price = price;
  }
}
const shoes = new Product("Nike", 30000);
console.log(shoes.name);  // Nike is public
console.log(shoes.#price); // Error!Because #price is private
//Getter
//Setter
class BankAccount {
  #balance = 50000;

  get balance() {
    return this.#balance;
  }

  set balance(amount) {
    if (amount >= 0) {
      this.#balance = amount;
    }
  }
}
const account = new BankAccount();
account.balance = 80000;
console.log(account.balance);

//Example2
class MyAccount {
  #balance = 100000;
  get balance (){
    return this.#balance;
  }
  set balance(amount){
    if (amount >= 0){
      this.#balance = amount;
    }
  }
}
const myAccount = new MyAccount();
myAccount.balance = 30000;
console.log(myAccount.balance);

//static
//We use it when something belongs to the whole class rather than to one particular object.
class Student {
  static school = "AUCA";

  constructor(name) {
    this.name = name;
  }
}

const student = new Student("Eden");
console.log(Student.school);
//Example 2
class Shop {
  static name = "Eden mart";
  
  static welcome() {
    return "Welcome to Eden mart!"
  }
}
console.log(Shop.welcome())
//Example3
class Product {
  constructor(price) {
    this.price = price;
  }

  static showPrice() {
    return this.price;
  }
}

const dresses = new Product(30000);
console.log(dresses.price);
// example4
class Calculator {
  static add(a, b) {
    return a + b;
  }
}
console.log(Calculator.add(10, 20));

// Inheritance: extends and super
//Inheritance allows one class to receive properties and methods from another class.
//A parent class is the class that provides properties and methods to other classes.
//We use extends to make one class inherit from another.
//If a child class has its own constructor, it must call super() before using this.


// PARENT CLASS
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
  showDetails() {
    return `${this.name} costs ${this.price} RWF`;
  }
}
// CHILD CLASS 1
class Shoes extends Product {
  constructor(name, price, size) {
    super(name, price);
    this.size = size;
  }
  showSize() {
    return `Shoe size: ${this.size}`;
  }
}
// CHILD CLASS 2
class Bag extends Product {
  constructor(name, price, color) {
    super(name, price);
    this.color = color;
  }
  showColor() {
    return `Bag color: ${this.color}`;
  }
}
// CREATE OBJECTS
const nike = new Shoes("Nike", 30000, 42);
const gucci = new Bag("Gucci", 50000, "Black");
// DISPLAY SHOES
console.log("SHOES");
console.log(nike.showDetails());
console.log(nike.showSize());
// DISPLAY BAG
console.log("BAG");
console.log(gucci.showDetails());
console.log(gucci.showColor());

class Product{
  constructor(name,price){
    this.name = name;
    this.price = price;
  }
    getDetails(){
      return `${this.namee}cost${this.price}`;
    }
  getDiscountedPrice(){
    return this.price - (this.price * 10 / 100);
  }
}
const produc1 = new Product("Nike",30000);
const produc2 = new Product("Adidas",45000);
console.log(produc1.getDiscountedPrice());
console.log(produc2.getDiscountedPrice());

class BankAccount {
  #balance = 0;
  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
    }
  }
  withdraw(amount) {
    if (amount > 0 && amount <= this.#balance) {
      this.#balance -= amount;
    }
  }
  get balance() {
    return this.#balance;
  }
}
const amount1 = new BankAccount();

amount1.deposit(10000);
amount1.withdraw(3000);
console.log(amount1.balance);

