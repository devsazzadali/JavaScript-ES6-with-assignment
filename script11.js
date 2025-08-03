// function printEntries(fruits){

//     for(const [index, value] of fruits.entries()) {
//         console.log(index + " " + value)
//     }
// }



// printEntries(["Mango", "Apple", "Banana", "Licchi"]);


// -------------------------------

// function makeArrayFromString(str){
//     return Array.from(str);
// }

// console.log(makeArrayFromString("Sazzad Ali"))






// // -----------------------------
// const names = ["Mehedi", "Sazzad", "Hasan", "Taj"];

// const keys = names.keys();

// for(let key of keys){
//     console.log('Index: ' + key);
// }



// // Assignment 1
// // একটি অ্যারে বানাও যার মধ্যে কয়েকটি নাম্বার থাকবে।
// const myArray = [1,2,4,6,8,90,5,3,5,6,34,12,3,31,34,56,78]

// // find() ব্যবহার করে এমন প্রথম নাম্বার বের করো যেটা ৫০ এর বেশি।
// let result = myArray.find((num)=> num > 50 );
// console.log(result);


// // extra 
// const newResult = myArray.find((num, index, arr)=>{
//     console.log(`Item: ${num > 50}, Index: ${index > 10}, Full Array: ${arr.includes(50)}`);
// })



// Assignment 2

// findIndex() ব্যবহার করে বের করো প্রথম এমন নাম্বার কোন 
// ইনডেক্সে আছে যেটা ১০০ এর চেয়ে বড়।

// const numbers = [5, 12, 8, 130, 44];

// const result = numbers.findIndex((num)=> num > 100);
// console.log(result);

// -----------------------------------------------------------

// 🔹 Assignment 1:

// const myArray = [12, 5, 8, 130, 44, 9, 3];

// const result = myArray.filter( num => num > 10);

// console.log(result);

// // 🔹 Assignment 2:
// const newArr = [1, 4, 9, 16];

// const results = newArr.map( num => Math.sqrt(num))
// --------------

// 🔹 Assignment 1:

// নিচের অ্যারে থেকে সব সংখ্যার গুণফল বের করো
// const nums = [1, 2, 3, 4, 5];

// const result = nums.reduce((current, previous)=> current * previous)

// console.log(result);



// 🔹 Assignment 2:
// নিচের অ্যারে থেকে সব বয়সের যোগফল বের করো
// const people = [
//   { name: "Mehedi", age: 21 },
//   { name: "Sazzad", age: 18 },
//   { name: "Taj", age: 20 }
// ];

// const totalAge = people.reduce((current, next)=>{
//    return current + next.age
// }, 0);

// console.log(totalAge);




// ---------------------------

// // 🔸Assignment Time:
// // 1️⃣ নিচের অ্যারে থেকে চেক করো, সেখানে কি কমপক্ষে একটি সংখ্যা ১০০ এর বেশি আছে কি না:

// const nums = [10, 30, 150, 40, 5];
// const result = nums.some( a => a > 100 );
// console.log(result);

// // 2️⃣ আরেকটি অ্যারে দিয়ে চেক করো, সবগুলো সংখ্যাই কি ধনাত্মক (positive) কি না:

// const points = [5, 12, 7, 3, 0];
// const results = points.every(a => a >= 0);
// console.log(results)

// -----------------------------

// One

// const arr = [45, 2, 89, 12, 9];

// const result = arr.sort((a,b)=> b - a)
// console.log(result);

// // two
// const names = ["Sazzad", "Mehedi", "Taj", "Arifa"];

// const results = names.sort();
// console.log(results);

// ----------------------

// 🔸Assignment:
// 1️⃣ নিচের অ্যারে থেকে flat() ব্যবহার করে সবগুলো নাম্বার এক লেভেলে আনো:

// const numbers = [1, 2, [3, 4], [5, [6, 7]]];

// const result = numbers.flat(2);

// console.log(result);

// const phrases = ["Good Morning", "Good Night"];
// // প্রত্যেক ওয়ার্ড আলাদা করে দেখাও

// const results = phrases.flatMap( word=> word.split(""))

// console.log(results);