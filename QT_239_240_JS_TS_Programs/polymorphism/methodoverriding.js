"use strict";
class RBI //Parent 
 {
    rateofintrest() {
        console.log(`RBI Rate Of Intrest: 5%`);
    }
}
class SBI extends RBI //Child-1
 {
    rateofintrest() {
        console.log(`SBI Rate Of Intrest: 6%`);
    }
}
class HDFC extends RBI //Child-2
 {
    rateofintrest() {
        console.log(`HDFC Rate Of Intrest: 7%`);
    }
}
class ICIIC extends RBI //Child-3
 {
    rateofintrest() {
        console.log(`ICICI Rate Of Intrest: 8%`);
    }
}
let sbi = new SBI();
sbi.rateofintrest();
console.log(`================`);
let hdfc = new HDFC();
hdfc.rateofintrest();
console.log(`================`);
let icici = new ICIIC();
icici.rateofintrest();
