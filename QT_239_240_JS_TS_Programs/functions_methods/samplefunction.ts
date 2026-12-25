//Function-1
function addition():void //without ReturnType
{
    let num1:number=40;  //Variables
    let num2:number=30;
    console.log(`Addition: ${num1+num2}`);
    
}

//With Parameter and With Return Type
function substraction(num1:number,num2:number):number //Without Parameter
{
    console.log(`Substraction: ${num1-num2}`);
    const result:number=num1-num2;
    return result;
}

//With Parameter and Without Return Type

function multiplication(num1:number,num2:number):void  //num1 is parameter
{
    console.log(`multiplication: ${num1*num2}`);
    
}

//Without Parameter and With Return Type
function division():number  //num1 is parameter
{
    let num1:number=30;  //num1 is variable
    let num2:number=10; //30 is static value
   let div:number=num1/num2;
   return div; 
}


addition(); //Calling
console.log(`Substraction: ${substraction(20,30)}`);
//substraction(); //-10
multiplication(20,30); //600

//substraction();//-10
multiplication(10,10);//100
console.log(`Division: ${division()}`);
   