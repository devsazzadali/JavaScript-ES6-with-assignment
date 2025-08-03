// 1

let city = "Dhaka";
const country = "Bangladesh";

// 2
const car = "Toyota";
// car = "Honda"; Don't Reassign 

// 3

// {
//     let a = 10;  //not -block scope 
//     const b = 20; // not
// }

// console.log(a);
// console(b);


// 4

var x = 5;
let y = 10;
{
    var x = 20; // accsible 
    let y = 30 //diffrend
}

console.log(x); // 20
console.log(y); // 10
 

// Bonus

function calculate(f1,f2){
    return f1 + f2 
};

var x = 10;
const xx = 20;

console.log(calculate(x, xx));


