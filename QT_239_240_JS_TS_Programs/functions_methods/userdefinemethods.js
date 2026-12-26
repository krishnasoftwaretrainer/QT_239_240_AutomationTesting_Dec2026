"use strict";
class userdefine {
    //Without parameters and without return type 
    addition() {
        let num1 = 22;
        let num2 = 11;
        let sum = num1 + num2;
        console.log(`Addition: ${sum}`);
    }
    //Without parameters and with return type
    substraction() {
        let num1 = 22;
        let num2 = 11;
        let sub = num1 - num2;
        return sub;
    }
    //With parameters and without return type
    multiplication(num1, num2) {
        let product = num1 * num2;
        console.log(`Multiplication: ${product}`);
    }
    //With parameters and with return type
    division(num1, num2) {
        let quotient = num1 / num2;
        return quotient;
    }
    //Optional Parameter
    details(name, htno, result) {
        console.log(`Name:${name}`);
        console.log(`HTNO:${htno}`);
        console.log(`Result:${result}`);
    }
}
let user = new userdefine(); //Object Creation
// user.addition(); //WOP WOR
// console.log(`Substraction: ${user.substraction()}`); //WOP WR
// user.multiplication(22,11); //WP WOR
// let division=user.division(22,11); //WP WR
// console.log(`Division: ${division}`);
user.details('Krishna', 101, true);
user.details('Ramesh', 102); //Expected 3 arguments, but got 2.
user.details('Suresh', 103, true);
user.details('Naresh', 104);
user.details('Ganesh', 105, true);
