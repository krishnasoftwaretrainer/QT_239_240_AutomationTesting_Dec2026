let a:number=20;
let b:number=10;
let c:number=30;
let d:number=40;

console.log((a>=b)&&(c<=d)); //true && true:true
console.log((a>=b)||(c<=d));//true
console.log(`-------------`)

console.log((a<=b)&&(c>=d));//false
console.log((a<=b)||(c>=d));//false
console.log(`-------------`)

console.log((a==b)&&(c!=d)); //false
console.log((a==b)||(c!=d)); //true
