"use strict";
function addition() {
    let num1 = 20;
    let num2 = 30;
    console.log(`Addition: ${num1 + num2}`);
}
function substraction() {
    let num1 = 20; //num1 is variable
    let num2 = 30; //30 is static value
    console.log(`Substraction: ${num1 - num2}`);
}
//With Parameter Function
function multiplication(num1, num2) {
    console.log(`multiplication: ${num1 * num2}`);
}
function division() {
    let num1 = 30; //num1 is variable
    let num2 = 10; //30 is static value
    let div = num1 / num2;
    return div;
}
addition(); //Calling
substraction(); //-10
multiplication(20, 30); //600
substraction(); //-10
multiplication(10, 10); //100
console.log(`Division: ${division()}`);
