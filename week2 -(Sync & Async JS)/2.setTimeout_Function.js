const callbackFunction = () => {
    console.log("Asynchronous task")
}

setTimeout(callbackFunction,5000) // setTimeout takes 1st argument as "CallBack-Function".


// Due to 'single threaded nature' of Js "setTimeout" will be stored in the 'CallBack queue' as long as the loop gets over and logs afterwards.

let c = 0
for(i=0; i<1000000000; i++){
    c += 1
}

console.log("Synchronous task")

console.log("First")


