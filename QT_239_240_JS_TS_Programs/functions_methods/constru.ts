class constructorex
{
    // constructor() //Without Parameter
    // {
    //     console.log('I am Constructor');
    // }

    // method()
    // {
    //     console.log('I am Method');
    // }

    //With Parameter Constructor
    constructor(name:string,htno:number)
    {
        console.log(`Name:${name}`);
        console.log(`HTNO:${htno}`);
    }
}

let cons=new constructorex('Krishna',101);
//cons.method();
