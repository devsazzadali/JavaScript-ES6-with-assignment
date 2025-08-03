// Level 1:


// 1
// const myArr = [1,2,3,4,5,6,7,8,9];

// const newArr = [...myArr, 10,11,12];

// console.log(newArr);


// 2

// function myFun(...number){
//   return number.reduce((a, b)=> a + b)
// };

// console.log(myFun(2,4,3,4,5));

// Level 2
// 3

// const user = { name: "Mehedi", age: 22, skill: "Marketing" };

// const {name, ...others} = user;


// console.log(name);
// console.log(others);


// 4
// function myFunc(first, ...rest){
//     console.log(first);
//     console.log(rest);
// };


// myFunc('Mehedi', 'Marketer', 'CEO', 'Boss');

// ✅ Level 3: Bonus

// 5
const myObjOne = {
    name: 'Mehedi',
    age: 22,
    prof: 'Digital Marketing Expert'
};


const myObjTwo = {
    ...myObjOne,
    location: 'Saidpur',
    age: 25 // Overwrites previous age
};


console.log(myObjTwo);