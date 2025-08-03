// // 🔥 Assignment 1:
// // ১। একটি Promise বানাও যেটা ২ সেকেন্ড পর "I am learning JavaScript Promises" লিখে দিবে।

// function learning(){
//   return new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//       resolve("I am learning JavaScript Promises");
//     }, 2000)
//   })
// }

// // ২। উপরের Promise টা async/await ব্যবহার করে handle করো।

// async function doTask() {
//   const result = await learning();
//   console.log(result);
// }



// doTask();

// ৩। নিচের কাজটি করো:

// 👉 একটি ফাংশন বানাও fetchUser নামে,
// যেটা ১ সেকেন্ড পরে ইউজারের নাম (যেমন: "Mehedi") return করবে।

// function fetchUser(){
//   return new Promise((resolve, reject)=>{
//     const data = {userName: 'Mehedi'};
    
//     setTimeout(()=>{
//       resolve(data)
//     }, 1000);
//   })
// }

// // 👉 তারপর আরেকটা async function দিয়ে await করে ওই ইউজারের নাম কনসোলে প্রিন্ট করো।

// async function printData() {
//   const result = await fetchUser();
//   console.log(result);
// }


// printData();


// ৪। নিচের মতো করে একটা নতুন Promise বানাও যেটাতে কখনো কখনো success, কখনো fail হবে।

// Hint:
// const isSuccess = Math.random() > 0.5;

function randomPromise(){
  return new Promise((resolve, reject) => {
    const randomNumber = Math.floor(Math.random() * 10);
    
    // কিছু শর্ত দিয়ে কখনো resolve, কখনো reject করবে

    if(randomNumber < 5){
      resolve("Random Number less than 5");
    }else{
      reject("Random Number More than 5");
    }
});

};


async function wishing() {
try{
  const result = await randomPromise();
  console.log(result);
}catch(err){
  console.log(err)
}
}


wishing();