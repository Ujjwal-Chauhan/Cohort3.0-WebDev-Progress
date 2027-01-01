/*
(IIFE) - Immediately Invoked Function Expressions 
    * Execute a function immediately
    * Removes pollution of global scope (global variable)
*/


(function chai(){
    // named IIFE
    console.log(`DB CONNECTED`);
}) ();



( () => {
    // unnamed IIFE
    console.log(`DB CONNECTED TOO`);
} ) ();



((num1,num2) => {
    console.log(num1+num2);
}) (5,9);


