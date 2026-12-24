//Single Dimensional Array

//let htno1:number=101,102,103;//Normal Variable
declare var process: any;
let htno:number[]=[101,102,103,104,105,106,107,108]; //htno is array variable.
//SR MC or MR SC

//console.log(htno); 
//process.stdout.write(htno+"    ");

// for(let i=0;i<7;i++)
for(let i=0;i<htno.length;i++)
{
    //console.log(htno[i]);
    process.stdout.write(htno[i]+"    ");
}
