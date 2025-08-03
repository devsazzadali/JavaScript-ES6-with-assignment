// // Level

// var JavaScript = {
//     name: "JavaScript",
//     libraries : ['React', 'Angular', 'Vue'],

//     printLibraries: function(){
//         this.libraries.forEach(element => {
//             console.log(`${this.name}, Loves ${element};`)
//         })
//     }
// };


// JavaScript.printLibraries();


// Level 1

// 1
// const person = {
//     name: "Lucky",
//     age: 17,
//     location: 'Rangpur'
// };

// const {name, age} = person;
// console.log(`My Name is ${name}; My age is ${age};`);

// // 2
// const myArray = [5, 10, 15];

// const [first, , thirt] = myArray;

// console.log(`First : ${first}, Thirt : ${thirt}`);

// // Level 2

// //  3

// const user = {
//     id: 101,
//     info: {email: "abc@gmail.com", phone: "01736786875"}
// };

// const {info: {email, phone}} = user;
// console.log(`This is My Gmail: ${email}, and this is my phone number: ${phone}`);

// 4


// const myObj = {
//     name: 'Mehedi',
//     role: 'Marketer'
// };

// const userInfo = ({name, role}) => {
//   return `${name} is a ${role}`;
// };


// const {name, role} = myObj;

// console.log(userInfo({name, role}));


// Level 3:

// 5

const data = {
  products: ["Shirt", "Pant", "Shoe"],
  price: 1200
};
// product[1] এবং price বের করো

const {products: [, Pant], price} = data;

console.log(`This ${Shirt}, Price is: ${price}`);