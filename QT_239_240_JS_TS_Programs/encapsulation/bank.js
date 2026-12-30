"use strict";
class customer {
    accnum = 101;
    accname = "Krishna";
    balance = 999.56;
    details() {
        console.log(`Account Number: ${this.accnum}`);
        console.log(`Account Name: ${this.accname}`);
        console.log(`Balance: ${this.balance}`);
    }
}
let cust = new customer();
cust.details();
