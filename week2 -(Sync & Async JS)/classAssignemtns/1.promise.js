/*
Q: Write code that
   1 logs "hi" after 1 second
   2 logs "hello" 3 seconds after step 1
   3 logs "hello there"there 5 seconds after step 2
*/


// CallBack approach (Callback HELL !!)

setTimeout(() => {
    console.log("hi");

    setTimeout(()=>{
        console.log("hello");

    setTimeout(() => {
        console.log("helloThere");

    }, 5000);
    },3000);
}, 1000);



// ++++++++++++ OR ++++++++++++++


// Promise approach (Chaining)

function setTimeoutPromisified(ms){
    const promise = new Promise(function(resolve,reject) {
      return setTimeout(resolve,ms)
    })
    return promise
}


setTimeoutPromisified(1000)
.then(() => {
  console.log("hi")
  return setTimeoutPromisified(3000)
})
.then(() => {
  console.log("hello")
  return setTimeoutPromisified(5000)
})
.then(() => {
  console.log("hello there")
})



// ++++++++++++ OR ++++++++++++++


// Async/await approach

async function solve() {
  await setTimeoutPromisified(1000)
  console.log("hi")
  await setTimeoutPromisified(3000)
  console.log("hello")
  await setTimeoutPromisified(5000)
  console.log("hello there")
}

solve() 
