// CLASSES PRACTICES
//Q1 and Q2
class Car{
    constructor(brand,model,year){
this.brand = brand;
this.model = model;
this.year = year;
    }
    describe(){
        return `${this.brand} is ${this.model} made in ${this.year}`;
    }
    age() {
  return 2026 - this.year;
}
}
const car1 = new Car("Toyota", "Prius", 2022);
const car2 = new Car("BMW", "3 Series", 2019);
const car3 = new Car("Mercedes-Benz", "C-Class", 2020);;
console.log(car1.describe());
console.log(car2.describe());
console.log(car3.describe());
console.log(car1.age());
console.log(car2.age());
console.log(car3.age());

//Q3 and Q4
class Circle {
  constructor(radius) {
    this.radius = radius
   
  }
  area() {
  return Math.PI * this.radius * this.radius;
}
 circumference() {
  return 2 * Math.PI * this.radius;
}
static fromDiameter(d) {
  return new Circle(d / 2);
}
}
//const circle1 = new Circle(5);
const circle1 = Circle.fromDiameter(10);
//console.log(circle1.area().toFixed(2));
//console.log(circle1.circumference().toFixed(2));
console.log(circle1.radius);
console.log(circle1.area());

//Q5
class Counter {
  #count = 0;
  increment() {
    this.#count++;
  }
  decrement() {
    if (this.#count > 0) {
      this.#count--;
    }
  }
  reset() {
    this.#count = 0;
  }
  get value() {
    return this.#count;
  }
}
const counter = new Counter();
counter.increment();
counter.increment();
counter.increment();
console.log(counter.value);
counter.decrement();
console.log(counter.value);
counter.reset();
console.log(counter.value); 

//Q6
class Product {
    constructor(name, price, stock){
        this.name = name;
        this.price = price;
        this.stock = stock;
    }
    sell(qty){
        if(qty > 0 && qty <= this.stock){
            this.stock -= qty;
        }
    }
    restock(qty){
        if(qty > 0){
            this.stock += qty;
        }
    }
    get isAvailable(){
        return this.stock > 0;
    }
}
const product1 = new Product("Shoes", 25000, 10);
product1.restock(5);
console.log(product1.stock); 
console.log(product1.isAvailable);

//Q7 inheritance extend 
class Animal {
    speak() {
        return "Animal makes a sound";
    }
}
class Dog extends Animal {
    speak() {
        return "Dog says Woof!";
    }
}
class Cat extends Animal {
    speak() {
        return "Cat says Meow!";
    }
}
const animals = [
    new Animal(),
    new Dog(),
    new Cat()
];
animals.forEach(animal => {
    console.log(animal.speak());
});

//q8
class Shape {
    area() {
        return 0;
    }
}
class Rectangle extends Shape {
    constructor(width, height) {
        super();
        this.width = width;
        this.height = height;
    }
    area() {
        return this.width * this.height;
    }
}
class Triangle extends Shape {
    constructor(base, height) {
        super();
        this.base = base;
        this.height = height;
    }
    area() {
        return (this.base * this.height) / 2;
    }
}
// Create an array of shapes
const shapes = [
    new Rectangle(10, 5),
    new Triangle(8, 6),
    new Rectangle(4, 3)
];
// Calculate the total area
function totalArea(shapes) {
    return shapes.reduce((sum, shape) => {
        return sum + shape.area();
    }, 0);
}
// Display the result
console.log(totalArea(shapes));

//Q9

// PARENT CLASS: Song
class Song {
    constructor(title, artist, duration) {
        this.title = title;
        this.artist = artist;
        this.duration = duration;
    }
    get details() {
        return `${this.title} by ${this.artist}`;
    }
}

// PLAYLIST CLASS
class Playlist {
    constructor(name) {
        this.name = name;
        this.songs = [];
        this.currentIndex = 0;
    }
    // Add a song
    add(song) {
        this.songs.push(song);
        return `${song.title} added to playlist`;
    }
    // Remove a song by index
    remove(index) {
        if (index >= 0 && index < this.songs.length) {
            const removedSong = this.songs.splice(index, 1)[0];
            if (index < this.currentIndex) {
                this.currentIndex--;
            }
            if (this.currentIndex >= this.songs.length) {
                this.currentIndex = Math.max(0, this.songs.length - 1);
            }

            return `${removedSong.title} removed`;
        }
        return "Invalid song index";
    }

    // Move to next song
    next() {
        if (this.songs.length === 0) {
            return "Playlist is empty";
        }

        if (this.currentIndex < this.songs.length - 1) {
            this.currentIndex++;
            return this.currentSong;
        }

        return "You are at the last song";
    }

    // Move to previous song
    previous() {
        if (this.songs.length === 0) {
            return "Playlist is empty";
        }

        if (this.currentIndex > 0) {
            this.currentIndex--;
            return this.currentSong;
        }

        return "You are at the first song";
    }

    // Shuffle songs
    shuffle() {
        for (let i = this.songs.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [this.songs[i], this.songs[j]] =
            [this.songs[j], this.songs[i]];
        }

        this.currentIndex = 0;
        return "Playlist shuffled";
    }

    // Getter: current song
    get currentSong() {
        return this.songs[this.currentIndex] || null;
    }

    // Getter: total duration
    get totalDuration() {
        return this.songs.reduce((total, song) => {
            return total + song.duration;
        }, 0);
    }

    // Getter: number of songs
    get songCount() {
        return this.songs.length;
    }
}


// CREATE SONG OBJECTS
const song1 = new Song("Perfect", "Ed Sheeran", 263);
const song2 = new Song("Hello", "Adele", 295);
const song3 = new Song("Calm Down", "Rema", 240);
const song4 = new Song("Flowers", "Miley Cyrus", 200);


// CREATE PLAYLIST
const myPlaylist = new Playlist("Eden's Favorites");


// ADD SONGS
console.log(myPlaylist.add(song1));
console.log(myPlaylist.add(song2));
console.log(myPlaylist.add(song3));
console.log(myPlaylist.add(song4));

// DISPLAY PLAYLIST INFORMATION
console.log("Playlist:", myPlaylist.name);
console.log("Number of songs:", myPlaylist.songCount);
console.log("Current song:", myPlaylist.currentSong.details);

// NEXT SONG
console.log("Next song:", myPlaylist.next().details);
// PREVIOUS SONG
console.log("Previous song:", myPlaylist.previous().details);
// TOTAL DURATION
console.log("Total duration:", myPlaylist.totalDuration, "seconds");
// REMOVE SONG
console.log(myPlaylist.remove(1));
// SHUFFLE PLAYLIST
console.log(myPlaylist.shuffle());
// DISPLAY FINAL PLAYLIST
console.log("Final songs:", myPlaylist.songs);

//Q11

class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }

    monthlySalary() {
        return this.salary;
    }
}


// MANAGER CLASS
class Manager extends Employee {
    constructor(name, salary, bonus) {
        super(name, salary);
        this.bonus = bonus;
    }

    monthlySalary() {
        return this.salary + this.bonus;
    }
}


// INTERN CLASS
class Intern extends Employee {
    constructor(name, allowance) {
        super(name, allowance);
    }

    monthlySalary() {
        return this.salary;
    }
}


// COMPANY CLASS
class Company {
    constructor(name) {
        this.name = name;
        this.employees = [];
    }
    // Add employee
    addEmployee(employee) {
        this.employees.push(employee);
    }
    // Calculate total monthly payroll
    calculatePayroll() {
        return this.employees.reduce((total, employee) => {
            return total + employee.monthlySalary();
        }, 0);
    }
    // Display all employees
    showEmployees() {
        this.employees.forEach(employee => {
            console.log(
                employee.name,
                employee.monthlySalary(),
                "RWF"
            );
        });
    }
}


// CREATE EMPLOYEES
const employee1 = new Employee("Eden", 300000);
const manager1 = new Manager("Emmy", 600000, 150000);
const intern1 = new Intern("Alice", 120000);
// CREATE COMPANY
const company = new Company("Eden Company");
// ADD EMPLOYEES
company.addEmployee(employee1);
company.addEmployee(manager1);
company.addEmployee(intern1);
// DISPLAY EMPLOYEES
console.log("Company:", company.name);
company.showEmployees();
// CALCULATE PAYROLL
console.log("Total Monthly Payroll:",
    company.calculatePayroll(), "RWF"
);
 

//mini project 7.1 into a classQ12


function feeFor(amount) {
    return Math.ceil(amount * 0.01);
}

class MobileMoneyWallet {
    // Private fields
    #balance = 0;
    #pin;
    #history = [];
    #wrongAttempts = 0;
    #locked = false;

    // Constructor
    constructor(owner, pin) {
        this.owner = owner;
        this.#pin = String(pin);
    }

    // Private method: check PIN
    #checkPin(pin) {
        if (this.#locked) {
            return false;
        }

        if (String(pin) !== this.#pin) {
            this.#wrongAttempts++;

            if (this.#wrongAttempts >= 3) {
                this.#locked = true;
            }

            return false;
        }

        return true;
    }

    // Deposit money
    deposit(amount) {
        if (this.#locked) {
            return "Wallet is locked";
        }

        if (amount <= 0) {
            return "Invalid amount";
        }

        this.#balance += amount;

        this.#history.push({
            type: "Deposit",
            amount: amount,
            fee: 0,
            date: new Date().toLocaleString()
        });

        return `${amount} RWF deposited successfully`;
    }

    // Send money
    send(amount, to, pin) {
        if (!this.#checkPin(pin)) {
            return this.#locked
                ? "Wallet is locked"
                : "Incorrect PIN";
        }

        if (amount <= 0) {
            return "Invalid amount";
        }

        const fee = feeFor(amount);
        const total = amount + fee;

        if (total > this.#balance) {
            return "Insufficient balance";
        }

        this.#balance -= total;

        this.#history.push({
            type: "Send",
            to: to,
            amount: amount,
            fee: fee,
            total: total,
            date: new Date().toLocaleString()
        });

        return `${amount} RWF sent to ${to}. Fee: ${fee} RWF`;
    }

    // Check balance
    balance(pin) {
        if (!this.#checkPin(pin)) {
            return this.#locked
                ? "Wallet is locked"
                : "Incorrect PIN";
        }

        return this.#balance;
    }

    // View transaction history
    statement(pin) {
        if (!this.#checkPin(pin)) {
            return this.#locked
                ? "Wallet is locked"
                : "Incorrect PIN";
        }

        return this.#history.map(transaction => ({
            ...transaction
        }));
    }
}
// Create a wallet
const myWallet = new MobileMoneyWallet("Eden", 1234);
// Test the wallet
console.log(myWallet.deposit(100000));
console.log(myWallet.send(20000, "Emmy", 1234));
console.log(myWallet.balance(1234));
console.log(myWallet.statement(1234));


//mini project 10.1

class Book {
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.isBorrowed = false;
    }
}

class Member {
    constructor(id, name) {
        this.id = id;
        this.name = name;
        this.borrowedBooks = [];
    }
}

class Library {
    constructor() {
        this.books = [];
        this.members = [];
    }

    // Add a book
    addBook(book) {
        this.books.push(book);
        return `${book.title} added successfully`;
    }

    // Register a member
    register(member) {
        this.members.push(member);
        return `${member.name} registered successfully`;
    }

    // Lend a book
    lend(bookId, memberId) {
        const book = this.books.find(book => book.id === bookId);

        const member = this.members.find(
            member => member.id === memberId
        );

        if (!book) {
            return "Book not found";
        }

        if (!member) {
            return "Member not found";
        }

        if (book.isBorrowed) {
            return "Book is already borrowed";
        }

        if (member.borrowedBooks.length >= 3) {
            return "Member cannot borrow more than 3 books";
        }

        book.isBorrowed = true;
        member.borrowedBooks.push(book);

        return `${book.title} lent to ${member.name}`;
    }

    // Return a book
    giveBack(bookId) {
        const book = this.books.find(book => book.id === bookId);

        if (!book) {
            return "Book not found";
        }

        if (!book.isBorrowed) {
            return "This book was not borrowed";
        }

        const member = this.members.find(member =>
            member.borrowedBooks.some(book => book.id === bookId)
        );

        if (member) {
            member.borrowedBooks = member.borrowedBooks.filter(
                book => book.id !== bookId
            );
        }

        book.isBorrowed = false;

        return `${book.title} returned successfully`;
    }

    // Show available books
    available() {
        return this.books.filter(book => !book.isBorrowed);
    }

    // Show library report
    report() {
        const borrowed = this.books.filter(
            book => book.isBorrowed
        );

        const availableBooks = this.available();

        return {
            totalBooks: this.books.length,
            totalMembers: this.members.length,
            borrowedBooks: borrowed.length,
            availableBooks: availableBooks.length
        };
    }
}

// Create library
const library = new Library();

// Create books
const book1 = new Book(1, "Atomic Habits", "James Clear");
const book2 = new Book(2, "Rich Dad Poor Dad", "Robert Kiyosaki");
const book3 = new Book(3, "The Alchemist", "Paulo Coelho");
const book4 = new Book(4, "Think and Grow Rich", "Napoleon Hill");

// Add books
console.log(library.addBook(book1));
console.log(library.addBook(book2));
console.log(library.addBook(book3));
console.log(library.addBook(book4));

// Create members
const member1 = new Member(101, "Eden");
const member2 = new Member(102, "Emmy");

// Register members
console.log(library.register(member1));
console.log(library.register(member2));

// Lend books
console.log(library.lend(1, 101));
console.log(library.lend(2, 101));
console.log(library.lend(3, 101));

// Return a book
console.log(library.giveBack(2));

// Check available books
console.log(library.available());

// Library report
console.log(library.report());


//mini project 10.2

class Person {
    constructor(id, name, age) {
        this.id = id;
        this.name = name;
        this.age = age;
    }
}

// Student inherits from Person
class Student extends Person {
    constructor(id, name, age) {
        super(id, name, age);

        this.courses = [];
    }

    // Add a course to the student's list
    addCourse(course) {
        this.courses.push({
            course: course,
            marks: null
        });
    }

    // Show all courses and grades
    report() {
        return this.courses.map(item => {
            return {
                course: item.course.name,
                grade: item.marks === null
                    ? "Not graded"
                    : item.marks
            };
        });
    }
}

// Teacher inherits from Person
class Teacher extends Person {
    constructor(id, name, age, subject) {
        super(id, name, age);

        this.subject = subject;
        this.courses = [];
    }
}

// Course class
class Course {
    constructor(id, name, teacher) {
        this.id = id;
        this.name = name;
        this.teacher = teacher;
        this.students = [];

        teacher.courses.push(this);
    }

    // Enroll a student
    enroll(student) {
        const alreadyEnrolled = this.students.find(
            item => item.id === student.id
        );

        if (alreadyEnrolled) {
            return "Student already enrolled";
        }

        this.students.push(student);
        student.addCourse(this);

        return `${student.name} enrolled in ${this.name}`;
    }

    // Give marks to a student
    grade(student, marks) {
        const enrolledStudent = this.students.find(
            item => item.id === student.id
        );

        if (!enrolledStudent) {
            return "Student is not enrolled in this course";
        }

        if (marks < 0 || marks > 100) {
            return "Marks must be between 0 and 100";
        }

        const courseRecord = student.courses.find(
            item => item.course.id === this.id
        );

        courseRecord.marks = marks;

        return `${marks} marks given to ${student.name}`;
    }

    // Rank students from highest to lowest marks
    ranking() {
        return this.students
            .filter(student => {
                const record = student.courses.find(
                    item => item.course.id === this.id
                );

                return record.marks !== null;
            })
            .map(student => {
                const record = student.courses.find(
                    item => item.course.id === this.id
                );

                return {
                    name: student.name,
                    marks: record.marks
                };
            })
            .sort((a, b) => b.marks - a.marks);
    }
}

// Create teachers
const teacher1 = new Teacher(1, "Mr. Frank", 35, "JavaScript");
const teacher2 = new Teacher(2, "Mrs. Alice", 30, "Mathematics");

// Create students
const student1 = new Student(101, "Eden", 20);
const student2 = new Student(102, "Emmy", 21);
const student3 = new Student(103, "Joy", 19);

// Create courses
const javascript = new Course(1, "JavaScript", teacher1);
const mathematics = new Course(2, "Mathematics", teacher2);

// Enroll students
console.log(javascript.enroll(student1));
console.log(javascript.enroll(student2));
console.log(javascript.enroll(student3));

console.log(mathematics.enroll(student1));
console.log(mathematics.enroll(student2));

// Give marks
console.log(javascript.grade(student1, 90));
console.log(javascript.grade(student2, 85));
console.log(javascript.grade(student3, 95));

console.log(mathematics.grade(student1, 80));
console.log(mathematics.grade(student2, 92));

// Display ranking
console.log("JavaScript ranking:");
console.log(javascript.ranking());

// Display student report
console.log("Eden's report:");
console.log(student1.report());

// Display teacher's courses
console.log(teacher1.courses);
