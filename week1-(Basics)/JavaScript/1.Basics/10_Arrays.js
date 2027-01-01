const myArry = [0, 1, 2, 3, 4, 5]

// Array Indexing:
console.log(myArry[0])
console.log(myArry[myArry.length-1]) // => Last letter of an Array

  
// Array Methods:
const m1 = (myArry.push(6)) // => Append the element at end
console.log(myArry)

const m2 = (myArry.pop()) // => Removes the last element
console.log(myArry) 

myArry.unshift(9) // => Add the element at start - (Mutating)
console.log(myArry)

myArry.shift()  //  => Removes the element at start - (Mutating)
console.log(myArry)

console.log(myArry.includes(9)); // Gives the Bollean value, Wether an element "is present" in an array or "not". 

console.log(myArry.indexOf(3)); // Return the index of an element 

const newArr = myArry.join() // joins all the elements of an array into a string.
console.log( newArr);

console.log("\n")


// (slice, splice)
console.log("A ", myArry); 

const myn1 = myArry.slice(1, 3) // (Non-Mutating) => Makes the copy of the array & does not change the real array  &  excludes the range.
console.log(myn1);

console.log("B ", myArry);

const myn2 = myArry.splice(1, 3)  // (Mutating) => Changes the original array  &  includes the range.
console.log(myn2);

console.log("C ", myArry);