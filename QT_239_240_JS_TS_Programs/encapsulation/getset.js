"use strict";
class customer1 {
    accnum = 101;
    accname = "Krishna";
    balance = 999.56;
    getaccnum() {
        return this.accnum;
    }
    getaccname() {
        return this.accname;
    }
    getbalance() {
        return this.balance;
    }
    setbalance(balance) {
        this.balance = balance;
    }
}
class employee1 {
    customerdeatils() {
        let cust1 = new customer1();
        console.log(cust1.getaccnum());
        console.log(cust1.getaccname());
        console.log(`Old Balance: ${cust1.getbalance()}`);
        cust1.setbalance(5999.56);
        console.log(`Updated Balance: ${cust1.getbalance()}`);
    }
}
let emp1 = new employee1();
emp1.customerdeatils();
