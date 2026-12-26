class Parent
{
    Father()
    {
        console.log("I am your Father")
        console.log('Car')
    }
}

class Child1 extends Parent
{
    Son1()
    {
        console.log("I am your Son1")
        
    }
}

class Child2 extends Parent
{
    Son2()
    {
        console.log("I am your Son2")
        
    }
}

class Child3 extends Parent
{
    Son3()
    {
        console.log("I am your Son3")
        
    }
}

let ch1=new Child1();
ch1.Father();
ch1.Son1();
console.log("===========")

let ch2=new Child2();
ch2.Father();
ch2.Son2();
console.log("===========")

let ch3=new Child3();
ch3.Father();
ch3.Son3();
console.log("===========")