export class calculator
{
   public addition():void
   //addition() //Non-static/Instance method
    {
        let num1:number=30;  //Variables
        let num2:number=30;
        console.log(`Addition: ${num1+num2}`);
    }

    private static substraction() //static method
    {
        let num1:number=40;  //Variables
        let num2:number=30;
        console.log(`Substraction: ${num1-num2}`);
    }

    public static display()
    {
        calculator.substraction();
    }

    protected  multiplication() //non-static method
    {
        let num1:number=40;  //Variables
        let num2:number=30;
        console.log(`Multiplication: ${num1*num2}`);
    }
}

export class multiply extends calculator
{
    public  multiplyMethod()
    {
        this.multiplication(); //Accessing protected method of parent class
    }
}

// let cal =new calculator(); //Object Creation 
// cal.addition();
// calculator.display(); //clasname.methodname()
// //cal.multiplication(); //Error: Property 'multiplication' is protected and only accessible within class 'calculator' and its subclasses.
 
// let mult =new multiply(); //Object Creation 
// mult.multiplyMethod(); //Accessing protected method of parent class through child class