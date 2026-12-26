"use strict";
class GrandParent {
    GParent() {
        console.log('I am your Grand Parent');
        console.log('Cycle');
    }
}
class Parent extends GrandParent {
    Father() {
        console.log('I am your Father');
        console.log('Bike');
    }
}
class Child extends Parent {
    Son() {
        console.log('I am your Son');
        console.log('Car');
    }
}
let gp = new GrandParent();
gp.GParent();
console.log("===================");
let pp = new Parent();
pp.GParent();
pp.Father();
console.log("===================");
let ch = new Child();
ch.GParent();
ch.Father();
ch.Son();
