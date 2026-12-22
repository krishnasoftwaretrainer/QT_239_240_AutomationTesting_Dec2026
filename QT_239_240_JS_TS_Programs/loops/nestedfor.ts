/*
1	2	3	4	5
1	2	3	4	5
1	2	3	4	5
1	2	3	4	5
1	2	3	4	5
*/
/*
*   *   *   *   *
*   *   *   *   *
*   *   *   *   *
*   *   *   *   *
*   *   *   *   *

*/
/*
 declare var process: any;
for(let i=1;i<=5;i++)  //Outer Loop:Rows 5times 1<=5T 2<=5T
{
    for(let j=1;j<=5;j++) //Inner Loop:Columns 
    {
        //console.log(j);
       
    //  process.stdout.write(j+"    "); 
    process.stdout.write(i+"    ");
    //process.stdout.write("  ABCDE  ");

    }
    // process.stdout.write("\n");
    console.log();
}
*/
    /*
//Outer Loop:Rows 5times 1<=5T 2<=5T 3<=5T 4<=5T 5<=5T 6<=5F

//Inner Loop:Columns
    1<=5T 2<=5T 3<=5T 4<=5T 5<=5T 6<=5F
    1<=5T 2<=5T 3<=5T 4<=5T 5<=5T 6<=5F
    1<=5T 2<=5T 3<=5T 4<=5T 5<=5T 6<=5F
    1<=5T 2<=5T 3<=5T 4<=5T 5<=5T 6<=5F
    1<=5T 2<=5T 3<=5T 4<=5T 5<=5T 6<=5F

    */

/*
1
1   2
1   2   3
1   2   3   4
1   2   3   4   5
*/

 declare var process: any;
for(let i=1;i<=20;i++)  //Outer Loop:Rows 5times 1<=5T 2<=5T
{
    for(let j=1;j<=i;j++) //1<=1T 2<=1F 1<=2T 2<=2T 3<=2F
    {
        //console.log(j);
       
    //  process.stdout.write(j+"    "); 
    //process.stdout.write(j+"    ");
    process.stdout.write("  *  ");

    }
    // process.stdout.write("\n");
    console.log();
}