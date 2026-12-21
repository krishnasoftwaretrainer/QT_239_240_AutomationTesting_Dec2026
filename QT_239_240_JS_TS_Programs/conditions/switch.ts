//Calculator:+ - * / %:  10 20:30 -10 200 0 10

const num1:number=10;
const num2:number=20;

console.log('CALCULATOR');
console.log('1.Addition');
console.log('2.Subtraction');
console.log('3.Multiplication');
console.log('4.Division');
console.log('5.Modulus');

const option:number=6;

switch(option)
{
    case 1:
        {
            const sum:number=num1+num2;
            console.log(`Addition:${sum}`);
            break;         
        }
        case 2:
        {
            const sub:number=num1-num2;
            console.log(`Substraction:${sub}`);
            break;
        }
        case 3:
        {
            const mul:number=num1*num2;
            console.log(`Multiplicaton:${mul}`);
            break;
        }
        case 4:
        {
            const div:number=num1/num2;
            console.log(`Division:${div}`);
            break;
        }
        case 5:
        {
            const mdiv:number=num1%num2;
            console.log(`Modulos:${mdiv}`);
            break;
        }
        default:
        {
            console.log('Your Option b/w 1 to 5 only')
        }
}