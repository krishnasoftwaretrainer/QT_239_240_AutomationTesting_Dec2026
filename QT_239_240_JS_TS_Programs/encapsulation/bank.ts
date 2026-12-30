class customer
{

    private accnum:number=101;
    private accname:string="Krishna";
    private balance:number=999.56;

    details()
    {
        console.log(`Account Number: ${this.accnum}`);
       console.log(`Account Name: ${this.accname}`);
        console.log(`Balance: ${this.balance}`);
    }

}

let cust=new customer();
cust.details();