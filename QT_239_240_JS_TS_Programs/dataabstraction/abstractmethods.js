"use strict";
class RBI //abstract class
 {
    bankTimings() {
        console.log('Bank Timings: 9AM to 5PM');
    }
}
class SBI extends RBI //Normal Child Class
 {
    rateofintrest() {
        console.log('SBI Rate Of Intrest:6%');
    }
}
let sbi = new SBI();
sbi.rateofintrest();
sbi.bankTimings();
