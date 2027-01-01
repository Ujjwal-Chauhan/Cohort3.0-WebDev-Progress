/*
.filter() method is an "Iterative method".
  It takes argument as a "Callback function".
  It returns a new array containing only elements that satisfy a given condition in the call_back function. 
*/


let myArry = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

let conditionedArray = myArry.filter((numbers) => (numbers < 7))   // Return all the numbers less than 7
console.log(conditionedArray)


let filteredArray = myArry.filter((number) => {
  return (number <= 9) && (number >= 3)     // Return all the numbers b/w 3 & 9
})

console.log(filteredArray)
