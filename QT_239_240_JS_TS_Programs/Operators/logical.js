"use strict";
let a = true;
let b = true;
b = false;
a = true;
// console.log(`AND: ${a&&b}`); //true false false false
// console.log(`OR: ${a||b}`); //true true true false
console.log(`Not:a: ${!a}`); //true false
console.log(`Not:b: ${!b}`); //true true
console.log(`Not:AND: ${!(a && b)}`); //true
console.log(`Not:OR: ${!(a || b)}`); //false
