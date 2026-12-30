class customer1
{
    private accnum:number=101;
    private accname:string="Krishna";
    private balance:number=999.56;

    getaccnum():number
    {
        return this.accnum;
    }

    getaccname():string
    {
        return this.accname;
    }

    getbalance():number
    {
        return this.balance;
    }
   
    setbalance(balance:number)
    {
        this.balance=balance;
    }
}

class employee1
{

    customerdeatils()
    {
        let cust1=new customer1();
        console.log(cust1.getaccnum());
        console.log(cust1.getaccname());
        console.log(`Old Balance: ${cust1.getbalance()}`);
        cust1.setbalance(5999.56);
        console.log(`Updated Balance: ${cust1.getbalance()}`);
        
    }

}

let emp1=new employee1();
emp1.customerdeatils();