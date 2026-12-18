"use strict";
let a = 20;
let b = 10;
let c = 30;
let d = 40;
console.log((a >= b) && (c <= d)); //true && true:true
console.log((a >= b) || (c <= d)); //true
console.log(`-------------`);
console.log((a <= b) && (c >= d)); //false
console.log((a <= b) || (c >= d)); //false
console.log(`-------------`);
console.log((a == b) && (c != d)); //false
console.log((a == b) || (c != d)); //true
