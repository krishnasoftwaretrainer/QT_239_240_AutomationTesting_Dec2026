"use strict";
//Calculator:+ - * / %:  10 20:30 -10 200 0 10
const num1 = 10;
const num2 = 20;
console.log('CALCULATOR');
console.log('1.Addition');
console.log('2.Subtraction');
console.log('3.Multiplication');
console.log('4.Division');
console.log('5.Modulus');
const option = 6;
switch (option) {
    case 1:
        {
            const sum = num1 + num2;
            console.log(`Addition:${sum}`);
            break;
        }
    case 2:
        {
            const sub = num1 - num2;
            console.log(`Substraction:${sub}`);
            break;
        }
    case 3:
        {
            const mul = num1 * num2;
            console.log(`Multiplicaton:${mul}`);
            break;
        }
    case 4:
        {
            const div = num1 / num2;
            console.log(`Division:${div}`);
            break;
        }
    case 5:
        {
            const mdiv = num1 % num2;
            console.log(`Modulos:${mdiv}`);
            break;
        }
    default:
        {
            console.log('Your Option b/w 1 to 5 only');
        }
}
