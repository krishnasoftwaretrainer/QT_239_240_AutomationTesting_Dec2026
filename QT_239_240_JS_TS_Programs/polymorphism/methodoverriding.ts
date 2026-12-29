class RBI //Parent 
{
    public rateofintrest():void
    {
        console.log(`RBI Rate Of Intrest: 5%`)

    }
}

class SBI extends RBI //Child-1
{
    public rateofintrest():void
    {
        console.log(`SBI Rate Of Intrest: 6%`)

    }

}

class HDFC extends RBI //Child-2
{
  public rateofintrest():void
    {
        console.log(`HDFC Rate Of Intrest: 7%`)

    }  
}

class ICIIC extends RBI //Child-3
{
    public rateofintrest():void
    {
        console.log(`ICICI Rate Of Intrest: 8%`)

    }
}

let sbi=new SBI();
sbi.rateofintrest();
console.log(`================`);

let hdfc=new HDFC();
hdfc.rateofintrest();
console.log(`================`);

let icici=new ICIIC();
icici.rateofintrest();


