// 🧠 Practice Assignment:

// 1

let numbers = [2, 4, 6, 8, 10];

for(num of numbers){
    console.log(num * 2)
};


// 2
let myName = "Mehedi";

for(char of myName){
    console.log(char)
};

// 3
const user = {
    name: 'Mehedi Hasan Maruf',
    age: 22,
    prof: 'Digital Marketing Expert'
};


for(let [key, value] of Object.entries(user) ){
    console.log(key + ' : ' + value)
};