abstract class RBI  //abstract class
{
     public abstract rateofintrest():void; //Un-Implemented[No Body]  abstract method

     public bankTimings():void  //Implemented
     {
        console.log('Bank Timings: 9AM to 5PM')
     }
    
}

class SBI extends RBI  //Normal Child Class
{
public rateofintrest():void
{
    console.log('SBI Rate Of Intrest:6%')
}

// public bankTimings():void  //Implemented [OverRiding]
//      {
//         console.log('Bank Timings: 10AM to 6PM')
//      }
}

let sbi=new SBI();
sbi.rateofintrest();
sbi.bankTimings();
