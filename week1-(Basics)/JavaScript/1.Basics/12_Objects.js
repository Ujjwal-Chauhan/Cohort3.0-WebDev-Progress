/* 
Objects can be created by 2 methods:
 1. Litrals method
 2. Constructor method => singleton object 
*/


//  Litral Method:

let mySymbol = Symbol("key1")   // Symbol

let info = {
    name : "ujjwal",
    "full name" : "Ujjwal Chauhan",
    age : 17,
    isLoggedin : false,
    loginDate : [18,19,21],
    [mySymbol] : "myKey1"    // => syntax to assign a Symbol in an Object
}


// Accessing keys & vlaues of object
console.log(info.name)
console.log(info["name"])

console.log(info["full name"]) // => can only be accessed by []

console.log(info[mySymbol]) // => syntax to access Symbol form Object


// Editing Objects:
info["full name"] = "Ujjwal Singh Chauhan"


// Adding funtion in an object 
info.greating = function(){  
    return('Hi')
}

console.log(info.greating) // => getting value of the key "greating"
console.log(info.greating()) // => Calling the function

console.log(info)