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