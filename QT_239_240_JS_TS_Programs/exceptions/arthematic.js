"use strict";
try {
    const a = 10;
    const b = 0;
    if (b === 0) {
        throw new Error('Cannot divide by zero');
    }
    console.log(`Division: ${a / b}`); //5
}
catch (error) {
    console.log("Error:", error.message);
}
finally {
    console.log('Program Executed');
}
