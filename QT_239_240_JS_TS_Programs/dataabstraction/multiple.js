"use strict";
class Child {
    Father1() {
        console.log("I am your Father-1");
    }
    Father2() {
        console.log("I am your Father-2");
    }
    Son() {
        console.log("I am your Son");
    }
}
let ch = new Child();
ch.Father1();
ch.Father2();
ch.Son();
