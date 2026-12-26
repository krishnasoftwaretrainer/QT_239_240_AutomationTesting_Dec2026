export class calculator {
    addition() {
        let num1 = 30; //Variables
        let num2 = 30;
        console.log(`Addition: ${num1 + num2}`);
    }
    static substraction() {
        let num1 = 40; //Variables
        let num2 = 30;
        console.log(`Substraction: ${num1 - num2}`);
    }
    static display() {
        calculator.substraction();
    }
    multiplication() {
        let num1 = 40; //Variables
        let num2 = 30;
        console.log(`Multiplication: ${num1 * num2}`);
    }
}
export class multiply extends calculator {
    multiplyMethod() {
        this.multiplication(); //Accessing protected method of parent class
    }
}
// let cal =new calculator(); //Object Creation 
// cal.addition();
// calculator.display(); //clasname.methodname()
// //cal.multiplication(); //Error: Property 'multiplication' is protected and only accessible within class 'calculator' and its subclasses.
// let mult =new multiply(); //Object Creation 
// mult.multiplyMethod(); //Accessing protected method of parent class through child class
