class Parent
{
    Father()
    {
        console.log('I am Father');
        
    }
}
    class Child extends Parent  //Single Level 
    {
        Son()
        {
            console.log('I am Son');
        }
    }

    let ch=new Child();
    ch.Father();
    ch.Son();