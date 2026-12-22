declare var process: any;
for(let i=1;i<=10;i++)//1<=10T 2<=10T 3T 4T 5T 6T
{
    //if(i==5)//1==5F 2==5F 3F 4F 5T 6F
    if(i>=5) //5>=5T 6>=5T 7>=5T 8>=5T
    {
        //break;
        continue;
    }
    console.log(i); //1 2 3 4 6 7 8 9 10
    //process.stdout.write(i+"    ");
}