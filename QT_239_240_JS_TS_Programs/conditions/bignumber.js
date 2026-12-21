"use strict";
//find biggest of given three numbers
//10 20 30   10 30 20  30 20 10
const a = 10;
const b = 20;
const c = 30;
if (a > b) //30>20T 10>30F 10>20F
 {
    if (a > c) //30>10T
     {
        console.log(`a is big number a=${a},b=${b},c=${c}`);
    }
}
else if (b > c) //30>20T 20>30F
 {
    console.log(`b is big number a=${a},b=${b},c=${c}`);
}
else {
    console.log(`c is big number a=${a},b=${b},c=${c}`);
}
