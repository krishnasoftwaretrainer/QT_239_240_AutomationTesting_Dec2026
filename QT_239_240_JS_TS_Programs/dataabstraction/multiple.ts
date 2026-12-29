interface Parent1 
{
    Father1():void;
}

interface Parent2
{
    Father2():void;
}

class Child implements Parent1,Parent2
{
    Father1():void
    {
console.log("I am your Father-1")
    }

    Father2():void
    {
    console.log("I am your Father-2")

    }

    public Son():void
    {
        console.log("I am your Son")
    }
}

let ch=new Child();
ch.Father1();
ch.Father2();
ch.Son();