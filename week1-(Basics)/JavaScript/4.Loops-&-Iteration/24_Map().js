/*
.map() function is an "Iterative method". 
  It returns a new array, instead of modifying the original one.
*/

let myArray = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

const modifiedArray = myArray.map((numbers) => (numbers*2))    // Doubles the the numbers in the array.
console.log(modifiedArray)


const originalArray = myArray.map((number) => {
  return number
})
console.log(originalArray)


// ++++++++++++++++++++++ Chaining +++++++++++++++++++++++


const modifiedArray2 = myArray.map((num) => (num*10)).map((num) => (num+1)).filter((num) => (num <= 40))

console.log(modifiedArray2)
