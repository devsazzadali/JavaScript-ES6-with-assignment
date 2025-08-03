// function checkCondition(isArray){
//     return isArray.filter(({age = 18, country = "Bangladesh"})=> age > 18 && country === "Bangladesh").map(({name, age, country})=>{
//         return `
//         User Card: 

//         Name   : ${name}
//         Age    : ${age}
//         Country: ${country}
//         `
//     }).join('\n')

// };





// const users = [
//   { name: "Tania", age: 22, country: "Canada" },
//   { name: "Hasan", age: 21, country: "Bangladesh" },
//   { name: "Lucky", country: "Bangladesh" },
//   { name: "Niloy", age: 30, country: "Bangladesh" },
//   { name: "Eva", age: 17, country: "Bangladesh" }
// ];


// const result = checkCondition(users);

// console.log(result);


// ----------------------------------------------------------

// const users = [
//   { name: "Tania", age: 22, country: "Canada" },
//   { name: "Hasan", age: 21, country: "Bangladesh" },
//   { name: "Lucky", country: "Bangladesh" },
//   { name: "Niloy", age: 30, country: "Bangladesh" },
//   { name: "Eva", age: 17, country: "Bangladesh" }
// ];

// const result = users.find(({age = 0})=> age > 22)
// console.log(result.name + " : " + result.age);

// const results = users.some(({age = 0})=> age > 22)
// console.log(results);

// const myResults = users.every((user)=> user.age > 10)



// -------CallBAck------------
// function great(name){
//   console.log("Hello " + name)
// };

// function processUser(callback){
//   const name = "Mehedi";
//   callback(name);
// };


// processUser(great);

// // ------Higher order Function ----------

// function calculator(oparation){
//   return function(a,b){
//     return oparation(a, b)
//   }
// };


// const add = (a , b)=> a + b;

// const doAdd = calculator(add);
// console.log(doAdd(4,5)); // 9
// // Close

// function sayHello(name) {
//   return `Hello, ${name}`;
// }

// function greetUser(callback) {
//   const result = callback("Tithy");
//   console.log(result);
// }

// greetUser(sayHello); //Output : Hello Tithy


// // -----------------------------------

// function doSomething(callback) {
//   const result = callback(5);
//   console.log(result); // 25
// }


// const square = (a)=> a * a; 

// doSomething(square);
// // Done

// // ---------------------
// function operationRunner(a, b, operationCallback) {
//     return operationCallback(a, b)
// }

// const multiply = (x, y) => x * y;

// const result = operationRunner(4, 5, multiply); 
// console.log(result); // Output: 20


// function outerFunction(){
//   let counter = 10;

//   function innerFunction(){
//     counter--;
//     console.log(counter);
//   }
//   return  innerFunction;
// }


// const count = outerFunction();

// const interval = ()=>{
//   setInterval(()=>{
// count();
// }, 1000)
// }

// interval();

// const check = count() === 0;

// if(!check){
//   clearInterval(interval)
// }

// -------SIMPLE Project---------


// const displayCount = document.getElementById("displayCount");

// function outerFunction(){
//   let counter = 300;

//   function innerFunction(){
//     counter--;
//     // console.log(counter);
//     displayCount.innerText = counter;

//     return counter;
//   }

//   return innerFunction;
// }

// const count = outerFunction();

// const interVald = setInterval(()=>{
//   const result  = count();
  
//   if(result === 0){
//     clearInterval(interVald);
//   }
// },1000);

// -------SIMPLE Project- Done--------


// ----✅ Assignment 1: Basic Closure----

// একটা function বানাও: greetPerson(name)
// যেটা return করবে আরেকটা function
// সেই returned function call করলে output দেখাবে: Hello, [name]

// const greetPerson = (name)=>{
//   function gratings(){
//     console.log(`Hello, ${name}`)
//   }

//   return  gratings;
// }

// const greetMehedi = greetPerson("Mehedi");
// greetMehedi(); // Output: Hello, Mehedi


// Done

// একটা counter() function বানাও যেটা:
// - প্রথমবার call করলে 1 return করবে
// - দ্বিতীয়বার করলে 2
// - এভাবে বাড়তেই থাকবে...


// const counter = ()=>{
//   let counter = 0;

//   function innerFunction(){
//     counter++
//     return counter;
//   }

//   return innerFunction;
// }


// const myCounter = counter();
// console.log(myCounter()); // 1
// console.log(myCounter()); // 2
// console.log(myCounter()); // 3

// // -----------------------
// // একটা function: createSecret(secret)
// // return করবে আরেকটা function যেটা secret print করবে
// // কিন্তু বাইরের দুনিয়া secret দেখতে পাবে না

// const createSecret = (secret)=>{
//   return function(){
//     console.log(secret)
//   }
// }

// const mySecret = createSecret("I love JavaScript!");
// mySecret(); // Output: I love JavaScript!


// -------------------------
// 1-
function reminder(){
  return setTimeout(()=>{
    console.log("Take a break!");
  },3000)
}

// Output:
// reminder();

// 2-
function startCounting(){
  let counter = 0;

  const interVald = setInterval(()=>{
    counter++;
    console.log(counter)
    if(counter === 10){
      clearInterval(interVald);
    }
  }, 1000)
};


// startCounting();

// 3


function launchTimer(start){
  let counter = start;

  const secondInterVald = setInterval(()=>{
    counter--;
    console.log(counter);
    counter--;
    if(counter === 0){
      clearInterval(secondInterVald);
      console.log("🚀 Launch Successful!");
    }
  },1000)
}

launchTimer(20);