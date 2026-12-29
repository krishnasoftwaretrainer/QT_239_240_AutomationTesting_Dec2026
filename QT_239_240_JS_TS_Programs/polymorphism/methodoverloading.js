"use strict";
class calculator {
    addition(a, b, c) {
        if (c !== undefined) // c is defined
         {
            return a + b + c;
        }
        else {
            return a + b; //c is not defined
        }
    }
}
let cal = new calculator();
// let sum=cal.addition(10,20,30);
let sum = cal.addition(10, 20);
console.log(`Addition:${sum}`);
