function addition():void //without ReturnType
{
    let num1:number=20;
    let num2:number=30;
    console.log(`Addition: ${num1+num2}`);
    
}

function substraction() //Without Parameter
{
    let num1:number=20;  //num1 is variable
    let num2:number=30; //30 is static value
    console.log(`Substraction: ${num1-num2}`);
    
}

//With Parameter Function

function multiplication(num1:number,num2:number)  //num1 is parameter
{
    console.log(`multiplication: ${num1*num2}`);
    
}

function division():number  //num1 is parameter
{
    let num1:number=30;  //num1 is variable
    let num2:number=10; //30 is static value
   let div:number=num1/num2;
   return div; 
}


addition(); //Calling
substraction(); //-10
multiplication(20,30); //600

substraction();//-10
multiplication(10,10);//100
console.log(`Division: ${division()}`);
   