/*
.forEach() method is an "Iterative method" of list, 
  * It takes argument as - "Callback Function"
  * It does not return a new array — it simply performs operation on each element. (Does not modify the original array)

*/


let myArray = [1, 3, 5, 7, 9]

myArray.forEach((number, index) => { 
    console.log(`${number}, index: ${index}`)
})

// +++++++++++++++++++ OR ++++++++++++++++++++

console.log("\n")



myArray.forEach((elements) => {
    console.log(elements * 2)    // => [2, 6, 10, 14, 18]
})  

console.log(myArray)    // => [1, 3, 5, 7, 9]


// ++++++++++++++++++++++++++++++++++++++++++++

console.log("\n")

const objArry = [
    {category : "food", price : "50"},
    {category : "clothes", price : "90"}
]

objArry.forEach((items) => {
    const {category, price} = items     // Destructuring objects
    console.log(`${price} rupees spend on "${category}"`)
})

