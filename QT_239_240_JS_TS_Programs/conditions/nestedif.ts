//Blod Donation:Age:>=18 Weight:>=40

const age:number=12;
const weight:number=35;

if(age>=18)  //Outer 22>=18 T   T  12>=18 F
{
    if(weight>=40)  //Inner55>=40 T 35>=40 F
    {
        console.log('Eligible to Donate Blood');
        //TBS
    }
    else  //Inner 
    {
        console.log("Not Eligible to Donate Blood");
        console.log('Your Weight is <=40kgs');
    }
}
else
{
    console.log("Not Eligible to Donate Blood");
        console.log('Your age is <=18years');
}