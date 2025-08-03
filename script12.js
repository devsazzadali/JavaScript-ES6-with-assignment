// const config = {
//   user: {
//     name: "Sazzad",
//     preferences: {
//       theme: null,
//     },
//   },
// };

// const selectedTheme = config.user?.preferences?.theme ?? "light"; //this - only null or undefined
// const city = config.user?.address?.city ?? "Not Provided"; //this -only null or undefined
// const age = config.user.age || 25; //this-  or other

// console.log("Theme:", selectedTheme);
// console.log("City:", city);
// console.log("Age:", age);
// // 5 error hoto

// --------------------------

// function createUserCard(name, age = 18, country = "Bangladesh") {
//   // return template string
//     return `Name: ${name}, Age: ${age}, ${country}`;
// };

// console.log(createUserCard("Lucky"))

// ----------------------------------------

// const generateUserCard = ({name, age = 18, country = "Bangladesh"})=> `Name: ${name}, 
// age: ${age}, 
// country: ${country}`


// const user1 = { name: "Tania", age: 22, country: "Canada" };
// const user2 = { name: "Hasan" };


// console.log(generateUserCard(user1));
// console.log(generateUserCard(user2));

// ------------------
// function generateUserCards(usersArray){
//   return usersArray.map(({name, age = 18, country = "Bangladesh"})=>{
//     return `
//     🧾 User Card
//       Name   : ${name}
//       Age    : ${age}
//       Country: ${country}

//     `
//   }).join('\n')
// };


// const users = [
//   { name: "Tania", age: 22, country: "Canada" },
//   { name: "Hasan" },
//   { name: "Lucky", country: "India" },
// ];

// console.log(generateUserCards(users));

// -------------------------------


// function generateFilteredUserCards(usersArray){
//   return usersArray.filter((user)=>{
//   if(user.age > 18 && user.country === "Bangladesh" ){
//     return `
//     🧾 User Card
//     Name   : ${user.name}
//     Age    : ${user.age}
//     Country: ${user.country}

//     `
//   }
// })
// }

// console.log(results());



// const users = [
//   { name: "Tania", age: 22, country: "Canada" },
//   { name: "Hasan", age: 21, country: "Bangladesh" },
//   { name: "Lucky", country: "Bangladesh" },
//   { name: "Niloy", age: 30, country: "Bangladesh" },
//   { name: "Eva", age: 17, country: "Bangladesh" }
// ];


// -------------------------------------------------
function generateFilteredUserCards(usersArray){
  return usersArray.filter(({age = 18, country = "Bangladesh"})=>age > 18 && country === "Bangladesh", ).map(({name, age, country})=>{
 return `
 Name   : ${name}
 Age    : ${age}
 Country: ${country}
 `
  }).join('\n')
}
 




const users = [
  { name: "Tania", age: 22, country: "Canada" },
  { name: "Hasan", age: 21, country: "Bangladesh" },
  { name: "Lucky", country: "Bangladesh" },
  { name: "Niloy", age: 30, country: "Bangladesh" },
  { name: "Eva", age: 17, country: "Bangladesh" }
];

console.log(generateFilteredUserCards(users));
