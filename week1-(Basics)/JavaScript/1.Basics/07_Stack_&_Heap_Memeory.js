/* DataTypes are based on memory allocation:

1. Primitive datatypes ->  call by value -> Stack memory
2. Reference/Non primitive data types -> call by reference -> heap memory 

*/


// Stack Memory:
 
let x = 10
let y = x  // Assigning the value of x to y 

y = 12 // Changing the value of y (Copy of a) => NO change in value of a 

console.log("x =",x," y =",y)



// Heap Memory:

let firstUser = {
    email : "ujjwal@mail.com",
    upiID : "uj@axi"
}

let secondUser = firstUser // Assignig the value of fistUser to secondUser

secondUser.email  = "NA" // Changing the value of secondUser (Reference of fistUser) => Change in value of firsttUser 

console.log(firstUser.email)
console.log(secondUser.email)

