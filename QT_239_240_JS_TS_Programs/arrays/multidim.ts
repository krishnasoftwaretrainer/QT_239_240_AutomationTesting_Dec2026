//Multi Dimensional Array
//Multiple Rows and Multiple Columns
declare var process: any;
let arr:number[][]=[[1,2,3],[4,5,6],[7,8,9]]; //3 Rows and 3 Columns 3*3=9 Elements

for(let i=0;i<arr.length;i++) //Outer Loop:Rows
{
    for(let j=0;j<arr[i].length;j++) //Inner Loop:Columns
    {
        //console.log(arr[i][j]);
         process.stdout.write(arr[i][j]+"    ");
    }
    console.log();
}