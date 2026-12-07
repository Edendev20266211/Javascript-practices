//FUNCTION PART 1
//Q1
function sayHello(){
    console.log(`Hello world`);
}
sayHello();
sayHello();
sayHello();

//Q2
function greet(name){
    //console.log(`Good morning ${name}`);
    return `Good morning ${name}`;
}
const hello = greet("Eden");
console.log(hello);
//greet("Eden");
//greet("Maple");
//greet("Cyusa");

//Q3
function square(n) {
    return n * n;
}
function cube(n){
    return n * n * n; 
}
console.log(square(3) + cube(2))

//Q4 
function evenNumber(n){
    return n % 2 ===0;
}
console.log(evenNumber(2));
console.log(evenNumber(3));

//Q5 
//function declaration
function area1(width, height) {
    return width * height;
}
console.log(area1(3, 2));
//function expression
const area2 = function(width, height) {
    return width * height;
};
console.log(area2(7,6));
//arrow function
const area3 = (width, height) => width * height;
console.log(area3(5, 4));