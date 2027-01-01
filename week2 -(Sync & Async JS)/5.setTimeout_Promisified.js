// Promisified version of "setTimeout_function"

function setTimeoutPromisified(ms) {
    // Object of promise class.
    promise = new Promise((resolve,reject) => {
        return setTimeout(resolve, ms) // calling "resolve" as a function asynchronously...
    }); 

    return promise 
}


setTimeoutPromisified(3000)
.then(() => {               // Argument of .then should be a callback function that executes after the Promise resolves.  
    console.log(`3 sec have passes`) 
})  


// +++++++++++++++++++++++++ OR +++++++++++++++++++++++++++++++++



function aftr1Sec(resolve,reject){   // "resolve" is a function.
    return setTimeout(resolve,1000)  // calling "resolve" as a function asynchronously...
}

function setTimeoutPromisified2(){
    return new Promise(aftr1Sec)   // The argument in the Promise class constructor should be a function "aftr1Sec()"" - that takes "resolve(function)" as first parameter and calls it asynchronously (setTimeout(resolve,1000))...
}


// using the eventual value which will be returned after the promise resolves
function main(){
    console.log("1 sec had passed") // => Prints("1 second had passed")
}


setTimeoutPromisified2()
.then(main)  // Argument of .then should be a callback function, "main()" that executes after the Promise resolves.