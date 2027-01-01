/* 
Arrays can be created by 2 methods:
 1. Litrals method
 2. Constructor method 
*/

// Litral Method:
const marvel_heros = ["thor", "Ironman", "spiderman"] // Creating array using Litral
const dc_heros = ["superman", "flash", "batman"]

// Concatinating two or more Arrays:

// // 1) .push: => (Mutating)
// marvel_heros.push(dc_heros) 
// console.log(marvel_heros);       
// console.log(marvel_heros[3][1]);

// 2) .concat => (Non-Mutating)
const allHeros = marvel_heros.concat(dc_heros)
console.log(allHeros);

// 3) ...array1, ...array2 => (Non-Mutating)
const all_new_heros = [...marvel_heros, ...dc_heros] 
console.log(all_new_heros);



const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]
const real_another_array = another_array.flat(Infinity) 
console.log(real_another_array);



// Constructor method:
let arry1 = new Array(1,3,5,6) // Creating array using Constructor
console.log(arry1)

console.log(Array.isArray("Hitesh"))  // => false

console.log(Array.from("Hitesh")) // => ["H", "i", "t", "e", "s", "h"]

console.log(Array.from({name: "hitesh"})) // interesting 

let score1 = 100
let score2 = 200
let score3 = 300
console.log(Array.of(score1, score2, score3)); // => [100, 200, 300]
