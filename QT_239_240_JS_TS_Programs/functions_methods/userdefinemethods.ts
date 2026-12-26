class userdefine
{
    //Without parameters and without return type 

    public addition():void
    {
        let num1:number=22;
        let num2:number=11;
        let sum:number=num1+num2;
        console.log(`Addition: ${sum}`);

    }

    //Without parameters and with return type

    public substraction():number
    {
        let num1:number=22;
        let num2:number=11;
        let sub:number=num1-num2;
        return sub;
    }

    //With parameters and without return type

    public multiplication(num1:number,num2:number):void
    {
        let product:number=num1*num2;
        console.log(`Multiplication: ${product}`);
    }

    //With parameters and with return type

    public division(num1:number,num2:number):number
    {
        let quotient:number=num1/num2;
        
        return quotient;
    }

    //Optional Parameter
    public details(name:string,htno:number,result?:boolean):void
    {
        console.log(`Name:${name}`);
        console.log(`HTNO:${htno}`);
        console.log(`Result:${result}`);
    }
}

let user=new userdefine(); //Object Creation
user.addition(); //WOP WOR
// console.log(`Substraction: ${user.substraction()}`); //WOP WR
// user.multiplication(22,11); //WP WOR
// let division=user.division(22,11); //WP WR
// console.log(`Division: ${division}`);

user.details('Krishna',101,true);
user.details('Ramesh',102); //Expected 3 arguments, but got 2.
user.details('Suresh',103,true);
user.details('Naresh',104);
user.details('Ganesh',105,true);