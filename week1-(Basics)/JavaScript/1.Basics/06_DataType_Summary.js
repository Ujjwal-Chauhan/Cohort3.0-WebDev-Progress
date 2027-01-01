/*
Type_of DataType in JavaScript:

1) Primitive Datatypes
       Number => number
       String => string
       Boolean => boolean
       null => object
       undefined => undefined
       Symbol => symbol
       BigInt => bigint

       
2) Non-primitive Datatypes
       Arrays  =>  object
       Object  =>  object
       Function  =>  function
*/



//  Primitive DataTypes:

const name = "Ujjwal"
const score = 100
const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')  
const anotherId = Symbol('123')
console.log(id === anotherId); // => False - (Both id and anotherId have unique value)



// Non-Primitive (Reference) DataTypes:

const heros = ["shaktiman", "naagraj", "doga"];

let myObj = {
    name: "hitesh",
    age: 22,
}

const myFunction = function(){
    console.log("Hello world");
}

console.log(typeof(myFunction))





