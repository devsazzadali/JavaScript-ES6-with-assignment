// const user = {
//     name: "Mehedi",
//     [Symbol("id")]: 101
// };


// console.log(user)



// // 2
// const id1 = Symbol("same");
// const id2 = Symbol("same");

// // এখানে === দিয়ে চেক করো

// if(id1 === id2){
//     console.log("It's Equal")
// }else{
//     console.log("Not Equal")
// };

// ----------------------

// function discountPrice(price, discount = 10){
//     return price - discount;

// };



// console.log(discountPrice(100, 55));



// ------------------------

// function joinNames(...rest){
//   return  rest.reduce((prev, next)=>{
//     return prev.concat(" ", next);
//   })
// };


// console.log(joinNames("Sazzad", "Mehedi", "Hasan"));


// function joinNames(...rest){
//   return  rest.reduce((prev, next)=>{
//     return prev + " " + next;
//   })
// };


// console.log(joinNames("Sazzad", "Mehedi", "Hasan"));

// const joinNames = (...rest) => rest.join(" ");

// console.log(joinNames("Sazzad", "Mehedi", "Hasan"));

// ----------------------------
// 👉 একটা ফাংশন বানাও checkKeyword নামে, 
// 👉 যেটা ২টা প্যারামিটার নেবে: ১টা মূল টেক্সট, আরেকটা কীওয়ার্ড।

// function checkKeyword(text, keyword){

// // 👉 ফাংশনটি রিটার্ন করবে ঐ কীওয়ার্ডটা টেক্সটে আছে কিনা (true/false)।

//     const keywords = keyword.trim();

//     return text.includes(keywords);
// };


// const result = checkKeyword("Nothing special for my life but very inportan in my life my father and my dear mother", " father ");

// console.log(result);

// const results = checkKeyword("I Love my mother without my mother in my in my life, my life will empty very soon", "father");

// console.log(results);




// function starts(text, startChar){
//     return text.startsWith(startChar)
// };


// function ends(text, endtChar){
//     return text.endsWith(endtChar)
// };


// console.log(starts("Allah", "A"));
// console.log(ends("Rasul", "P"));