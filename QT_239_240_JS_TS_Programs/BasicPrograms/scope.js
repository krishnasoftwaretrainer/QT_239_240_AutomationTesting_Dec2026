"use strict";
// let num1:number=20;  //Global Scope 
// console.log(`Global: Num1: ${num1}`); //20
// function fun1()
// {
//     let num2:number=30;  //Function Scope
//     console.log(`Function: Num2: ${num2}`)
// }
// fun1();
// if(true)
// {
//     let num3:number=40;  //Block Scope 
//     console.log(`Block: Num3: ${num3 }`); //40
// }
// var num1:number=22;//Declaration
// var num1:number=33;//Re-Declation
// num1=44; //Re-Initialization
// let num1:number=22;//Declaration
// //let num1:number=33;  //Not Possible
// num1=44; //Re-Initialization
// const num1:number=22;//Declartion
//const num1:number=33;//Not Possible
//num1=44; //Not Possible
//Error: Cannot assign to 'num1' because it is a constant.
//Function Scope
function sampfunction() {
    var num1 = 22; //Function
    console.log(num1);
    if (true) {
        let num2 = 33; //Block
        num2 = 44;
        console.log(num2);
        console.log(num1);
        const num3 = 55;
        // num3=66;
        console.log(num3);
    }
    //console.log(num2);//Outside Block:Not Possible
    //console.log(num3);
}
sampfunction();
//console.log(num1); //Not Possible 
function addition() {
    var num5, number = 44;
}
