/*  
    * A Promise in JavaScript is an object that represents the eventual completion (or failure) 
      of an asynchronous operation and its resulting value.   
*/



// Declaring a promise class object...
const promise = new Promise((resolve,reject) => {     // The Promise class constructor takes argument as a function "resolve" as it's first parameter and calls it asynchronously.. (by an asyncronus function - "setTimeout", "setInterval" etc).
    // any asyncronus task - (readFile, setTimeout, DB_call, network...)
    return setTimeout(() => {
        return resolve("Promise resolved, after 1 sec")   // Calling resolve() is necessary to tell the Promise that the asynchronous operation has successfully completed and to pass the result to the .then() handlers..
    },1000);  
})



//  Consumeing/Listening a Promise...
promise   
.then(function(output) {     // output = resolve("Promise resolved, after 1 sec")
    console.log(output)
    return "1st callback executed"
})
.then(function(output2) {   // output2 = return "1st callback executed"
    console.log(output2)
})


//  We use .then() to handle a resolved promise and .catch() to handle errors(reject).
//  .then() & .catch() takes the callback function as argument and immediately returns after the Promise is resolved, allowing you to chain calls to other promise methods.