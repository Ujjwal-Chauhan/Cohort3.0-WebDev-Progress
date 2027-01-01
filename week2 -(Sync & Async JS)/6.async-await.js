/*
    *  Async-await builds on top of Promises and allows you to avoid chaining .then() and .catch() methods 
        while still working with asynchronous operations.
    *  An async function always returns a Promise (even if it returns a normal value).
    *  Await makes JavaScript pause until the Promise resolves.
        It must be used inside an async function.    
*/


const setTimeoutPromisified = (ms) => {
    return new Promise((resolve, reject) => {
        return setTimeout(() => {
            return resolve("Function resolved in " + ms/1000 + " sec..") 
        }, ms)
    })
}


console.log("Start");

async function callOut() {
    console.log("Inside the Async Function")
    const response = await setTimeoutPromisified(5000)  // Executes after the promise(setTimeoutPromisified) got resolved!! 
    // await hold JS until setTimeoutPromisified get  resolved..
    console.log(response)           // response = resolve("Function resolved in ...") 
    console.log("prints after the async function-(setTimeoutPromisified) gets resolves")
}

callOut()

console.log("Outside the Async Function")   