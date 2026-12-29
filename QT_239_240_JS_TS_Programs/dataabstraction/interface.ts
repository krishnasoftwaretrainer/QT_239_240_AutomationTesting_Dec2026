interface RBI  //Parent Class/Interface Class
{
   rateofintrest():void;
   bankTimings():void;

}

class SBI implements RBI 
{

rateofintrest() 
{
        console.log('SBI Rate Of Intrest:6%');
    }  
    
   bankTimings() 
   {
        console.log('Bank Timings: 9AM to 5PM');
    }
}

let sbi=new SBI();
sbi.rateofintrest();
sbi.bankTimings();