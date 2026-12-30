try
{
    const a:number=10;
    const b:number=0;

    if(b===0)
    {
        throw new Error('Cannot divide by zero')
    }
    console.log(`Division: ${a/b}`); //5
}
catch(error)
{
    console.log("Error:", (error as Error).message);
}

finally
{
    console.log('Program Executed');
}