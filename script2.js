// Level 1

// 1 

const myArrowFun = (name)=>{
    return `Hello ${name}`;
};


console.log(myArrowFun("Lucky"));


// 2
const multiply = (a,b)=>{
    return a * b;
};

console.log(multiply(5,7));


// Level 2 \

// 3
const nums = [1,2,3,4,5];

const arrowFunMultiply = ()=>{
    nums.forEach(element => {
    let result = element * 2;
    const value = Array.from(String(result));
    console.log(value);
});
};


arrowFunMultiply();




const evenOrOdd = (para)=>{

    if(para % 2 === 0){
        console.log('Even')
    }else(
        console.log('Odd')
    )
};

evenOrOdd(56);



// Level 3

// 5
const startWithA = (para)=>{

    const need = para.startsWith('A');
    if(need){
        console.log('StratWith A, You Gueassed Right');
    }else{
        console.log("No. You Gueassed Wrong")
    }

};

startWithA('Abu Toha');
startWithA('Nothing to say');