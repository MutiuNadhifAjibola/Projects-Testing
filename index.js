// let firstName = "Nadhif ";
// let lastName = "Ajibola ";
// let age = 23;
// console.log(firstName + lastName + "is " + age + "years old");

// let hours = 10;
// if (hours >= 11 && hours <= 12) {
//   console.log("Goood morning");
// } else if (hours <= 18 && hours >= 15) {
//   console.log("Good afternoon");
// } else {
//   console.log("good evening");
// }

// let myAccountBalance = 500;
// let myCloth = 700;
// let coupon = 400;
// if (myCloth <= myAccountBalance) {
//   myAccountBalance -= myCloth;
//   console.log("Purchase Sucessfully ");
//   console.log("buy some cloth wit h coupon" + myAccountBalance);
// } else if (myCloth <= myAccountBalance) {
//   console.log("You are too broke bro");
// } else {
//   console.log("You can by with coupon bro");

// let myAccountBalance = 500;
//  let myShoes = 300;
// if (myShoes <= myAccountBalance) {
//   myAccountBalance -= myShoes;
//   console.log("remainingBalce is " + myAccountBalance);
// // }

// let firstName = "Nadhif";
// let age = 23;

// console.log(` my name is :${firstName} my age is ${age} years old`);

// Data type in javascript

// let isStudent = true;
// console.log(typeof isStudent);
// let age = 25;
// console.log(typeof age);
// let firstName = "Nadhif Ajibola";
// console.log(typeof firstName);

//  Operator

//  + ,-, / *

// let student = 40;
// student = student + 1;
// student = student - 1;
// student = student * 2;
// student = student % 3;
// student = student / 2;
// console.log(student);

// let student = 30;
// student += 1;
// student -= 2;
// student /= 2;
// student %= 2;
// console.log(student);
// let student = 30;
// student %= 3;
// console.log(student);
// oparands
// 1.parenthesis ()
// 2.exponents
// 3.multiplication & devision and modulo
// 4.additon and subtraction
const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const countlabel = document.getElementById("countlabel");
let count = 0;

increaseBtn.onclick = function () {
  count++;
  countlabel.textContent = count;
};
decreaseBtn.onclick = function () {
  count--;
  countlabel.textContent = count;
};
resetBtn.onclick = function () {
  count = 0;
  countlabel.textContent = count;
};
